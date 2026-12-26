import { fill, rect } from '../shapes.mjs';
const sizes = [3, 5, 8, 12, 16, 19, 16, 12, 8, 5], sum = sizes.reduce((a, b) => a + b), at = sizes.map((_, i) => sizes.slice(0, i).reduce((a, b) => a + b, 0));
const draw = sizes.map((h, j) => fill(sizes.map((w, i) => (i + j) % 2 ? rect(at[i], at[j], w, h) : '').join(''), 1, { step: j }));
export default { id: 'binakol', name: 'Binakol', native: 'Binakael', origin: 'Ilocos, Philippines', region: 'Southeast Asia', craft: 'weaving', make: 'weave', w: sum, h: sum, palette: ['#f3eee3', '#1c1b1a'], about: 'Checks that shrink and grow so that flat cloth seems to ripple.', source: 'https://en.wikipedia.org/wiki/Binakael', draw };
