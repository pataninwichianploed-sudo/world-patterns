import { cells, grid } from '../shapes.mjs';
const rows = grid(24, 24, (i, j) => { const x = Math.abs(i - 12), y = Math.abs(j - 12), a = Math.min(x, y), b = Math.max(x, y), u = 12 - x, v = 12 - y; if (a >= 1 && a <= 4 && b > a && b <= a + 5 && b < 10) return 'k'; const d = u + v; return d <= 1 || d === 4 || d === 3 && u && v ? 'k' : '.'; });
const draw = cells(rows, { k: 1 }, 9, { kind: 'knit', height: 8 });
export default { id: 'selburose', name: 'Selburose', native: 'Selburose', origin: 'Selbu, Norway', region: 'Europe', craft: 'knitting', make: 'stitch', w: 24 * 9, h: 24 * 8, palette: ['#f3eee4', '#22252b'], about: 'The eight-petalled rose of Norwegian mittens and sweaters.', source: 'https://en.wikipedia.org/wiki/Selburose', draw };
