import { cells } from '../shapes.mjs';
const G = 24, rows = [];
// Two kinds of block sit side by side and swap places: warp stripes, and a stepped weft design.
const stripe = i => 'kkggkkrrkkggggkkrrkkggkk'[i];
const step = (i, j) => { const d = Math.abs(i - 11.5) + Math.abs(j - 11.5); return d < 3 ? 'r' : d < 6 ? 'g' : d < 9 ? 'k' : d < 12 ? 'e' : d < 15 ? 'g' : d < 18 ? 'k' : 'r'; };
for (let j = 0; j < G * 2; j++) { let r = ''; for (let i = 0; i < G * 2; i++) { const a = (i < G) !== (j < G), u = i % G, v = j % G; r += v < 2 || v > 21 ? 'gk'[(u >> 1) % 2] : a ? stripe(u) : step(u, v); } rows.push(r); }
export default { id: 'kente', name: 'Kente', native: 'Kente', origin: 'Ghana', region: 'Africa', craft: 'strip weaving', make: 'weave', w: G * 2 * 4, h: G * 2 * 4, palette: ['#17130f', '#f2b705', '#c8102e', '#0b7a3e'], about: 'Narrow woven strips sewn edge to edge, so blocks of stripes and stepped shapes alternate.', source: 'https://en.wikipedia.org/wiki/Kente_cloth', draw: cells(rows, { g: 1, r: 2, e: 3 }, 4) };
