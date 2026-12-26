import { line, fill, rect, path } from '../shapes.mjs';
const s = 54, turn = ['0123', '2301', '1032', '3210'], draw = [];
for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
  const k = +turn[j][i], x = i * s, y = j * s, at = (u, v) => [[x + u, y + v], [x + s - v, y + u], [x + s - u, y + s - v], [x + v, y + s - u]][k];
  for (let n = 0; n < 4; n++) { const o = 5 + n * 13; draw.push(line(path([at(o, s - 3), at(o, o), at(s - 3, o)]), n % 2 ? 2 : 1, n % 2 ? 4 : 6.5, { step: n, cap: false, miter: true })); }
}
export default { id: 'kuba', name: 'Kuba cloth', native: 'Kuba', origin: 'DR Congo', region: 'Africa', craft: 'raffia embroidery', make: 'stitch', w: 4 * s, h: 4 * s, palette: ['#d9b877', '#2a1a12', '#8b4a24'], about: 'Cut-pile raffia in angular lines that keep changing direction.', source: 'https://en.wikipedia.org/wiki/Kuba_textiles', draw };
