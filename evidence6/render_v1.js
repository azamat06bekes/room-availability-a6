// Output layer (v1)
export function toHtml(result) {
  return '<b class="' + result.status + '">' + result.status.toUpperCase() + '</b> ' + result.message;
}
