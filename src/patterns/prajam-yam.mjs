import { fill, line, poly, petal, polar, circle, path, oval } from '../shapes.mjs';
const s = 124, q = s / 2, draw = [];
for (const [a, b] of [[[-9, -9], [s + 9, s + 9]], [[-9, s + 9], [s + 9, -9]]]) draw.push(line(path([a, b]), 1, 5, { cap: false }), line(path([a, b]), 0, 1.6, { cap: false, step: 1 }));
for (const [x, y] of [[q, 0], [0, q]]) {
  for (let i = 0; i < 4; i++) draw.push(fill(petal(...polar(x, y, 7, i * 90 + 45), ...polar(x, y, 25, i * 90 + 45), .24), 3, { step: 2 }));
  for (let i = 0; i < 4; i++) { const t = polar(x, y, 38, i * 90), m = polar(x, y, 21, i * 90); draw.push(fill(petal(x, y, ...t, .3), 1, { step: 2 }), fill(petal(...polar(x, y, 7, i * 90), ...polar(x, y, 29, i * 90), .24), 0, { step: 3 }), fill(petal(...polar(x, y, 9, i * 90), ...polar(x, y, 23, i * 90), .2), 2, { step: 3 })); }
  draw.push(line(circle(x, y, 7), 0, 1.6, { fill: 1, step: 3 }), fill(circle(x, y, 2.6), 3, { step: 3 }));
}
for (const [x, y] of [[0, 0], [q, q]]) { for (let i = 0; i < 4; i++) draw.push(line(circle(...polar(x, y, 7, i * 90), 5), 0, 1.4, { fill: 1, step: 2 })); draw.push(line(circle(x, y, 4), 0, 1.4, { fill: 2, step: 3 })); }
export default { id: 'prajam-yam', name: 'Prajam yam', native: 'ประจำยาม', origin: 'Thailand', region: 'Southeast Asia', craft: 'lacquer, gilding, mural painting', make: 'draw', w: s, h: s, palette: ['#6d1220', '#e9b949', '#f8e6b0', '#1f5a4c'], about: 'Four-petalled flowers set in a lattice of diamonds.', source: 'https://th.wikipedia.org/wiki/ลายประจำยาม', draw };
