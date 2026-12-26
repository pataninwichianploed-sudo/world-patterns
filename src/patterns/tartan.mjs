import { fill, line, rect, path } from '../shapes.mjs';
const s = 160, bands = [[0, 34, 1], [42, 5, 3], [58, 28, 2], [94, 3, 4], [103, 3, 4], [114, 28, 2], [152, 4, 3]], draw = [];
bands.forEach(([x, w, c]) => draw.push(fill(rect(x, -1, w, s + 2), c, { opacity: .8 })));
bands.forEach(([y, h, c]) => draw.push(fill(rect(-1, y, s + 2, h), c, { opacity: .62, step: 1 })));
for (let i = 0; i < s; i += 5) draw.push(line(path([[i - 2, -2], [i + s + 2, s + 2]]), 5, 1.1, { opacity: .2, cap: false, step: 2 }));
export default { id: 'tartan', name: 'Tartan', native: 'Breacan', origin: 'Scottish Highlands', region: 'Europe', craft: 'twill weaving', make: 'weave', w: s, h: s, palette: ['#8f1d2c', '#17345c', '#1f5d43', '#f1c232', '#f5efe0', '#0d0d10'], about: 'The same order of coloured threads runs both ways. This sett is made up, not a clan tartan.', source: 'https://en.wikipedia.org/wiki/Tartan', draw };
