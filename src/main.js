import { ROOMS, check } from './logic.js';
import { toHtml } from './render.js';
const sel = document.getElementById('room');
Object.keys(ROOMS).forEach(id => { const o = document.createElement('option'); o.value = o.textContent = id; sel.appendChild(o); });
document.getElementById('go').addEventListener('click', () => {
  const r = check(sel.value, document.getElementById('start').value, document.getElementById('end').value);
  document.getElementById('out').innerHTML = toHtml(r);
});
