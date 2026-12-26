import { fill, line, poly, star, polar, ngon, circle } from '../shapes.mjs';
const s = 168, draw = [], K = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);
const c = [s / 2, s / 2];
draw.push(fill(poly(star(...c, 25, 25 * K, 8, 22.5)), 3));
for (let i = 0; i < 8; i++) {
  const a = i * 45, p = (r, d) => polar(...c, r, a + d);
  draw.push(fill(poly([p(22, 0), p(37, 14), p(56, 9.5), p(66, 0), p(56, -9.5), p(37, -14)]), i % 2 ? 4 : 1, { step: 1 }));
  draw.push(fill(poly([p(29, 22.5), p(38, 16.2), p(50, 22.5), p(38, 28.8)]), 5, { step: 1 }));
  draw.push(fill(poly([p(54, 22.5), p(60, 12), p(72, 13.5), p(77, 22.5), p(72, 31.5), p(60, 33)]), 2, { step: 2 }));
}
for (const [x, y, q] of [[0, 0, 30], [s / 2, 0, 13], [0, s / 2, 13]]) draw.push(fill(poly(star(x, y, q, q * K, 8, q > 20 ? 0 : 22.5)), q > 20 ? 1 : 3, { step: 3 }));
draw.push(fill(poly(star(0, 0, 15, 15 * K, 8)), 0, { step: 4 }), fill(circle(0, 0, 5), 4, { step: 4 }), fill(circle(...c, 8), 2, { step: 4 }));
export default { id: 'zellige', name: 'Zellige', native: 'زليج', origin: 'Morocco', region: 'Africa', craft: 'cut glazed tile', make: 'lay', w: s, h: s, palette: ['#f4eee0', '#0d5c63', '#d98e04', '#1b3a6b', '#a63a2b', '#1d1d1f'], about: 'Small tiles chipped by hand and fitted face down around eight-pointed stars.', source: 'https://en.wikipedia.org/wiki/Zellij', draw };
