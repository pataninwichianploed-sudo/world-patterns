// Films a wall of patterns making themselves, for the README. Needs Chrome and ffmpeg.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { open } from './browser.mjs';
import { find, areaSvg } from '../src/index.mjs';
const wall = ['asanoha', 'kente', 'star-and-cross', 'celtic-knot', 'prajam-yam', 'bargello', 'seigaiha', 'zellige', 'fair-isle', 'pajarita', 'mudmee', 'kolam'], cw = 200, ch = 150, fps = 10, make = 4.2, hold = 2.2, W = cw * 4, H = ch * 3;
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'film-')), n = Math.round((make + hold) * fps), first = Math.round(make * fps), workers = 4;
// The film opens on the finished wall, so a still preview is never empty.
const page = `<body style="margin:0;display:grid;grid-template-columns:repeat(4,${cw}px)">${wall.map(id => `<div style="height:${ch}px">${areaSvg(find(id), { width: cw, height: ch, scale: .72, animate: true, seconds: make * .84 })}</div>`).join('')}`;
// Each browser films every fourth frame.
await Promise.all(Array.from({ length: workers }, async (_, k) => {
  const b = await open(W, H); await b.html(page);
  await b.run('Promise.all(document.getAnimations().map(a=>{a.pause();return a.ready})).then(()=>1)');
  for (let i = k; i < n; i += workers) { await b.run(`document.getAnimations().forEach(a=>{a.currentTime=${(i + first) % n / fps * 1000}});new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(1))))`); fs.writeFileSync(path.join(dir, `${String(i).padStart(3, '0')}.png`), await b.shot()); }
  await b.close();
}));
const out = new URL('../docs/', import.meta.url), file = f => decodeURIComponent(new URL(f, out).pathname).replace(/^\/(\w:)/, '$1');
// Chrome mixes two kinds of PNG, which makes ffmpeg start over halfway, so the frames become one plain clip first.
const clip = path.join(dir, 'clip.mkv'), colours = path.join(dir, 'colours.png');
const ff = (...a) => { const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...a], { encoding: 'utf8' }); if (r.status) throw new Error(r.stderr || r.error?.message); };
ff('-framerate', String(fps), '-start_number', '0', '-i', path.join(dir, '%03d.png'), '-c:v', 'ffv1', '-pix_fmt', 'bgr0', clip);
ff('-i', clip, '-vf', 'palettegen=max_colors=128', '-update', '1', colours);
ff('-i', clip, '-i', colours, '-lavfi', 'paletteuse=dither=none:diff_mode=rectangle', file('wall.gif'));
fs.rmSync(dir, { recursive: true, force: true });
const c = await open(1280, 640), ids = [...wall, 'girih', 'jogakbo', 'log-cabin', 'guilloche'];
await c.html(`<body style="margin:0;display:grid;grid-template-columns:repeat(4,320px)">${ids.slice(0, 16).map(id => `<div style="height:160px">${areaSvg(find(id), { width: 320, height: 160, scale: .9 })}</div>`).join('')}`);
fs.writeFileSync(new URL('cover.png', out), await c.shot()); await c.close();
console.log('wall.gif', Math.round(fs.statSync(new URL('wall.gif', out)).size / 1024), 'KB');
