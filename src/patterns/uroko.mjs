import { fill, poly } from '../shapes.mjs';
const s = 56, h = 44, draw = [];
const tri = (x, y, k = 0) => poly([[x, y + k * 1.7], [x + s / 2 - k * 1.5, y + h - k], [x - s / 2 + k * 1.5, y + h - k]]);
draw.push(fill(tri(s / 2, 0), 1), fill(tri(0, h), 1), fill(tri(s / 2, 0, 9), 2, { step: 1 }), fill(tri(0, h, 9), 2, { step: 1 }));
export default { id: 'uroko', name: 'Uroko', native: '鱗', origin: 'Japan', region: 'East Asia', craft: 'textile printing', make: 'lay', w: s, h: 2 * h, palette: ['#f2e6cf', '#1f1d1b', '#c0392b'], about: 'Rows of triangles, read as the scales of a fish or snake.', source: 'https://ja.wikipedia.org/wiki/鱗文様', draw };
