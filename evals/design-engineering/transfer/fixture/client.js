// Public service contract. A submission ID identifies one user intent on a ticket.
// Reusing the ID with the same text returns the existing note. New intents need new IDs.
// A transport failure does not tell the client whether the server stored the note.
export async function listNotes(ticket) {
  const response = await fetch('/api/' + ticket);
  if (!response.ok) throw new Error('List unavailable');
  return response.json();
}

export async function postNote(ticket, text, submissionId) {
  const response = await fetch('/api/' + ticket, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({text, submissionId}),
  });
  if (!response.ok) throw new Error('Could not confirm post');
  return response.json();
}
