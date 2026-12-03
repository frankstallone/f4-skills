import './style.css';
import { readTitle, saveTitle } from './storage.js';
import { showNotice } from './feedback.js';

const app = document.querySelector('#app');
app.innerHTML = `
  <h1>Reading list</h1><p id="current"></p><button id="edit">Edit title</button>
  <dialog aria-labelledby="caption">
    <form><h2 id="caption">Edit title</h2>
      <label for="title">Title</label><input id="title" required>
      <div id="feedback"></div>
      <button type="submit">Save</button><button type="button" id="cancel">Cancel</button>
    </form>
  </dialog>
`;
const dialog = app.querySelector('dialog');
const form = app.querySelector('form');
const input = app.querySelector('input');
const current = app.querySelector('#current');
const feedback = app.querySelector('#feedback');
current.textContent = readTitle();
app.querySelector('#edit').onclick = () => {
  input.value = readTitle();
  showNotice(feedback, '');
  dialog.showModal();
};
app.querySelector('#cancel').onclick = () => dialog.close();
form.onsubmit = async event => {
  event.preventDefault();
  const value = input.value;
  dialog.close();
  await saveTitle(value);
  current.textContent = readTitle();
};
