---
name: world-patterns
description: Adds traditional patterns from around the world (Japanese, Islamic, Thai, African, Celtic, Andean, quilts, tartan and more) to web pages, slides, posters, cards and covers as seamless CSS or SVG, in any colours, still or self-drawing. Use whenever a design needs a background, texture, border, hero, divider or cover art, when a page looks plain or generic, when someone asks for a pattern, motif, textile, tile or cultural look, or wants an animated SVG background.
---

# World Patterns

Run commands from this skill's folder: `node cli.mjs <command>`. It needs Node 20 or newer and nothing else.

## 1. Pick

`node cli.mjs list` shows them all. `node cli.mjs list japan` or `list weaving` narrows by place, name or craft.

Choose for a reason you can say in one sentence: the subject, the place, the material, or the mood. If the person's topic belongs to a culture, use a pattern from that culture and not a neighbour's. If nothing fits, say so and offer the two closest.

- Quiet, good under content: asanoha, seigaiha, shippo, hitomezashi, kikko, jaali, tumbling-blocks
- Loud, good for a hero or a cover: kente, star-and-cross, zellige, bargello, chakana, ndebele, mudmee
- Good as a strip or a border: meander, guilloche, xicalcoliuhqui, bogolan

`node cli.mjs show <id>` gives the colours in order, the tile size, a short note and a source.

## 2. Fit it to the design

- **Colours:** pass the design's own with `--palette "#ground,#next,..."` in the order `show` lists. Leave a place empty to keep that colour: `--palette ",#c33"`. Keep the light and dark parts of the original in the same order, or the pattern falls apart.
- **Size:** `--scale`. Bigger for a hero, smaller for a card.
- **Text on top:** never put body text straight on a busy pattern. Give the text a solid panel, or bring the colours so close together that the pattern is only just there. Check contrast against the lightest and the darkest colour in it.
- **One per page** is usually enough. Give it one area to own.

## 3. Get the code

| Need | Command |
|---|---|
| Page background | `node cli.mjs css <id> --selector ".hero" --palette "..."` |
| Tile for Figma, slides or print | `node cli.mjs tile <id> --out tile.svg` |
| Cover or banner | `node cli.mjs svg <id> --size 1200x630 --out cover.svg` |
| Draws itself once | `node cli.mjs animate <id> --size 1600x900 --seconds 5 --out hero.svg` |

The CSS holds the whole pattern, so no file has to be hosted. A few detailed ones are 20 to 55 KB (celtic-knot is the largest); for those, save the tile as a file and point to it.

The animation plays once and respects reduced motion. Use it where someone will be looking at it, such as a hero or a title slide, not behind text they are reading.

## 4. Look at the result

Open the page and take a screenshot. Check that the text is easy to read, the scale suits the area, and the pattern still looks like itself in the new colours. Fix and look again.

Tell the person which pattern it is and where it comes from, in one line. Use only what `show` says; don't add meanings or stories you can't source.

## Drawing a new one

Only when nothing in the list fits. Read `src/shapes.mjs` and one file in `src/patterns/` with the same craft. Add `src/patterns/<id>.mjs`, with layers in the order a maker would put them down, then:

1. `node tools/build.mjs`
2. `node tools/sheet.mjs out.png <id>`, and look at the picture. Expect to redo it two or three times.
3. `node tools/seams.mjs <id>` and `npm test`

Steps 2 and 3 need Chrome. Find a source that names the pattern before you name it. Leave out sacred and restricted designs, and ones by living artists.
