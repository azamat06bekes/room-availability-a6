import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ROOMS, check } from '../src/logic.js';
import { toHtml } from '../src/render.js';
const cases = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url)));
for (const c of cases) {
  test(`${c.id} ${c.kind}: ${c.note}`, () => {
    assert.equal(check(c.room, c.start, c.end).status, c.status);
  });
}
test('T14 repeated operation: same result twice, data unchanged', () => {
  const before = JSON.stringify(ROOMS);
  const a = check('R101', '630', '690'), b = check('R101', '630', '690');
  assert.deepEqual(a, b);
  assert.equal(JSON.stringify(ROOMS), before);
});
test('T15 output escapes HTML from messages', () => {
  const html = toHtml({ status: 'error', message: 'x <img src=x onerror=alert(1)>' });
  assert.ok(!html.includes('<img'), 'raw <img> must not appear in output HTML');
});
test('T16 end-to-end: hostile room id never yields raw HTML', () => {
  for (const evil of ['<img src=x onerror=alert(1)>', '"><script>alert(1)</script>', "' onmouseover='x"]) {
    const html = toHtml(check(evil, '600', '660'));
    assert.ok(!/<(img|script)/i.test(html), 'raw tag in: ' + html);
  }
});
