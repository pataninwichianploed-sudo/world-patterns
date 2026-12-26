import { line, knot, path, rect, fill } from '../shapes.mjs';
const s = 48, k = knot(['1010', '1111', '1010', '1111'], ['1111', '0101', '1111', '0101'].map((r, j) => ['1111', '0101', '1111', '1010'][j]), s, .7), draw = [];
const ribbon = (d, step, cap) => [[15, 1], [10.5, 2], [2.4, 3]].forEach(([w, c]) => draw.push(line(d, c, w, { step, cap })));
for (const [w, c] of [[15, 1], [10.5, 2], [2.4, 3]]) k.strands.forEach(d => draw.push(line(d, c, w, { step: 0 })));
k.crossings.forEach(([x, y, t]) => ribbon(path([[x - 8.5, y - 8.5 * t], [x + 8.5, y + 8.5 * t]]), 1, false));
export default { id: 'celtic-knot', name: 'Celtic knot', native: 'Snaidhm Cheilteach', origin: 'Ireland and Britain', region: 'Europe', craft: 'manuscripts, carved stone', make: 'draw', w: 4 * s, h: 4 * s, palette: ['#12372a', '#0a2119', '#e3b23c', '#fbe6a8'], about: 'Plaited ribbons that pass over and under in turn, with the plait broken where a line turns back.', source: 'https://en.wikipedia.org/wiki/Celtic_knot', draw };
