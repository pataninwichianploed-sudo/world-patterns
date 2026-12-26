import { cells, grid } from '../shapes.mjs';
const draw = cells(grid(8, 8, (i, j) => (((i - j + 8) % 4 < 2 ? i < 4 : j < 4) ? 'k' : '.')), { k: 1 }, 8);
export default { id: 'houndstooth', name: 'Houndstooth', native: 'Dogstooth', origin: 'Scottish Lowlands', region: 'Europe', craft: 'twill weaving', make: 'weave', w: 64, h: 64, palette: ['#f4f0e6', '#1d1d1f'], about: 'Four dark and four light threads each way, crossed in a two-by-two twill.', source: 'https://en.wikipedia.org/wiki/Houndstooth', draw };
