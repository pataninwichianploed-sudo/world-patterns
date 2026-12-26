<p align="center"><a href="https://pataninwichianploed-sudo.github.io/world-patterns/"><img src="docs/wall.gif" width="800" alt="Twelve traditional patterns weaving, stitching, tiling and drawing themselves"></a></p>

<h1 align="center">World Patterns</h1>

<p align="center"><!-- count -->46 traditional patterns from around the world, as code.<br>
Woven ones weave, stitched ones stitch, tiled ones lay their tiles.</p>

<p align="center"><b><a href="https://pataninwichianploed-sudo.github.io/world-patterns/">Open the gallery</a></b> · <a href="docs/CATALOG.md">Catalogue</a> · <a href="README.th.md">ภาษาไทย</a></p>

AI-made pages tend to look alike: another purple gradient, another blurry blob. People have been solving "this surface is boring" for a few thousand years. Here are some of their answers, ready to paste.

- **Plain CSS and SVG.** No dependencies, no build step, no image files to host.
- **Seamless.** Every tile is compared, pixel by pixel, with the same area drawn in one piece.
- **Any colours, any size.** Every colour in a pattern can be changed.
- **Animated.** One SVG file that makes itself, and stays still for people who ask for reduced motion.
- **Credited.** Each pattern names its place, its craft and a source.

## Use it

**In the browser.** Open the [gallery](https://pataninwichianploed-sudo.github.io/world-patterns/), pick one, change the colours, copy the CSS.

**As a link.** Every pattern is a ready-made tile:

```css
.hero { background: url("https://cdn.jsdelivr.net/gh/pataninwichianploed-sudo/world-patterns@1/dist/svg/seigaiha.svg"); }
```

**From the command line** (Node 20 or newer):

```sh
npx github:pataninwichianploed-sudo/world-patterns list japan
npx github:pataninwichianploed-sudo/world-patterns css kente --selector ".hero" --scale 1.5
npx github:pataninwichianploed-sudo/world-patterns animate asanoha --size 1200x630 --out asanoha.svg
```

**With an AI agent.** The repo is also a skill. For Claude Code:

```sh
git clone https://github.com/pataninwichianploed-sudo/world-patterns ~/.claude/skills/world-patterns
```

Then ask for what you want: *"Give the pricing page a quiet Japanese pattern in our brand colours."* The agent picks one, recolours it, checks that text stays readable and tells you where the pattern comes from.

**In JavaScript.** Works in Node and in the browser:

```js
import { find, css, areaSvg } from './src/index.mjs';

css(find('girih'), { selector: '.card', palette: ['#101820', '#f2aa4c'] });
areaSvg(find('kente'), { width: 1200, height: 630, animate: true });
```

## What's inside

<!-- list -->
| Region | Patterns |
|---|---|
| Africa | Beni Ourain, Bògòlanfini, Kente, Kuba cloth, Ndebele wall, Zellige |
| Americas | Chakana, Drunkard's path, Log cabin, Stepped fret |
| Central Asia | Uzbek ikat |
| East Asia | Asanoha, Hitomezashi, Jogakbo, Kikko, Leiwen, Seigaiha, Shippo, Tatewaku, Uroko, Yagasuri |
| Europe | Argyle, Bargello, Sea waves, Celtic knot, Cosmatesque, Fair Isle, Guilloche, Houndstooth, Greek key, Pajarita, Point de Hongrie, Selburose, Tartan, Tumbling blocks, Vyshyvanka |
| Middle East | Six-fold girih, Star and cross, Tatreez |
| South Asia | Bandhani, Jaali, Sikku kolam, Leheriya |
| Southeast Asia | Binakol, Mudmee, Prajam yam |
<!-- /list -->

## Add a pattern

A pattern is one small file: a tile size, a palette, and the shapes in the order the maker would put them down. [Hitomezashi](src/patterns/hitomezashi.mjs) is a good one to read first.

1. Copy a file in `src/patterns/` and change it.
2. `npm run build`, then `node tools/sheet.mjs out.png your-id` to see it.
3. `npm test` and `npm run seams` (the picture and the seam check need Chrome).

Patterns need a source that names them. Please don't send sacred or restricted designs, or ones that belong to a living artist. If something here is wrong about your culture, open an issue and it will be fixed or removed.

## Licence

The code is [MIT](LICENSE), so commercial work is fine. The patterns are older than any licence. When you use one, saying where it comes from is a kind thing to do.

These are drawings in the spirit of each tradition, made with code. They don't replace the work of the people who weave, carve and stitch the real ones.
