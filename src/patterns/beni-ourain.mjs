import { line, path, rng } from '../shapes.mjs';
const w = 168, h = 220, r = rng(8), draw = [];
const wool = Array.from({ length: 60 }, () => { const x = r() * w, y = r() * h; return path([[x, y], [x + 2, y + 6 + r() * 5]]); }).join(''); draw.push(line(wool, 2, 1.6, { step: 0, dash: '20 0' }));
const zig = (x, k) => { const p = []; for (let i = 0; i <= 14; i++) { const t = i / 14, u = t < .5 ? t * 2 : 2 - t * 2; p.push([x + k * u * w / 2 + (i % 14 && i !== 7 ? (r() - .5) * 6 : 0), t * h]); } draw.push(line(path(p), 1, 5, { step: 1 })); };
zig(0, 1); zig(w, -1);
for (const [x, y] of [[w / 2, 0], [0, h / 2]]) for (const k of [-1, 1]) draw.push(line(path([[x - 9, y - 12 * k], [x + 9, y + 12 * k]]), 1, 3.4, { step: 2 }));
export default { id: 'beni-ourain', name: 'Beni Ourain', native: 'Beni Ourain', origin: 'Atlas Mountains, Morocco', region: 'Africa', craft: 'knotted wool rugs', make: 'draw', w: w, h: h, palette: ['#f3ecdf', '#2f2925', '#d8ccb8'], about: 'Undyed cream wool crossed by loose dark diamonds.', source: 'https://en.wikipedia.org/wiki/Moroccan_rugs', draw };
