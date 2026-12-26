import { fill, line, poly, path } from '../shapes.mjs';
const w = 76, h = 116, draw = [];
[[w / 2, h / 2, 1], [0, 0, 2]].forEach(([x, y, c], i) => draw.push(fill(poly([[x, y - h / 2], [x + w / 2, y], [x, y + h / 2], [x - w / 2, y]]), c, { step: i })));
for (const [x, y] of [[w / 2, h / 2], [0, 0]]) for (const k of [-1, 1]) draw.push(line(path([[x - w / 4 , y - k * h / 4], [x + w / 4, y + k * h / 4]]), 3, 1.6, { dash: '5 4', cap: false, step: 2 }));
export default { id: 'argyle', name: 'Argyle', native: 'Argyll', origin: 'Argyll, Scotland', region: 'Europe', craft: 'knitting', make: 'stitch', w: w, h: h, palette: ['#e8dfcd', '#2f4b3c', '#9c3d2e', '#f6f1e4'], about: 'Diamonds taken from the Campbell tartan, crossed by thin diagonal lines.', source: 'https://en.wikipedia.org/wiki/Argyle_(pattern)', draw };
