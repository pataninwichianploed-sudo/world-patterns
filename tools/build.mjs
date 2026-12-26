// Writes everything that is made from the patterns: the index, the ready-made files and the catalogue.
import fs from 'node:fs';
const root = new URL('../', import.meta.url), at = f => new URL(f, root), put = (f, s) => fs.writeFileSync(at(f), s);
const files = fs.readdirSync(at('src/patterns/')).filter(f => f.endsWith('.mjs')).sort();
put('src/index.mjs', `// Made by tools/build.mjs.\n${files.map((f, i) => `import p${i} from './patterns/${f}';`).join('\n')}\nexport const patterns = [${files.map((_, i) => 'p' + i).join(', ')}];\nexport const find = id => patterns.find(p => p.id === id);\nexport * from './core.mjs';\n`);
const { patterns, css, tileSvg, areaSvg } = await import(at('src/index.mjs'));
for (const d of ['dist', 'docs/thumbs']) { fs.rmSync(at(d), { recursive: true, force: true }); fs.mkdirSync(at(d), { recursive: true }); }
fs.mkdirSync(at('dist/svg'));
for (const p of patterns) { put(`dist/svg/${p.id}.svg`, tileSvg(p) + '\n'); put(`docs/thumbs/${p.id}.svg`, areaSvg(p, { width: 300, height: 190 }) + '\n'); }
put('dist/world-patterns.css', `/* World Patterns, MIT. Add class="wp wp-seigaiha" to any element. */\n${patterns.map(p => css(p, { selector: `.wp-${p.id}` })).join('\n')}\n`);
const regions = [...new Set(patterns.map(p => p.region))].sort();
put('docs/CATALOG.md', `# Catalogue\n\n${patterns.length} patterns. Made by \`node tools/build.mjs\`.\n\n${regions.map(r => `## ${r}\n\n| | Pattern | From | Craft | About |\n|---|---|---|---|---|\n${patterns.filter(p => p.region === r).map(p => `| <img src="thumbs/${p.id}.svg" width="220" alt="${p.name}"> | **${p.name}**${p.native === p.name ? '' : `<br>${p.native}`}<br>\`${p.id}\` | ${p.origin} | ${p.craft} | ${p.about} [Source](${p.source}) |`).join('\n')}`).join('\n\n')}\n`);
for (const readme of ['README.md', 'README.th.md'].map(at)) if (fs.existsSync(readme)) fs.writeFileSync(readme, fs.readFileSync(readme, 'utf8').replace(/<!-- count -->\d*/g, `<!-- count -->${patterns.length}`).replace(/(<!-- list -->)[\s\S]*?(<!-- \/list -->)/, `$1\n| Region | Patterns |\n|---|---|\n${regions.map(r => `| ${r} | ${patterns.filter(p => p.region === r).map(p => p.name).join(', ')} |`).join('\n')}\n$2`));
console.log(`${patterns.length} patterns, ${regions.length} regions`);
