import { cells } from '../shapes.mjs';
const a = ['1111111.', '1.....1.', '1.111.1.', '1.1.1.1.', '1.1...1.', '1.11111.', '1.......', '11111111'].map(r => r + '1');
const flip = r => [...r].reverse().join(''), A = [...a, '.'.repeat(9)], B = [...a.map(flip), '.'.repeat(9)];
const rows = [...A.map((r, i) => r + B[i]), ...A.map((r, i) => B[i] + r)], draw = cells(rows, { 1: 1 }, 6);
export default { id: 'leiwen', name: 'Leiwen', native: '雷紋', origin: 'China', region: 'East Asia', craft: 'cast bronze', make: 'lay', w: 18 * 6, h: 18 * 6, palette: ['#173f38', '#73b39a'], about: 'Squared spirals, called thunder pattern, that fill the ground of early bronzes.', source: 'https://en.wikipedia.org/wiki/Xiangyun_(Auspicious_clouds)', draw };
