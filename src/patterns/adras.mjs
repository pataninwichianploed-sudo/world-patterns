import { cells, grid, rng } from '../shapes.mjs';
const r = rng(23), slip = Array.from({ length: 44 }, () => Math.round(r() * 4 - 2));
const rows = grid(44, 50, (i, j) => { const v = (j + slip[i] + 50) % 50, x = Math.abs(i - 22), y = Math.abs(v - 25), d = Math.hypot(x * 1.25, y * .82), o = Math.hypot((22 - x) * 1.5, (25 - y) * .8); return o < 3 ? 'd' : o < 6 ? 'e' : o < 8.5 ? 'b' : d < 4 ? 'd' : d < 7 ? 'b' : d < 12 ? 'c' : d < 14 ? 'a' : d < 17.5 ? 'b' : d < 20 ? 'd' : 'a'; });
const draw = cells(rows, { b: 1, c: 2, d: 3, e: 4 }, 4, { height: 5 });
export default { id: 'adras', name: 'Uzbek ikat', native: 'Adras', origin: 'Uzbekistan', region: 'Central Asia', craft: 'warp ikat silk', make: 'weave', w: 44 * 4, h: 50 * 5, palette: ['#f6efe0', '#1c2f5e', '#c22f3d', '#f0b429', '#2a8c7f'], about: 'Warp threads are dyed before weaving. They slip on the loom and blur the edges up and down.', source: 'https://en.wikipedia.org/wiki/Ikat', draw };
