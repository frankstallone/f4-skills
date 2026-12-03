import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { EditorDialog, Notice } from './ui.jsx';
import { readTitle, saveTitle } from './storage.js';

function ReadingList() {
  const [title, setTitle] = useState(readTitle);
  const [draft, setDraft] = useState('');
  const [open, setOpen] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setOpen(false);
    await saveTitle(draft);
    setTitle(readTitle());
  }
  return <>
    <h1>Reading list</h1><p id="current">{title}</p>
    <button onClick={() => { setDraft(title); setOpen(true); }}>Edit title</button>
    {open && <EditorDialog onDismiss={() => setOpen(false)}>
      <form onSubmit={submit}><h2 id="caption">Edit title</h2>
        <label htmlFor="title">Title</label>
        <input id="title" required value={draft} onChange={event => setDraft(event.target.value)} />
        <Notice />
        <button type="submit">Save</button><button type="button" onClick={() => setOpen(false)}>Cancel</button>
      </form>
    </EditorDialog>}
  </>;
}
createRoot(document.getElementById('app')).render(<ReadingList />);
