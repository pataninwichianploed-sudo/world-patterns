import { fill, line, poly, star, ngon, circle, polar, petal } from '../shapes.mjs';
const s = 100, w = s * Math.sqrt(3), draw = [];
for (const [x, y] of [[0, 0], [w / 2, s / 2]]) {
  draw.push(line(poly(star(x, y, s / 2, s / 2 / Math.sqrt(3), 6, 30)), 2, 4, { fill: 1, miter: true }), line(poly(star(x, y, s * .36, s * .36 / Math.sqrt(3), 6, 30)), 2, 1.6, { fill: 3, step: 1 }));
  for (let i = 0; i < 6; i++) draw.push(fill(petal(...polar(x, y, 4, i * 60 + 30), ...polar(x, y, 21, i * 60 + 30), .22), 2, { step: 2 }));
  draw.push(fill(circle(x, y, 4), 4, { step: 2 }));
  for (const k of [-1, 1]) { const gx = x + k * s / Math.sqrt(3); draw.push(fill(poly(ngon(gx, y, 10, 3, k > 0 ? 180 : 0)), 4, { step: 2 })); }
}
export default { id: 'girih', name: 'Six-fold girih', native: 'گره', origin: 'Iran and Central Asia', region: 'Middle East', craft: 'brick and glazed tile', make: 'lay', w: w, h: s, palette: ['#d9b382', '#12657a', '#f5ead6', '#0c3547', '#c8553d'], about: 'Six-pointed stars whose points meet, with three-armed tiles in the gaps.', source: 'https://en.wikipedia.org/wiki/Girih', draw };
