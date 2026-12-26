import { cells, grid } from '../shapes.mjs';
const band = grid(16, 13, (i, j) => { const x = Math.abs(i - 8), y = Math.abs(j - 6), o = Math.min(i, 16 - i); if (y === 6) return 'c'; const d = x + y; return d === 6 || d === 5 || d <= 1 || d === 3 && x && y || (o === y && o < 3) ? 'd' : 'c'; });
const dots = k => grid(16, 1, i => i % 2 ? 'a' : k)[0], plain = 'a'.repeat(16);
const rows = [plain, dots('b'), plain, ...band, plain, dots('b'), plain, ...grid(16, 5, (i, j) => { const x = Math.abs(i % 8 - 4), y = Math.abs(j - 2); return x + y === 2 || x + y === 0 || x === 4 && !y ? 'e' : 'a'; })];
const draw = cells(rows, { b: 1, c: 2, d: 3, e: 4 }, 10, { kind: 'knit', height: 8 });
export default { id: 'fair-isle', name: 'Fair Isle', native: 'Fair Isle', origin: 'Shetland, Scotland', region: 'Europe', craft: 'stranded knitting', make: 'stitch', w: 16 * 10, h: rows.length * 8, palette: ['#e9dcc3', '#a63d2f', '#24405c', '#e8b23f', '#3f6b57'], about: 'Bands of small motifs, with only two colours in any one row.', source: 'https://en.wikipedia.org/wiki/Fair_Isle_(technique)', draw };
