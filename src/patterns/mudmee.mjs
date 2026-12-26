import { cells, grid, rng } from '../shapes.mjs';
const r = rng(5), slip = Array.from({ length: 48 }, () => Math.round(r() * 2 - 1));
const rows = grid(40, 48, (i, j) => { const u = (i + slip[j] + 40) % 40, d = Math.abs(u - 20) + Math.abs(j - 24) * .85; return d < 3 ? 'e' : d < 6 ? 'c' : d < 9 ? 'b' : d < 12 ? 'a' : d < 14 ? 'd' : d < 18 ? 'a' : d < 20 ? 'b' : d < 26 ? 'c' : d < 28 ? 'd' : d < 32 ? 'e' : d < 34 ? 'd' : 'a'; });
const draw = cells(rows, { b: 1, c: 2, d: 3, e: 4 }, 5, { height: 4 });
export default { id: 'mudmee', name: 'Mudmee', native: 'มัดหมี่', origin: 'Isan, Thailand', region: 'Southeast Asia', craft: 'weft ikat silk', make: 'weave', w: 40 * 5, h: 48 * 4, palette: ['#4a1530', '#e7b04b', '#b23a48', '#f4e2c4', '#2e6f73'], about: 'The weft is tied and dyed before weaving, which gives the diamonds their feathered edges.', source: 'https://th.wikipedia.org/wiki/มัดหมี่', draw };
