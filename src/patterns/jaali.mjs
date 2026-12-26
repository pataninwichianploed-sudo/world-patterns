import { line, fill, poly, ngon, path, polar, star } from '../shapes.mjs';
const s = 92, w = s * Math.sqrt(3), draw = [], under = [], over = [];
for (const [x, y] of [[0, 0], [w / 2, s / 2]]) {
  under.push(line(poly(star(x, y, s / 2, s / 2 / Math.sqrt(3), 6, 30)), 1, 8, { miter: false }), line(poly(ngon(x, y, s * .2, 6, 0)), 1, 5, { step: 1 }));
  over.push(line(poly(star(x, y, s / 2, s / 2 / Math.sqrt(3), 6, 30)), 2, 1.3, { step: 2 }), line(poly(ngon(x, y, s * .2, 6, 0)), 2, 1, { step: 2 }));
}
draw.push(...under, ...over);
export default { id: 'jaali', name: 'Jaali', native: 'जाली', origin: 'North India', region: 'South Asia', craft: 'pierced stone', make: 'draw', w: w, h: s, palette: ['#40302a', '#e6cba8', '#c79a6b'], about: 'Stone screens cut into hexagons and stars that let in air and broken light.', source: 'https://en.wikipedia.org/wiki/Jali', draw };
