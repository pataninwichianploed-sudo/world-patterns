import { fill, line, rect, rng } from '../shapes.mjs';
const s = 240, r = rng(11), draw = []; let last = 0;
(function cut(x, y, w, h, n) {
  if (n && Math.max(w, h) > 46) { const k = .32 + r() * .36; return w > h ? (cut(x, y, w * k, h, n - 1), cut(x + w * k, y, w * (1 - k), h, n - 1)) : (cut(x, y, w, h * k, n - 1), cut(x, y + h * k, w, h * (1 - k), n - 1)); }
  let c; do c = 1 + Math.floor(r() * 7); while (c === last); last = c;
  draw.push(line(rect(x, y, w, h), 0, 2.4, { fill: c, step: 0 }), line(rect(x + 4, y + 4, w - 8, h - 8), 0, 1, { dash: '3 3', opacity: .8, step: 1, cap: false }));
})(0, 0, s, s, 5);
export default { id: 'jogakbo', name: 'Jogakbo', native: '조각보', origin: 'Korea', region: 'East Asia', craft: 'patchwork', make: 'lay', w: s, h: s, palette: ['#efe7da', '#c94f4f', '#e8a33d', '#4f7f8c', '#8fb09a', '#d8b4b0', '#3c4a6b', '#a98f72'], about: 'Wrapping cloths pieced from left-over scraps, with every seam showing.', source: 'https://en.wikipedia.org/wiki/Bojagi', draw };
