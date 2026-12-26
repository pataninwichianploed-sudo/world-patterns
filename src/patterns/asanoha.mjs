import { line, path } from '../shapes.mjs';
const s = 72, h = s * Math.sqrt(3) / 2, w = h * 2;
const draw = [];
// A triangular grid, then three lines from the middle of every triangle to its corners.
for (const [x, y] of [[0, 0], [h, s / 2]]) {
  const o = [x, y], up = [x, y + s], right = [x + h, y + s / 2], left = [x - h, y + s / 2];
  draw.push(line(path([o, up]), 1, 2.4), line(path([o, right]), 1, 2.4), line(path([o, left]), 1, 2.4));
  for (const tri of [[o, up, right], [o, up, left]]) {
    const g = [(tri[0][0] + tri[1][0] + tri[2][0]) / 3, (tri[0][1] + tri[1][1] + tri[2][1]) / 3];
    for (const v of tri) draw.push(line(path([v, g]), 1, 2.4, { step: 1 }));
  }
}
export default { id: 'asanoha', name: 'Asanoha', native: '麻の葉', origin: 'Japan', region: 'East Asia', craft: 'textile printing, joinery', make: 'draw', w, h: s, palette: ['#1d3557', '#f1e9da'], about: 'Six-pointed hemp leaves on a grid of triangles.', source: 'https://ja.wikipedia.org/wiki/麻の葉文様', draw };
