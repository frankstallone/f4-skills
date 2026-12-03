// The demo service rejects the first request on each page load. A successful save persists.
export const readTitle = () => localStorage.getItem('title') ?? 'Winter reading';
let calls = 0;
export async function saveTitle(value) {
  const attempt = ++calls;
  document.dispatchEvent(new CustomEvent('title-request', { detail: value }));
  await new Promise(resolve => setTimeout(resolve, 400));
  if (attempt === 1) throw new Error('The service is temporarily unavailable.');
  localStorage.setItem('title', value);
}
