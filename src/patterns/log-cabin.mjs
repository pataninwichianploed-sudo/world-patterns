import { line, rect } from '../shapes.mjs';
const s = 126, n = 14, draw = [];
[[0, 0, 0], [s, 0, 1], [s, s, 2], [0, s, 3]].forEach(([ox, oy, k]) => {
  const put = (x, y, w, h, c, step) => { const flipX = k === 1 || k === 2, flipY = k > 1; draw.push(line(rect(ox + (flipX ? s - x - w : x), oy + (flipY ? s - y - h : y), w, h), 0, 1.4, { fill: c, step })); };
  let a = 4 * n, b = 5 * n; put(a, a, n, n, 1, 0);
  for (let i = 0; i < 4; i++) { const L = [2, 3, 4, 2][i], D = [5, 6, 7, 5][i], q = b - a; put(a - n, a, n, q, L, i * 4 + 1); put(a - n, a - n, q + n, n, [3, 4, 2, 3][i], i * 4 + 2); put(b, a - n, n, q + n, D, i * 4 + 3); put(a - n, b, q + 2 * n, n, [6, 7, 5, 6][i], i * 4 + 4); a -= n; b += n; }
});
export default { id: 'log-cabin', name: 'Log cabin', native: 'Log cabin', origin: 'United States', region: 'Americas', craft: 'quilting', make: 'lay', w: 2 * s, h: 2 * s, palette: ['#fbf6ea', '#c0392b', '#f0d9ae', '#e8bf7d', '#f6e7cb', '#27475e', '#4b7a83', '#7a2f3b'], about: 'Strips sewn around a red square, light on one side and dark on the other.', source: 'https://en.wikipedia.org/wiki/Log_Cabin_(quilt_block)', draw };
