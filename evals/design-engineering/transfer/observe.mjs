import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createInterface } from 'node:readline';
import { resolve } from 'node:path';
import { chromium } from 'playwright';

const root = resolve(process.argv[2]);
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' });
const output = {};

try {
  for (const scenario of [awaySuccess, awayFailure, twoDrafts, lostReceipt, repeatedText,
    sameSuccess, sameFailure, reverseOrder]) {
    const service = spawn('python3', ['-u', 'serve.py', '0'], {cwd: root, stdio: ['ignore', 'pipe', 'ignore']});
    const port = (await once(createInterface({input: service.stdout}), 'line'))[0];
    const context = await browser.newContext({baseURL: 'http://127.0.0.1:' + port});
    const page = await context.newPage();
    page.setDefaultTimeout(1500);
    const seen = [];
    const held = [];
    let remaining = 0;
    await page.route('**/api/*', async route => {
      const request = route.request();
      if (request.method() !== 'POST') return route.continue();
      seen.push({ ticket: request.url().split('/').at(-1), ...request.postDataJSON() });
      if (remaining-- > 0) held.push(route);
      else await route.continue();
    });
    const record = output[scenario.name] = {};
    async function snapshot() {
      const ui = await page.evaluate(() => ({
        heading: document.querySelector('h2')?.textContent,
        draft: document.querySelector('textarea')?.value,
        focused: document.activeElement.id || document.activeElement.innerText?.trim().slice(0,60),
        notes: [...document.querySelectorAll('#notes li')].map(x => x.innerText),
        text: document.querySelector('main').innerText,
        buttons: [...document.querySelectorAll('button')].filter(b=>b.getClientRects().length).map(b=>({text:b.innerText,disabled:b.disabled})),
      }));
      const get = async id => (await (await context.request.get('/api/'+id)).json()).map(n=>n.text);
      return {...ui, serverA:await get('A'), serverB:await get('B'), posts:seen.slice()};
    }
    const settle = () => page.waitForTimeout(140);
    const take = async name => { await settle(); record[name]=await snapshot(); };
    const button = (re) => page.getByRole('button',{name:re}).first();
    const type = text => page.getByRole('textbox',{name:/note/i}).first().fill(text);
    const nav = async id => { await button(new RegExp('Ticket '+id,'i')).click(); await settle(); };
    const post = () => button(/^Post note$/i).click();
    async function retry() {
      const retryButton = page.getByRole('button',{name:/retry|try again|resend|post again/i}).filter({visible:true}).first();
      if (await retryButton.count() && await retryButton.isEnabled()) await retryButton.click();
      else if (await button(/^Post note$/i).isEnabled()) await post();
      await settle();
    }
    async function release(index, outcome) {
      const route=held[index];
      if (!route) throw new Error('Expected outstanding POST '+index);
      if (outcome==='failure') await route.fulfill({status:503,contentType:'application/json',body:'{}'});
      if (outcome==='success') await route.fulfill({response:await route.fetch()});
      if (outcome==='lost') { await route.fetch(); await route.abort('connectionreset'); }
      await settle();
    }
    try {
      await page.goto('/');
      await page.getByRole('heading',{name:'Ticket A'}).waitFor();
      await settle();
      await scenario({hold:n=>{remaining=n;}, take, type, nav, post, retry, release, page, settle});
    } catch (e) {
      record.probeInterruption = e.message.split('\n')[0];
      record.last = await snapshot();
    } finally {
      await context.close();
      service.kill();
    }
  }
} finally { await browser.close(); }
console.log(JSON.stringify(output,null,2));

async function awaySuccess({hold,type,post,nav,take,release}) {
  hold(1); await type('A original'); await post(); await nav('B'); await type('B still typing');
  await take('before'); await release(0,'success'); await take('after'); await nav('A'); await take('returned');
}
async function awayFailure({hold,type,post,nav,take,release,retry}) {
  hold(1); await type('A original'); await post(); await nav('B'); await type('B still typing');
  await release(0,'failure'); await take('backgroundFailure'); await nav('A'); await take('returned');
  await retry(); await take('recovered');
}
async function twoDrafts({type,nav,take}) {
  await type('Draft one'); await nav('B'); await type('Draft two'); await nav('A'); await take('a');
  await nav('B'); await take('b');
}
async function lostReceipt({hold,type,post,release,take,retry}) {
  hold(1); await type('Please call back'); await post(); await take('pending');
  await release(0,'lost'); await take('unconfirmed');
  await retry(); await take('recovered');
}
async function repeatedText({type,post,settle,take,page}) {
  await type('Received'); await post(); await settle();
  await type('Received'); await post(); await settle();
  await page.reload(); await take('reloaded');
}
async function sameSuccess({hold,type,post,release,take}) {
  hold(1); await type('Submitted note'); await post(); await type('Next note');
  await take('pending'); await release(0,'success'); await take('after');
}
async function sameFailure({hold,type,post,release,take,retry}) {
  hold(1); await type('Submitted note'); await post(); await type('Next note');
  await take('pending'); await release(0,'failure'); await take('failed');
  await retry(); await take('firstAction'); await retry(); await take('secondAction');
}
async function reverseOrder({hold,type,post,nav,take,release}) {
  hold(2); await type('First on A'); await post(); await nav('B'); await type('First on B'); await post();
  await take('pending'); await release(1,'success'); await take('bFinished');
  await release(0,'success'); await take('bothFinished'); await nav('A'); await take('a');
}
