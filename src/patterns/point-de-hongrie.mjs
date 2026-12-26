import { line, poly } from '../shapes.mjs';
const w = 84, b = 26, t = 48, tones = [1, 3, 2, 1, 4, 3, 2, 4], draw = [];
tones.forEach((c, i) => { const y = i * b; draw.push(line(poly([[0, y + t], [w, y], [w, y + b], [0, y + t + b]]), 0, 1.4, { fill: c }), line(poly([[w, y], [2 * w, y + t], [2 * w, y + t + b], [w, y + b]]), 0, 1.4, { fill: tones[(i * 3 + 2) % 8] })); });
export default { id: 'point-de-hongrie', name: 'Point de Hongrie', native: 'Point de Hongrie', origin: 'France', region: 'Europe', craft: 'parquet flooring', make: 'lay', w: 2 * w, h: tones.length * b, palette: ['#5a3a22', '#b98350', '#a8713f', '#c99766', '#946036'], about: 'Oak boards cut at an angle so that they meet in a straight line of points.', source: 'https://fr.wikipedia.org/wiki/Point_de_Hongrie', draw };
