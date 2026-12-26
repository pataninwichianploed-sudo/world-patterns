import { line, fill, circle, curve } from '../shapes.mjs';
const w = 96, h = 92, a = 21, y = h / 2, draw = [];
const wave = (k, x0 = 0) => `M${x0 - w / 2} ${y + k * a}C${x0 - w * .3} ${y + k * a} ${x0 - w * .2} ${y - k * a} ${x0} ${y - k * a}C${x0 + w * .2} ${y - k * a} ${x0 + w * .3} ${y + k * a} ${x0 + w / 2} ${y + k * a}`;
const band = (d, c, step) => [[17, 1], [13.5, 0], [10, c], [3, 0]].forEach(([q, i]) => draw.push(line(d, i, q, { cap: false, step })));
for (const e of [4, h - 4]) draw.push(line(`M-4 ${e}H${w + 4}`, 1, 3.5, { cap: false }));
band(wave(1), 2, 0); band(wave(-1), 3, 1);
// The same curve again, but only the part around the crossing, so that the lower ribbon comes back on top.
const B = [[0, y - a], [w * .2, y - a], [w * .3, y + a], [w / 2, y + a]], mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
const split = (b, t) => { const p = [mix(b[0], b[1], t), mix(b[1], b[2], t), mix(b[2], b[3], t)], q = [mix(p[0], p[1], t), mix(p[1], p[2], t)], m = mix(q[0], q[1], t); return [[b[0], p[0], q[0], m], [m, q[1], p[2], b[3]]]; };
const part = split(split(B, .7)[0], .3 / .7)[1], over = curve(...part.flat());
band(over, 2, 2);
for (const x of [0, w / 2]) draw.push(fill(circle(x, y, 6), 1, { step: 3 }), fill(circle(x, y, 3), 4, { step: 3 }));
export default { id: 'guilloche', name: 'Guilloche', native: 'Guilloche', origin: 'Roman mosaics', region: 'Europe', craft: 'mosaic', make: 'draw', w: w, h: h, palette: ['#f0e6d2', '#2b2a29', '#a8432f', '#5d7f86', '#d8a24a'], about: 'Two ribbons twisted around a row of eyes, used as a border on mosaic floors.', source: 'https://en.wikipedia.org/wiki/Guilloche', draw };
