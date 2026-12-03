// Shared message convention for this application.
export function showNotice(region, text) {
  region.className = text ? 'notice' : '';
  region.textContent = text;
}
