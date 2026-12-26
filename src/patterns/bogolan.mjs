import { line, fill, path, circle, rng } from '../shapes.mjs';
const w = 180, h = 212, r = rng(3), j = k => (r() - .5) * k, draw = [];
const run = (y, pts, width = 4.5) => { const p = pts.map(([x, v]) => [x + j(2), y + v + j(2)]); draw.push(line(path([[p[0][0], p[0][1]], ...p.slice(1, -1), [p[0][0] + w, p[0][1]]]), 1, width)); };
const rule = y => run(y, [[0, 0], [45, 0], [90, 0], [135, 0], [180, 0]], 4);
rule(10); run(24, Array.from({ length: 13 }, (_, i) => [i * 15, i % 2 ? 26 : 0])); rule(62);
for (let i = 0; i < 5; i++) { const x = 18 + i * 36, y = 88; draw.push(line(path([[x - 9 + j(2), y - 10], [x + 9 + j(2), y + 10]]), 1, 4.5, { step: 1 }), line(path([[x + 9, y - 10 + j(2)], [x - 9, y + 10 + j(2)]]), 1, 4.5, { step: 1 })); draw.push(fill(circle(x + 18, y + j(3), 3.4), 1, { step: 2 })); }
rule(114); run(126, Array.from({ length: 7 }, (_, i) => [i * 30, i % 2 ? 30 : 0]), 4); run(140, Array.from({ length: 7 }, (_, i) => [i * 30, i % 2 ? 30 : 0]), 4); rule(182);
for (let i = 0; i < 12; i++) draw.push(line(path([[7.5 + i * 15 + j(2), 191], [7.5 + i * 15 + j(2), 203]]), 1, 4, { step: 2 }));
export default { id: 'bogolan', name: 'Bògòlanfini', native: 'Bògòlanfini', origin: 'Mali', region: 'Africa', craft: 'mud dyeing', make: 'draw', w: w, h: h, palette: ['#2b1c14', '#f0e3cb'], about: 'Fermented mud darkens the cloth and the pale lines are what the painter leaves.', source: 'https://en.wikipedia.org/wiki/Bogolanfini', draw };
