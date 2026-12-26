import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { patterns, find, css, tileSvg, areaSvg } from '../src/index.mjs';
const root = new URL('../', import.meta.url), read = f => fs.readFileSync(new URL(f, root), 'utf8').replace(/\r\n/g, '\n');
const cli = (...a) => spawnSync(process.execPath, ['cli.mjs', ...a], { cwd: root, encoding: 'utf8' });

test('every file is listed once, under its own name', () => {
  const files = fs.readdirSync(new URL('src/patterns/', root)).map(f => f.replace('.mjs', '')).sort();
  assert.deepEqual(patterns.map(p => p.id).sort(), files);
});
for (const p of patterns) test(p.id, () => {
  for (const k of ['name', 'native', 'origin', 'region', 'craft', 'about']) assert.ok(p[k]?.trim(), `${k} is missing`);
  assert.match(p.source, /^https:\/\//);
  assert.ok(['draw', 'lay', 'weave', 'stitch', 'print'].includes(p.make));
  assert.ok(p.w > 0 && p.h > 0);
  assert.equal(new Set(p.palette).size, p.palette.length, 'a colour is listed twice');
  const tile = tileSvg(p);
  assert.doesNotMatch(tile, /NaN|undefined|Infinity|null/);
  p.palette.forEach(c => { assert.match(c, /^#[0-9a-f]{6}$/); assert.ok(tile.includes(c), `${c} is never used`); });
  const fresh = p.palette.map((_, i) => `#0000${(16 + i).toString(16)}`), recoloured = tileSvg(p, { palette: fresh });
  for (const c of p.palette) assert.ok(!recoloured.includes(c), `${c} cannot be changed`);
  const moving = areaSvg(p, { animate: true });
  assert.match(moving, /prefers-reduced-motion/);
  assert.doesNotMatch(areaSvg(p), /@keyframes/);
});
test('css keeps # out of the data address', () => {
  for (const p of patterns) { const url = css(p).match(/url\((["'])(.*?)\1\)/)?.[2]; assert.ok(url, p.id); assert.ok(!url.includes('#'), p.id); assert.ok(decodeURIComponent(url).includes('<svg'), p.id); }
});
test('ids can differ, so one page can hold a pattern twice', () => {
  const p = find('kente'); assert.match(areaSvg(p, { uid: '-b', animate: true }), /wp-kente-b/);
});
test('ready-made files match the source', () => {
  for (const p of patterns) assert.equal(read(`dist/svg/${p.id}.svg`), tileSvg(p) + '\n', `${p.id}: run npm run build`);
});
test('the skill and the gallery only name patterns that exist', () => {
  const lists = [...read('SKILL.md').matchAll(/^- (?:Quiet|Loud|Good).*?: (.*)$/gm)].flatMap(m => m[1].split(', ')), hero = [...read('index.html').match(/let turn = \[(.*?)\]/)[1].matchAll(/'(.*?)'/g)].map(m => m[1]);
  assert.ok(lists.length > 10 && hero.length > 5);
  for (const id of [...lists, ...hero]) assert.ok(find(id), id);
});
test('command line', () => {
  assert.match(cli('list', 'japan').stdout, /seigaiha/);
  assert.match(cli('css', 'kente', '--selector', '.hero').stdout, /^\.hero/);
  assert.match(cli('tile', 'seigaiha', '--palette', '#112233').stdout, /#112233/);
  assert.equal(JSON.parse(cli('show', 'kolam').stdout).id, 'kolam');
  for (const bad of [['css', 'nope'], ['fly'], ['svg', 'kente', '--size', 'big'], ['css', 'kente', '--scale', '-1'], ['css', 'kente', '--sise', '2'], ['css', 'kolam', '--palette', '#1,#2,#3,#4,#5,#6,#7,#8,#9']]) { const r = cli(...bad); assert.equal(r.status, 1, bad.join(' ')); assert.ok(r.stderr.trim() && !r.stderr.includes('    at ')); }
});
