import { fill } from '../shapes.mjs';
const w = 176, h = 72, a = 31, e = 3;
const top = (y, k) => [y + k * a, y - k * a];
const [l, m] = top(h * .5, 1);
const wave = (o, back) => back ? `L${w + e} ${l + o}L${w} ${l + o}C${w * .8} ${l + o} ${w * .7} ${m + o} ${w / 2} ${m + o}C${w * .3} ${m + o} ${w * .2} ${l + o} 0 ${l + o}L${-e} ${l + o}Z` : `M${-e} ${l + o}L0 ${l + o}C${w * .2} ${l + o} ${w * .3} ${m + o} ${w / 2} ${m + o}C${w * .7} ${m + o} ${w * .8} ${l + o} ${w} ${l + o}L${w + e} ${l + o}`;
const draw = [fill(wave(0) + wave(h / 2, true), 1)];
export default { id: 'calcada', name: 'Sea waves', native: 'Calçada portuguesa', origin: 'Lisbon, Portugal', region: 'Europe', craft: 'stone paving', make: 'print', w: w, h: h, palette: ['#f2efe8', '#23272b'], about: 'Black and white stone laid as waves, in homage to the sea. Rossio square in Lisbon has it, and so does the beach at Copacabana.', source: 'https://en.wikipedia.org/wiki/Portuguese_pavement', draw };
