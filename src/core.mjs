// Turns a pattern into SVG, CSS or a self-drawing SVG. No dependencies; runs in Node and in the browser.
const n2 = n => Math.round(n * 100) / 100;

/** A safe outer box of a path that uses absolute commands. */
export function box(d, pad = 0) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, x = 0, y = 0;
  const add = (a, b, q = 0) => { x0 = Math.min(x0, a - q); x1 = Math.max(x1, a + q); y0 = Math.min(y0, b - q); y1 = Math.max(y1, b + q); };
  for (const [, c, rest] of d.matchAll(/([MLHVCQAZ])([^MLHVCQAZ]*)/g)) {
    const v = (rest.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
    if (c === 'H') for (const a of v) add(x = a, y);
    else if (c === 'V') for (const a of v) add(x, y = a);
    else if (c === 'A') for (let i = 0; i < v.length; i += 7) {
      // The bulge of an arc is at most its radius away from the chord, or two radii when it is the large one.
      const q = v[i + 3] ? v[i] * 2 : v[i];
      add(x, y); add(v[i + 5], v[i + 6]); add((x + v[i + 5]) / 2, (y + v[i + 6]) / 2, q); [x, y] = [v[i + 5], v[i + 6]];
    }
    else for (let i = 0; i < v.length; i += 2) add(x = v[i], y = v[i + 1]);
  }
  return [x0 - pad, y0 - pad, x1 + pad, y1 + pad];
}

/** Every copy of every layer that touches the area, in painting order. */
function copies(p, x0, y0, x1, y1) {
  const out = [];
  p.draw.forEach((s, layer) => {
    const b = box(s.d, s.stroke === undefined ? 0 : s.width * (s.miter ? 2 : .75));
    for (let j = Math.floor((y0 - b[3]) / p.h); j <= Math.ceil((y1 - b[1]) / p.h); j++)
      for (let i = Math.floor((x0 - b[2]) / p.w); i <= Math.ceil((x1 - b[0]) / p.w); i++) {
        const X = i * p.w, Y = j * p.h;
        if (b[2] + X > x0 && b[0] + X < x1 && b[3] + Y > y0 && b[1] + Y < y1) out.push({ s, layer, X, Y, cx: (b[0] + b[2]) / 2 + X, cy: (b[1] + b[3]) / 2 + Y });
      }
  });
  // Overlapping scales are laid row by row, so a lower row covers the one above.
  if (p.stack) out.sort((a, b) => (a.s.row + a.Y) - (b.s.row + b.Y) || a.layer - b.layer || a.X - b.X);
  return out;
}

const attrs = (s, pal) => `${s.fill === undefined ? ' fill="none"' : ` fill="${pal[s.fill]}"`}${s.stroke === undefined ? '' : ` stroke="${pal[s.stroke]}" stroke-width="${n2(s.width)}"${s.cap === false ? '' : ' stroke-linecap="round"'}${s.miter ? '' : ' stroke-linejoin="round"'}`}${s.dash ? ` stroke-dasharray="${s.dash}"` : ''}${s.opacity ? ` opacity="${s.opacity}"` : ''}${s.crisp ? ' shape-rendering="crispEdges"' : ''}`;
const at = c => c.X || c.Y ? ` transform="translate(${n2(c.X)} ${n2(c.Y)})"` : '';
export const colors = (p, o = {}) => p.palette.map((c, i) => {
  const v = o.palette?.[i] ?? c;
  if (!/^(#[0-9a-f]{3,8}|[a-z]+)$/i.test(v)) throw new Error(`Not a colour: ${v}`);
  return v;
});

/** One tile as SVG. This is what repeats as a CSS background. Its size is a whole number of pixels, so no hairlines show between tiles. */
export function tileSvg(p, o = {}) {
  const pal = colors(p, o), k = o.scale ?? 1;
  const body = copies(p, 0, 0, p.w, p.h).map(c => `<path d="${c.s.d}"${attrs(c.s, pal)}${at(c)}/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(p.w * k)}" height="${Math.round(p.h * k)}" viewBox="0 0 ${n2(p.w)} ${n2(p.h)}" preserveAspectRatio="none"><path fill="${pal[0]}" d="M0 0H${n2(p.w)}V${n2(p.h)}H0Z"/>${body}</svg>`;
}

/** A CSS rule with the tile inside it. No files to host. */
export function css(p, o = {}) {
  const k = o.scale ?? 1, uri = tileSvg(p, o).replace(/"/g, "'").replace(/%/g, '%25').replace(/#/g, '%23').replace(/</g, '%3C').replace(/>/g, '%3E');
  return `${o.selector ?? '.' + p.id} {\n  background: ${colors(p, o)[0]} url("data:image/svg+xml,${uri}") 0 0 / ${Math.round(p.w * k)}px ${Math.round(p.h * k)}px;\n}`;
}

/** A filled area of any size. With `animate`, it makes itself the way the craft does. */
export function areaSvg(p, { width = 800, height = 500, scale = 1, animate = false, seconds = 5, cols, rows, uid = '', ...o } = {}) {
  // cols and rows ask for whole repeats; otherwise the area is cut wherever it ends.
  if (cols) { width = Math.round(p.w * scale) * cols; height = Math.round(p.h * scale) * (rows ?? cols); }
  const pal = colors(p, o), W = cols ? p.w * cols : width / scale, H = cols ? p.h * (rows ?? cols) : height / scale;
  const head = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${n2(W)} ${n2(H)}" preserveAspectRatio="none" role="img" aria-label="${p.name}, ${p.origin}">`;
  const ground = `<path fill="${pal[0]}" d="M0 0H${n2(W)}V${n2(H)}H0Z"/>`, all = copies(p, 0, 0, W, H);
  if (!animate) return `${head}${ground}${all.map(c => `<path d="${c.s.d}"${attrs(c.s, pal)}${at(c)}/>`).join('')}</svg>`;
  const steps = Math.max(...p.draw.map(s => s.step)) + 1, far = Math.hypot(W, H) / 2, id = `wp-${p.id}${uid}`;
  const when = {
    draw: c => .3 * c.s.step / steps + .5 * Math.hypot(c.cx - W / 2, c.cy - H / 2) / far,
    lay: c => .35 * c.s.step / steps + .45 * Math.hypot(c.cx - W / 2, c.cy - H / 2) / far,
    weave: c => .85 * Math.min(1, Math.max(0, 1 - c.cy / H)),
    stitch: c => .85 * Math.min(1, Math.max(0, (c.cy + (c.cx / W) * p.h * .5) / (H + p.h * .5))),
    print: c => { const cols = Math.ceil(W / p.w) + 1, rows = Math.ceil(H / p.h) + 1, a = Math.round(c.X / p.w) + 1, b = Math.round(c.Y / p.h) + 1; return .7 * (b * cols + a) / (cols * rows + cols) + .15 * c.s.step / steps; },
  }[p.make];
  const how = c => p.make === 'weave' ? 'w' : c.s.stroke !== undefined && c.s.fill === undefined && !c.s.dash && p.make !== 'print' ? 'd' : 'f';
  // Things that sweep in are drawn at once, at the right place, so their own transform is free to animate.
  const body = all.map(c => {
    const k = how(c), t = `style="animation-delay:${n2(when(c) * seconds)}s"`, el = `<path class="${k}" d="${c.s.d}"${attrs(c.s, pal)}${k === 'd' ? ' pathLength="1"' : ''} ${t}/>`;
    return c.X || c.Y ? `<g${at(c)}>${el}</g>` : el;
  }).join('');
  const dur = n2(seconds * .2);
  const style = `<style>#${id} .d{stroke-dasharray:1;stroke-dashoffset:1;animation:${id}-d ${dur}s ease-in-out both}#${id} .f{transform-box:fill-box;transform-origin:center;animation:${id}-f ${n2(dur * .7)}s cubic-bezier(.2,1.4,.4,1) both}#${id} .w{animation:${id}-w ${n2(dur * .8)}s ease-out both}@keyframes ${id}-d{from{stroke-dashoffset:1;opacity:0}1%{opacity:1}to{stroke-dashoffset:0;opacity:1}}@keyframes ${id}-f{from{transform:scale(.2);opacity:0}to{transform:none;opacity:1}}@keyframes ${id}-w{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}@media (prefers-reduced-motion:reduce){#${id} path{animation:none!important;stroke-dashoffset:0!important}}</style>`;
  return `${head}${style}${ground}<g id="${id}">${body}</g></svg>`;
}
