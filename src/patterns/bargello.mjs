import { fill, rect } from '../shapes.mjs';
const off = [0, 13, 26, 36, 44, 50, 54, 54, 50, 44, 36, 26, 13, 0, -9, -14, -14, -9], draw = [];
for (let c = 0; c < 6; c++) off.forEach((o, i) => draw.push(fill(rect(i * 8 + .5, c * 26 - o + .6, 7, 24.8), c + 1, { step: c })));
export default { id: 'bargello', name: 'Bargello', native: 'Punto fiorentino', origin: 'Florence, Italy', region: 'Europe', craft: 'needlepoint', make: 'stitch', w: off.length * 8, h: 6 * 26, palette: ['#4a1429', '#64203b', '#a5303f', '#dd6b45', '#f2b35e', '#f7e1b0', '#2f6d6a'], about: 'Straight stitches stepped up and down to make flames.', source: 'https://en.wikipedia.org/wiki/Bargello_(needlework)', draw };
