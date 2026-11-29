// Output layer (v2: F3 fix - every dynamic value is HTML-escaped)
export function escapeHtml(v) {
  return String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
export function toHtml(result) {
  const cls = ['available', 'unavailable', 'invalid', 'error'].includes(result.status) ? result.status : 'error';
  return '<b class="' + cls + '">' + escapeHtml(cls.toUpperCase()) + '</b> ' + escapeHtml(result.message);
}
