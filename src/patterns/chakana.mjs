import { cells, grid } from '../shapes.mjs';
const cross = (x, y, k) => x < k * 3 && y < k * 3 && !(x >= k * 2 && y >= k) && !(x >= k && y >= k * 2) ;
const rows = grid(28, 28, (i, j) => { const f = (cx, cy, A, B, C, D) => { const x = Math.min(Math.abs(i + .5 - cx), 28 - Math.abs(i + .5 - cx)), y = Math.min(Math.abs(j + .5 - cy), 28 - Math.abs(j + .5 - cy)); return x < 2 && y < 2 ? D : cross(x, y, 2) ? C : cross(x, y, 3) ? B : cross(x, y, 4) ? A : ''; }; return f(14, 14, 'b', 'e', 'c', 'e') || f(0, 0, 'd', 'c', 'b', 'd') || 'a'; });
const draw = cells(rows, { b: 1, c: 2, d: 3, e: 4 }, 6);
export default { id: 'chakana', name: 'Chakana', native: 'Chakana', origin: 'Andes', region: 'Americas', craft: 'tapestry weaving', make: 'weave', w: 168, h: 168, palette: ['#7a1630', '#f0a92e', '#f6e6c8', '#1f6a6d', '#d8472b'], about: 'A cross with stepped arms, found on Andean cloth and stonework.', source: 'https://en.wikipedia.org/wiki/Chakana', draw };
