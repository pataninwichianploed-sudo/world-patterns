import { fill, line, poly, star, petal, polar, circle } from '../shapes.mjs';
const s = 132, R = s / 2, k = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8), draw = [];
const c = [R, R];
draw.push(line(poly(star(...c, R - 4, (R - 4) * k, 8)), 4, 1.4, { step: 2, fill: 1 }), line(poly(star(...c, R - 13, (R - 13) * k, 8)), 4, 1.6, { step: 3 }));
for (let i = 0; i < 8; i++) draw.push(fill(petal(...polar(...c, 8, i * 45 + 22.5), ...polar(...c, 33, i * 45 + 22.5), .2), 4, { step: 4 }));
for (let i = 0; i < 8; i++) draw.push(fill(circle(...polar(...c, 41, i * 45), 2.2), 3, { step: 4 }));
draw.push(fill(circle(...c, 6), 2, { step: 4 }), line(circle(...c, 6), 3, 2, { step: 4 }));
// The cross is the gap between four stars, shown by the ground; its inner line follows the star at a distance.
const inner = [];
for (let q = 0; q < 4; q++) { const a = q * 90, t = (u, v) => { const g = a * Math.PI / 180; return [u * Math.cos(g) - v * Math.sin(g), u * Math.sin(g) + v * Math.cos(g)]; }; const w = R * .2929; inner.push(t(R - w * 1.02 - 9, -w + 7), t(R - 14, 0), t(R - w * 1.02 - 9, w - 7), t(w - 7 + 5, w - 7 + 5)); }
draw.push(line(poly(inner), 3, 1.6, { step: 3 }));
for (let i = 0; i < 4; i++) draw.push(fill(petal(...polar(0, 0, 5, i * 90), ...polar(0, 0, 36, i * 90), .17), 3, { step: 4 }));
draw.push(fill(circle(0, 0, 4), 1, { step: 4 }));
export default { id: 'star-and-cross', name: 'Star and cross', native: 'Star and cross', origin: 'Iran', region: 'Middle East', craft: 'glazed tile', make: 'lay', w: s, h: s, palette: ['#0f7c86', '#123a6b', '#0a2342', '#e8b04a', '#f3ead7'], about: 'Eight-pointed stars, and the cross-shaped tiles that fit exactly between them.', source: 'https://www.metmuseum.org/art/collection/search/450455', draw };
