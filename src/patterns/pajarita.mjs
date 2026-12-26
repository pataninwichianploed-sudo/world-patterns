import { fill, line, circle, ngon, poly, star } from '../shapes.mjs';
const s = 84, h = s * Math.sqrt(3) / 2, q = s * .29, draw = [];
const f = n => Math.round(n * 100) / 100;
const bird = (x, y, k, c) => { const v = [[x, y], [x + s / 2, y + h], [x - s / 2, y + h]].map(p => p); let d = `M${f(v[0][0])} ${f(v[0][1])}`; for (let i = 0; i < 3; i++) { const a = v[i], b = v[(i + 1) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; d += `A${f(q)} ${f(q)} 0 0 1 ${f(m[0])} ${f(m[1])}A${f(q)} ${f(q)} 0 0 0 ${f(b[0])} ${f(b[1])}`; } draw.push(fill(d + 'Z', c, { step: k })); draw.push(fill(poly(star(x, y + h * 2 / 3, 9, 4.5, 6, 30)), 0, { step: 2 })); };
bird(s / 2, 0, 0, 1); bird(s * 1.5, 0, 0, 2); bird(0, h, 1, 3); bird(s, h, 1, 4);
export default { id: 'pajarita', name: 'Pajarita', native: 'Pajarita nazarí', origin: 'Granada, Spain', region: 'Europe', craft: 'alicatado tile', make: 'lay', w: 2 * s, h: 2 * h, palette: ['#f3ecdc', '#1f4e79', '#2d7a5f', '#c27a1a', '#1c1c1e'], about: 'The little bird of the Alhambra: a triangle whose sides are swung into curves.', source: 'https://en.wikipedia.org/wiki/Zellij', draw };
