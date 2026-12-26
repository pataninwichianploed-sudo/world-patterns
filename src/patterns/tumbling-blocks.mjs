import { line, poly, path } from '../shapes.mjs';
const r = 40, w = r * Math.sqrt(3), h = w / 2, draw = [];
[[0, 0], [h, r * 1.5]].forEach(([x, y], n) => {
  const sides = [[[x, y], [x + h, y - r / 2], [x, y - r], [x - h, y - r / 2]], [[x, y], [x - h, y - r / 2], [x - h, y + r / 2], [x, y + r]], [[x, y], [x + h, y - r / 2], [x + h, y + r / 2], [x, y + r]]];
  sides.forEach((p, i) => draw.push(line(poly(p), i, .8, { fill: i, step: i })));
});
export default { id: 'tumbling-blocks', name: 'Tumbling blocks', native: 'Rhombille', origin: 'Delos, Greece', region: 'Europe', craft: 'cut-stone floors', make: 'lay', w: w, h: 3 * r, palette: ['#e9e1d1', '#8fa39a', '#2f4a4e'], about: 'Three rhombs of light, middle and dark stone that the eye reads as cubes.', source: 'https://en.wikipedia.org/wiki/Rhombille_tiling', draw };
