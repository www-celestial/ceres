#!/bin/sh
# The icons of Ceres made again from Lucide (https://lucide.dev, (c) Lucide Icons and Contributors, ISC): the font of
# the icons cut down to those that web.Icons names (src/web/theme.ce), as src/sdl/fonts/Lucide.ttf for SDL and as
# web/icons.js for the browser (a WOFF in base64, which the page adds to its fonts); then the same icons drawn again
# from Lucide's SVGs at the strokes of the page look's boards, 1.5 (a desk) and 1.75 (a phone), as Lucide-15.ttf and
# Lucide-175.ttf, web/icons-15.js and web/icons-175.js. Run it after a change of web.Icons.
# LUCIDE names the folder of the package lucide-static (npm pack lucide-static, then tar -xzf: its folder package);
# python3 and pyftsubset come with fontTools, the outlines of the strokes with picosvg and skia-pathops (pip install
# fonttools picosvg skia-pathops).
set -e
cd "$(dirname "$0")/.."
dist=${LUCIDE:?set LUCIDE to the folder of the package lucide-static}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
# the code points of the table of web.Icons, as pyftsubset takes them
sed -n '/^iconCodes = \[/,/^\]/p' src/web/theme.ce | grep -o ':[0-9a-f]\{4\}' | sed 's/^:/U+/' | paste -sd, - > "$tmp/unicodes"
count=$(tr ',' '\n' < "$tmp/unicodes" | wc -l)
# Lucide's font as Ceres takes it: without its table of ligatures (an icon is named by its code point, and fontTools
# can't read that table), its box the square of an icon on every system (the ascent of Windows and the gap of the lines
# as the others' are), and 240 units to the square instead of 1000: the icons are drawn on a grid of 24, so a unit is
# a tenth of a step of it, and the outlines take a fifth less room. Each glyph's left side bearing is set to where its
# outline starts: Lucide's font gives every glyph a bearing of 0, which a TrueType rasterizer (FreeType, so Chrome's)
# honours by moving the outline to the left edge of the square, losing the inset of Lucide's grid of 24; set, an icon
# covers the pixels of Lucide's own SVG at its size
python3 -I - "$dist/font/lucide.ttf" "$tmp/lucide.ttf" <<'PY' 2> /dev/null
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.scaleUpem import scale_upem
font = TTFont(sys.argv[1])
glyf, hmtx = font["glyf"], font["hmtx"]
for name in font.getGlyphOrder():
    g = glyf[name]
    if g.numberOfContours != 0:
        g.recalcBounds(glyf)
        hmtx[name] = (hmtx[name][0], g.xMin)
del font["GSUB"]
os2 = font["OS/2"]
os2.usWinAscent, os2.usWinDescent, os2.sTypoLineGap = font["hhea"].ascent, -font["hhea"].descent, 0
scale_upem(font, 240)
font.save(sys.argv[2])
PY
pyftsubset "$tmp/lucide.ttf" --unicodes-file="$tmp/unicodes" --output-file=src/sdl/fonts/Lucide.ttf --no-hinting --name-IDs='*' 2> /dev/null
pyftsubset "$tmp/lucide.ttf" --unicodes-file="$tmp/unicodes" --output-file="$tmp/icons.woff" --flavor=woff --no-hinting --name-IDs='*' 2> /dev/null
# The sets of the other strokes: each icon's SVG at that stroke-width, its strokes made outlines (picosvg) and joined
# into one outline (skia-pathops), then drawn from the SVG's grid of 24 (y down) into the square of Lucide.ttf (y up),
# its curves made quadratic as TrueType's are, in place of the icon's glyph; its advance kept, its left side bearing
# where its outline starts, as in Lucide.ttf. In the desk's set (1.5), the icons that the page look's desk boards draw
# at another size than Lucide's are sized to theirs: each axis of the box of the icon's lines (the middle of its
# strokes, on the grid of 24) made the board's, before its strokes are made outlines, so they stay 1.5 thick; their
# shapes stay Lucide's. smile-plus, which the boards draw at 14 in the 16 of a message's tool, takes the box whose ink
# in 16 is that of the board's 14 (12 by 12).
sed -n '/^iconCodes = \[/,/^\]/p' src/web/theme.ce > "$tmp/table"
for short in 15 175; do
  stroke=$(echo "$short" | sed 's/^1/1./')
  python3 -I - src/sdl/fonts/Lucide.ttf "$dist/icons" "$tmp/table" "$stroke" "src/sdl/fonts/Lucide-$short.ttf" <<'PY'
import re, sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path
from fontTools.pens.boundsPen import BoundsPen
from picosvg.svg import SVG
from picosvg.svg_transform import Affine2D
import pathops
base, icons, table, width, out = sys.argv[1:6]
# the box x0 y0 x1 y1 of each icon's lines as the desk's boards draw it, where it isn't Lucide's own
BOARD = {"bold": (7, 5, 17.5, 19), "code": (4, 8, 20, 16), "italic": (6, 5, 18, 19), "list": (4.5, 6, 20, 18),
         "message-square": (3, 3, 21, 21), "moon": (4.64, 4, 20, 19.36), "search": (4, 4, 20, 20), "send": (4, 4, 20, 20),
         "smile": (3, 3, 21, 21), "smile-plus": (3.75, 3.7, 20.25, 20.2), "strikethrough": (4, 5, 20, 19), "text-quote": (4, 6, 20, 18)
         } if width == "1.5" else {}
def sized(svg, box):
    """The SVG svg with its lines moved and scaled, each axis apart, so that their box is box."""
    paths = [s.as_path().absolute(inplace=False).arcs_to_cubics(inplace=False) for s in SVG.fromstring(svg).shapes()]
    pen = BoundsPen(None)
    for p in paths:
        parse_path(p.d, pen)
    x0, y0, x1, y1 = pen.bounds
    sx, sy = (box[2] - box[0]) / (x1 - x0), (box[3] - box[1]) / (y1 - y0)
    move = Affine2D(sx, 0, 0, sy, box[0] - x0 * sx, box[1] - y0 * sy)
    head = re.search(r"<svg[^>]*>", svg).group(0)
    return head + "".join(f'<path d="{p.apply_transform(move).d}"/>' for p in paths) + "</svg>"
names = {}
for line in open(table):
    for m in re.finditer(r'([a-z0-9-]+):([0-9a-f]{4})', line):
        names[int(m.group(2), 16)] = m.group(1)
font = TTFont(base)
glyf, hmtx, cmap = font["glyf"], font["hmtx"], font.getBestCmap()
upem = font["head"].unitsPerEm
step = upem / 24
for code, name in sorted(names.items()):
    svg = re.sub(r'stroke-width="[0-9.]+"', f'stroke-width="{width}"', open(f"{icons}/{name}.svg").read())
    if name in BOARD:
        svg = sized(svg, BOARD[name])
    path = pathops.Path()
    for shape in SVG.fromstring(svg).topicosvg().shapes():
        p = pathops.Path()
        parse_path(shape.d, p.getPen())
        path = pathops.op(path, p, pathops.PathOp.UNION, fix_winding=True)
    pen = TTGlyphPen(None)
    path.draw(Cu2QuPen(TransformPen(pen, (step, 0, 0, -step, 0, upem)), max_err=0.5, reverse_direction=True))
    g = pen.glyph()
    g.recalcBounds(glyf)
    glyf[cmap[code]] = g
    hmtx[cmap[code]] = (hmtx[cmap[code]][0], g.xMin if g.numberOfContours else 0)
font.save(out)
PY
  pyftsubset "src/sdl/fonts/Lucide-$short.ttf" --unicodes-file="$tmp/unicodes" --output-file="$tmp/icons-$short.woff" --flavor=woff --no-hinting --name-IDs='*' 2> /dev/null
done
version=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$dist/package.json" | head -1)
{
  echo "Lucide $version, https://lucide.dev (https://github.com/lucide-icons/lucide), its font of icons lucide-static."
  echo "Copyright (c) Lucide Icons and Contributors, under the ISC License; the icons that come from Feather, (c) Cole Bemis,"
  echo "under the MIT License, both below. Ceres keeps $count of its icons, those that web.Icons names, in Lucide.ttf (for SDL)"
  echo "and web/icons.js (for the browser), cut from lucide.ttf by tools/icons.sh, which also drops its table of ligatures,"
  echo "sets its vertical measures to the square of an icon, each left side bearing to where its outline starts, and draws it"
  echo "on 240 units instead of 1000; nothing else was changed. Lucide-15.ttf and Lucide-175.ttf (web/icons-15.js and"
  echo "web/icons-175.js) hold the same icons drawn from Lucide's SVGs at a stroke-width of 1.5 and 1.75 instead of 2, their"
  echo "strokes made outlines. The text of the licence follows."
  echo
  cat "$dist/LICENSE"
} > src/sdl/fonts/Lucide-ISC.txt
# A set as a module of the browser: web/<file> holds the WOFF woff in base64, which Load adds to the document's fonts as
# the family family; at a stroke of stroke (the page's theme's IconStroke, or Lucide's 2).
module() {
  file=$1 woff=$2 family=$3 stroke=$4
  {
    echo "// $file: the font of Ceres's icons for the browser at a stroke of $stroke: $count icons of Lucide $version (https://lucide.dev,"
    echo "// (c) Lucide Icons and Contributors, ISC, src/sdl/fonts/Lucide-ISC.txt), those that web.Icons names, as a WOFF in"
    echo "// base64. tools/icons.sh writes this file. ceres.js imports it the first time the page draws one of its icons (a page"
    echo "// whose theme draws another set, or without icons, fetches nothing of it) and calls Load, which adds the font to the"
    echo "// document's fonts as $family: the promise it gives is kept once the font is ready."
    printf "const WOFF = '%s'\n" "$(base64 -w0 "$woff")"
    echo "export function Load() {"
    echo "  const face = new FontFace('$family', Uint8Array.from(atob(WOFF), c => c.charCodeAt(0)))"
    echo "  document.fonts.add(face)"
    echo "  return face.load()"
    echo "}"
  } > "web/$file"
}
module icons.js "$tmp/icons.woff" ceres-icons 2
module icons-15.js "$tmp/icons-15.woff" ceres-icons-15 1.5
module icons-175.js "$tmp/icons-175.woff" ceres-icons-175 1.75
ls -l src/sdl/fonts/Lucide.ttf src/sdl/fonts/Lucide-15.ttf src/sdl/fonts/Lucide-175.ttf web/icons.js web/icons-15.js web/icons-175.js | awk '{print $5, $9}'
