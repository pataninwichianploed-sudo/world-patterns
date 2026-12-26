import { line, path } from '../shapes.mjs';
const s = 15, turns = [0, 1, 1, 0, 1, 0, 0, 1, 0, 1], n = turns.length, draw = [];
turns.forEach((t, k) => { for (let i = t; i < n; i += 2) draw.push(line(path([[i * s + 3, k * s], [(i + 1) * s - 3, k * s]]), 1, 2.8), line(path([[k * s, i * s + 3], [k * s, (i + 1) * s - 3]]), 1, 2.8, { step: 1 })); });
export default { id: 'hitomezashi', name: 'Hitomezashi', native: '一目刺し', origin: 'Japan', region: 'East Asia', craft: 'sashiko stitching', make: 'stitch', w: n * s, h: n * s, palette: ['#243b5a', '#f7f3e8'], about: 'Single running stitches in rows and columns. Figures appear from where each thread starts.', source: 'https://en.wikipedia.org/wiki/Sashiko', draw };
