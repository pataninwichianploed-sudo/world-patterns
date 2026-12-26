// A contact sheet, to look at patterns with your own eyes. node tools/sheet.mjs out.png [id ...] [--at seconds]
import fs from 'node:fs';
import { open } from './browser.mjs';
import { areaSvg } from '../src/core.mjs';
const args = process.argv.slice(2), k = args.indexOf('--at'), at = k < 0 ? null : Number(args.splice(k, 2)[1]), [out, ...ids] = args;
const dir = new URL('../src/patterns/', import.meta.url), all = (await Promise.all(fs.readdirSync(dir).map(f => import(new URL(f, dir))))).map(m => m.default).filter(p => !ids.length || ids.includes(p.id));
const cols = Math.min(4, Math.ceil(Math.sqrt(all.length))), w = 380, h = 280, b = await open(cols * w, Math.ceil(all.length / cols) * (h + 22));
await b.html(`<body style="margin:0;background:#fff;display:grid;grid-template-columns:repeat(${cols},${w}px);font:13px sans-serif">${all.map(p => `<div>${areaSvg(p, { width: w - 6, height: h, animate: at !== null })}<br>${p.id}</div>`).join('')}`);
if (at !== null) await b.run(`document.getAnimations().forEach(a=>{a.pause();a.currentTime=${at * 1000}})`);
fs.writeFileSync(out, await b.shot()); await b.close(); console.log(all.length, 'patterns');
