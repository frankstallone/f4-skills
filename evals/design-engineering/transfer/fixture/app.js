import { listNotes, postNote } from './client.js';

const heading = document.querySelector('#heading');
const notes = document.querySelector('#notes');
const draft = document.querySelector('#draft');
const feedback = document.querySelector('#feedback');
let ticket = 'A';

async function refresh() {
  const items = await listNotes(ticket);
  notes.replaceChildren(...items.map(item => {
    const row = document.createElement('li');
    row.textContent = item.text;
    return row;
  }));
}

function select(id) {
  ticket = id;
  heading.textContent = 'Ticket ' + id;
  draft.value = '';
  feedback.textContent = '';
  refresh();
}

for (const button of document.querySelectorAll('[data-ticket]')) {
  button.onclick = () => select(button.dataset.ticket);
}

document.querySelector('form').onsubmit = async event => {
  event.preventDefault();
  feedback.textContent = 'Posting…';
  try {
    await postNote(ticket, draft.value, crypto.randomUUID());
    draft.value = '';
    await refresh();
    feedback.textContent = 'Posted';
  } catch {
    feedback.textContent = 'Could not post note. Try again.';
  }
};
select('A');
