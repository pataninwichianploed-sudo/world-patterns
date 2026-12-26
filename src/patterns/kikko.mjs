import { line, fill, poly, ngon, petal, polar, circle } from '../shapes.mjs';
const r = 40, w = r * Math.sqrt(3), draw = [];
for (const [x, y] of [[0, 0], [w / 2, r * 1.5]]) {
  draw.push(line(poly(ngon(x, y, r, 6, 30)), 1, 3.4), line(poly(ngon(x, y, r * .78, 6, 30)), 1, 1.4, { step: 1 }));
  for (let i = 0; i < 6; i++) draw.push(fill(petal(...polar(x, y, 5, i * 60), ...polar(x, y, r * .54, i * 60), .2), 2, { step: 2 }));
  draw.push(fill(circle(x, y, 3.4), 1, { step: 2 }));
}
export default { id: 'kikko', name: 'Kikko', native: '亀甲', origin: 'Japan', region: 'East Asia', craft: 'textile weaving', make: 'draw', w: w, h: 3 * r, palette: ['#22402f', '#d9b65d', '#f3ead2'], about: 'Tortoiseshell hexagons, one inside another, with a flower in the middle.', source: 'https://ja.wikipedia.org/wiki/亀甲文様', draw };
