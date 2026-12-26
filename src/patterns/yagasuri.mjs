import { fill, line, poly, path } from '../shapes.mjs';
const w = 36, h = 46, t = 15, draw = [];
draw.push(fill(poly([[0, 0], [w / 2, t], [w, 0], [w, h], [w / 2, h + t], [0, h]]), 1), fill(poly([[w, h], [w * 1.5, h - t], [2 * w, h], [2 * w, 2 * h], [w * 1.5, 2 * h - t], [w, 2 * h]]), 1));
for (const x of [w / 2, w * 1.5]) draw.push(line(path([[x, -5], [x, 2 * h + 5]]), 2, 2, { cap: false }));
for (const x of [0, w]) draw.push(line(path([[x, -5], [x, 2 * h + 5]]), 0, 3, { cap: false }));
export default { id: 'yagasuri', name: 'Yagasuri', native: '矢絣', origin: 'Japan', region: 'East Asia', craft: 'kasuri (ikat) weaving', make: 'weave', w: 2 * w, h: 2 * h, palette: ['#f5efe2', '#5b2a6e', '#d9b8c4'], about: 'Arrow feathers in columns that point up and down in turn.', source: 'https://ja.wikipedia.org/wiki/矢絣', draw };
