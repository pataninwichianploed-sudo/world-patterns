import { line, fill, circle, knot } from '../shapes.mjs';
const s = 44, k = knot(['1011', '1110', '1110', '1011'], ['1111', '0110', '1111', '1001'], s);
const draw = [...k.dots.map(d => fill(circle(...d, 3), 2)), ...k.strands.map(d => line(d, 1, 2.8, { step: 1 }))];
export default { id: 'kolam', name: 'Sikku kolam', native: 'சிக்கு கோலம்', origin: 'Tamil Nadu, India', region: 'South Asia', craft: 'rice-flour floor drawing', make: 'draw', w: s * 4, h: s * 4, palette: ['#8c2f1b', '#fff7ea', '#f3c178'], about: 'Lines that loop around a grid of dots, drawn on the ground at the doorstep.', source: 'https://en.wikipedia.org/wiki/Kolam', draw };
