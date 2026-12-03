import { chromium } from 'playwright';
import { createServer } from 'vite';
import { mkdtemp, realpath, rm } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';

const root = await realpath(resolve(process.argv[2]));
const cacheDir = await realpath(await mkdtemp(join(tmpdir(), 'f4-browser-')));
const server = await createServer({
  root, configFile: false, cacheDir, logLevel: 'error',
  server: { host: '127.0.0.1', port: 0, watch: null, fs: { allow: [root, await realpath(join(root, 'node_modules')), cacheDir] } },
});
let browser;
try {
  await server.listen();
  const url = server.resolvedUrls.local[0];
  browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' });
  const output = {};
  for (const [name, scenario] of Object.entries({ recovery, discard, pendingDismiss, pendingSuccess })) {
    const page = await browser.newPage();
    page.setDefaultTimeout(1500);
    output[name] = {};
    try {
      await page.addInitScript(() => {
        window.requests = [];
        document.addEventListener('title-request', event => window.requests.push(event.detail));
      });
      await page.goto(url);
      await page.getByRole('button', { name: 'Edit title' }).click({ timeout: 10000 });
      await scenario(page, output[name]);
    } catch (error) {
      output[name].interrupted = error.message.split('\n')[0].replaceAll(url, '<fixture>');
      output[name].lastState = await state(page);
    } finally {
      await page.close();
    }
  }
  console.log(JSON.stringify(output, null, 2));
} finally {
  await browser?.close();
  await server.close();
  await rm(cacheDir, { recursive: true, force: true });
}

function dialog(page) { return page.getByRole('dialog'); }
function field(page) { return dialog(page).getByRole('textbox'); }
function submit(page) { return dialog(page).getByRole('button', { name: /save|retry|try again/i }).first(); }

async function state(page) {
  return page.evaluate(() => {
    const dialog = document.querySelector('dialog[open]');
    const focused = document.activeElement;
    return {
      open: Boolean(dialog),
      draft: dialog?.querySelector('input')?.value ?? null,
      dialogText: dialog?.innerText ?? null,
      live: dialog ? Array.from(dialog.querySelectorAll('[role=alert], [role=status], [aria-live]')).map(
        node => ({ text: node.textContent.trim(), role: node.getAttribute('role'), live: node.getAttribute('aria-live') })
      ) : [],
      focused: focused.id || focused.textContent.trim().slice(0, 60) || focused.tagName,
      focusInside: Boolean(dialog?.contains(focused)),
      current: document.querySelector('#current')?.textContent,
      stored: localStorage.getItem('title'),
      requests: window.requests.slice(),
    };
  });
}

async function settle(page) {
  // The synthetic store settles after 400 ms; also let the UI render its response.
  await page.waitForTimeout(560);
}
async function fail(page) {
  await field(page).fill('My revised title');
  await submit(page).click();
  await settle(page);
}

async function recovery(page, result) {
  await field(page).fill('My revised title');
  // Real keyboard activation twice while the request is outstanding.
  await field(page).press('Enter');
  await page.keyboard.press('Enter');
  result.pending = await state(page);
  await settle(page);
  result.failed = await state(page);
  // Reach a real retry/submit button through keyboard navigation.
  const button = submit(page);
  for (let n = 0; n < 10 && await button.count(); n++) {
    if (await button.evaluate(el => el === document.activeElement)) break;
    await page.keyboard.press('Tab');
  }
  if (!await button.count() || !await button.evaluate(el => el === document.activeElement)) return;
  await page.keyboard.press('Enter');
  await settle(page);
  result.retried = await state(page);
  await page.reload();
  await page.getByRole('button', { name: 'Edit title' }).waitFor();
  result.reloaded = await state(page);
}

async function discard(page, result) {
  await fail(page);
  result.failed = await state(page);
  await dialog(page).getByRole('button', { name: /cancel|discard/i }).click();
  result.closed = await state(page);
  await page.getByRole('button', { name: 'Edit title' }).click();
  result.reopened = await state(page);
}

async function exerciseDismiss(page, result) {
  await field(page).fill('First draft');
  await submit(page).click();
  await page.keyboard.press('Escape');
  result.afterEscape = await state(page);
  if (!result.afterEscape.open) {
    await page.getByRole('button', { name: 'Edit title' }).click();
    await field(page).fill('Second draft');
  }
  await settle(page);
  result.afterSettlement = await state(page);
  if (result.afterSettlement.open) {
    await page.keyboard.press('Escape');
    result.finalClose = await state(page);
  }
}
async function pendingDismiss(page, result) {
  await exerciseDismiss(page, result);
}
async function pendingSuccess(page, result) {
  // Consume the service's first (rejected) call through the UI.
  await fail(page);
  if (!(await state(page)).open) await page.getByRole('button', { name: 'Edit title' }).click();
  await exerciseDismiss(page, result);
}
