#!/usr/bin/env node
import fs from 'node:fs';
import { patterns, find, css, tileSvg, areaSvg } from './src/index.mjs';
const help = `world-patterns: traditional patterns as code

  list [words]            show patterns; words match name, place or craft
  show <id>               colours, tile size and source of one pattern
  css <id>                a CSS rule with the pattern inside it
  tile <id>               one repeating tile as SVG
  svg <id>                a filled area as SVG
  animate <id>            the same area, drawing itself

  --palette "#111,#eee"   new colours, in the order "show" lists them; leave one empty to keep it
  --scale 1.5             bigger or smaller
  --size 1200x630         area for svg and animate (default 800x500)
  --seconds 5             length of the animation (default 5)
  --selector ".hero"      selector for css
  --out file              write to a file instead of the screen`;
function main([cmd, ...rest]) {
  const o = {}, words = [];
  while (rest.length) { const a = rest.shift(); if (!a.startsWith('--')) { words.push(a); continue; } const k = a.slice(2); if (!['palette', 'scale', 'size', 'seconds', 'selector', 'out'].includes(k)) throw new Error(`Unknown option ${a}`); if (!rest.length) throw new Error(`${a} needs a value`); o[k] = rest.shift(); }
  if (!cmd || cmd === 'help' || cmd === '--help') return help;
  if (cmd === 'list') { const q = words.join(' ').toLowerCase().split(' ').filter(Boolean), hit = patterns.filter(p => q.every(w => `${p.id} ${p.name} ${p.origin} ${p.region} ${p.craft}`.toLowerCase().includes(w))); return hit.length ? hit.map(p => `${p.id.padEnd(18)} ${p.name}, ${p.origin} (${p.craft})`).join('\n') : 'Nothing matches.'; }
  if (!['show', 'css', 'tile', 'svg', 'animate'].includes(cmd)) throw new Error(`Unknown command ${cmd}. Try: world-patterns help`);
  const p = find(words[0]); if (!p) throw new Error(`No pattern called "${words[0] ?? ''}". Try: world-patterns list`);
  const opt = {};
  if (o.palette) { opt.palette = o.palette.split(',').map(c => c.trim() || undefined); if (opt.palette.length > p.palette.length) throw new Error(`${p.id} has ${p.palette.length} colours, not ${opt.palette.length}`); }
  for (const k of ['scale', 'seconds']) if (o[k]) { opt[k] = Number(o[k]); if (!(opt[k] > 0)) throw new Error(`--${k} must be a number above 0`); }
  if (o.size) { const m = o.size.match(/^(\d+)x(\d+)$/); if (!m || !+m[1] || !+m[2] || +m[1] > 8000 || +m[2] > 8000) throw new Error('--size looks like 1200x630, up to 8000 each way'); [opt.width, opt.height] = [+m[1], +m[2]]; }
  if (o.selector) opt.selector = o.selector;
  const text = { show: () => JSON.stringify({ id: p.id, name: p.name, native: p.native, origin: p.origin, craft: p.craft, about: p.about, palette: p.palette, tile: [Math.round(p.w), Math.round(p.h)], source: p.source }, null, 2), css: () => css(p, opt), tile: () => tileSvg(p, opt), svg: () => areaSvg(p, opt), animate: () => areaSvg(p, { ...opt, animate: true }) }[cmd]();
  if (!o.out) return text;
  fs.writeFileSync(o.out, text + '\n'); return `Wrote ${o.out}`;
}
try { console.log(main(process.argv.slice(2))); } catch (e) { console.error(e.message); process.exitCode = 1; }
