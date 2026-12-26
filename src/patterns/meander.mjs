import { cells } from '../shapes.mjs';
const rows = ['kkkkkkkk', '........', 'kkkkkkk.', 'k.....k.', 'k.kkk.k.', 'k.k...k.', 'k.kkkkk.', 'k.......', 'kkkkkkkk', '........', 'kkkkkkkk', '........', 'cc..cc..', '..cc..cc', '........'];
const draw = cells(rows, { k: 1, c: 2 }, 8);
export default { id: 'meander', name: 'Greek key', native: 'Μαίανδρος', origin: 'Greece', region: 'Europe', craft: 'vase painting, mosaic', make: 'lay', w: 64, h: rows.length * 8, palette: ['#c8622d', '#1a1715', '#ecd9b0'], about: 'A line that keeps turning back on itself, named after a winding river.', source: 'https://en.wikipedia.org/wiki/Meander_(art)', draw };
