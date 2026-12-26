import { line, fill, circle, petal, polar } from '../shapes.mjs';
const w = 44, h = 112, a = 15, draw = [];
const wave = (x, k) => `M${x + k} -4L${x + k} 0C${x + k} ${h * .2} ${x - k} ${h * .3} ${x - k} ${h / 2}C${x - k} ${h * .7} ${x + k} ${h * .8} ${x + k} ${h}L${x + k} ${h + 4}`;
[[0, a], [w, -a]].forEach(([x, k]) => draw.push(line(wave(x, k), 1, 5), line(wave(x, k), 0, 1.2, { step: 1 })));
for (const [x, y] of [[w / 2, h / 2], [w * 1.5, 0]]) { for (let i = 0; i < 5; i++) draw.push(fill(petal(...polar(x, y, 3, i * 72 - 90), ...polar(x, y, 15, i * 72 - 90), .34), 2, { step: 2 })); draw.push(fill(circle(x, y, 3), 0, { step: 2 })); }
export default { id: 'tatewaku', name: 'Tatewaku', native: '立涌', origin: 'Japan', region: 'East Asia', craft: 'weaving, cut gold leaf', make: 'draw', w: 2 * w, h: h, palette: ['#e7d8c5', '#3a6b7e', '#b5563c'], about: 'Rising steam: lines that swell apart and come together again.', source: 'https://www.ngv.vic.gov.au/essay/monyo-exploring-traditional-kimono-patterns/', draw };
