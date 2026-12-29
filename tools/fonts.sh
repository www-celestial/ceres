#!/bin/sh
# The page look's fonts of Ceres, fetched and cut: Figtree v2.0.3 (https://github.com/erikdkennedy/figtree, (c) The
# Figtree Project Authors, SIL Open Font License 1.1, no Reserved Font Name, so it may be cut) and IBM Plex Mono 2.5.0
# (https://github.com/IBM/plex, (c) IBM Corp., SIL OFL 1.1 with the Reserved Font Name "Plex": it is never modified,
# only IBM's own files are used). It writes
#   src/sdl/fonts/{Figtree-Regular,Figtree-Medium,Figtree-SemiBold,Figtree-Bold,Figtree-ExtraBold,Figtree-Italic,
#   IBMPlexMono-Regular,IBMPlexMono-Medium,IBMPlexMono-SemiBold}.ttf, whole and unmodified, for SDL, with
#   Figtree-OFL.txt and IBMPlexMono-OFL.txt beside them;
#   web/fonts.js for the browser: Figtree's variable font (its weights 300 to 900 in one file, 22 kB as WOFF2 where its
#   five upright faces of 400 to 800 weigh 63 kB, and the face that Google Fonts serves, which the boards of the page
#   look were drawn in) and its italic, cut to latin + latin-ext as WOFF2, and IBM's own split files of Plex Mono
#   (Latin1 and Latin2) as they are, in base64;
#   web/fonts-whole.js for the browsers that aren't Chromium: the five upright faces of 400 to 800 made from that same
#   variable font, the pieces of each letter joined in one, which web/fonts.js imports there in its place: Firefox on
#   Linux leaves a light cut across a letter where two pieces of it overlap (the stem and the bowl of u and n);
#   web/fonts-code.js for the browser too: IBM's own split files of Plex Mono Medium and SemiBold (Latin1 and Latin2,
#   the faces codeMedium and codeStrong) as they are, in base64, which a page loads the first time it draws one; this
#   part is plain sh (sed, base64).
# Each download is checked against its sha256. It needs curl, unzip, base64 and python3 with fontTools, brotli and
# skia-pathops (pip install fonttools brotli skia-pathops); PYTHON names another interpreter, as the one of a venv.
set -e
cd "$(dirname "$0")/.."
FIGTREE=v2.0.3
PLEX=2.5.0
PYTHON=${PYTHON:-python3}
mkdir -p .cesia/tmp
tmp=$(mktemp -d .cesia/tmp/fonts.XXXXXX)
trap 'rm -rf "$tmp"' EXIT

fetch() { # url sha256 file
  curl -fsSL "$1" -o "$tmp/$3"
  echo "$2  $tmp/$3" | sha256sum -c --quiet - || { echo "fonts.sh: $3 is not the file expected (sha256)" >&2; exit 1; }
}
raw=https://raw.githubusercontent.com/erikdkennedy/figtree/$FIGTREE
fetch "$raw/fonts/ttf/Figtree-Regular.ttf" e6f1cae136bc7ea35fec04ffce4617d5e9137ac8844d6a5df619bcd5368ea4ee Figtree-Regular.ttf
fetch "$raw/fonts/ttf/Figtree-Medium.ttf" e605259d449b9f0e34dd935abb3d75d4f86759e5b947af6d11d9a7db28c8b3fd Figtree-Medium.ttf
fetch "$raw/fonts/ttf/Figtree-SemiBold.ttf" a63306f13cbf3864b092672073864b71df0bfd0cfc2e873c9e3e3a6b075eb574 Figtree-SemiBold.ttf
fetch "$raw/fonts/ttf/Figtree-Bold.ttf" 2a33fa55aa9411948d2ae776ffa9eaf97d72b8847b34857e7d59d6c8e26c563e Figtree-Bold.ttf
fetch "$raw/fonts/ttf/Figtree-ExtraBold.ttf" 31990321d2ea87d80497fc046eca0b783d1f90c1e577c8511d66a97a80f4234b Figtree-ExtraBold.ttf
fetch "$raw/fonts/ttf/Figtree-Italic.ttf" 5983a0320ffe6776f3a7b848a3b8eac72706e23121977787490b80ef06599439 Figtree-Italic.ttf
fetch "$raw/fonts/variable/Figtree%5Bwght%5D.ttf" 6d7fb937ffd4ec82f3030857d910846c0d510eb1a0cb5b23f832a980de39c305 Figtree-Variable.ttf
fetch "$raw/OFL.txt" 140d37233e7f3ce7313798befa9600893bcceaf41a55fa0fa5ad52f7f657a268 Figtree-OFL.txt
fetch "https://github.com/IBM/plex/releases/download/%40ibm%2Fplex-mono%40$PLEX/ibm-plex-mono.zip" 6d23f01257663d8cc49a0d64c22ced630b79e0e2a0ac08a0da86e9a38bbc481c plex.zip

mkdir "$tmp/plex"
unzip -q -j "$tmp/plex.zip" -d "$tmp/plex" \
  ibm-plex-mono/fonts/complete/ttf/IBMPlexMono-Regular.ttf \
  ibm-plex-mono/LICENSE.txt \
  ibm-plex-mono/fonts/split/woff2/IBMPlexMono-Regular-Latin1.woff2 \
  ibm-plex-mono/fonts/split/woff2/IBMPlexMono-Regular-Latin2.woff2 \
  ibm-plex-mono/fonts/split/woff2/IBMPlexMono-Regular.css \
  ibm-plex-mono/fonts/complete/ttf/IBMPlexMono-Medium.ttf \
  ibm-plex-mono/fonts/complete/ttf/IBMPlexMono-SemiBold.ttf \
  ibm-plex-mono/fonts/split/woff2/IBMPlexMono-Medium-Latin1.woff2 \
  ibm-plex-mono/fonts/split/woff2/IBMPlexMono-Medium-Latin2.woff2 \
  ibm-plex-mono/fonts/split/woff2/IBMPlexMono-Medium.css \
  ibm-plex-mono/fonts/split/woff2/IBMPlexMono-SemiBold-Latin1.woff2 \
  ibm-plex-mono/fonts/split/woff2/IBMPlexMono-SemiBold-Latin2.woff2 \
  ibm-plex-mono/fonts/split/woff2/IBMPlexMono-SemiBold.css
echo "7c6fbddca4b700be918f5f6183d9bd4464fa427fe435f0b480d77fe2bb8c5a43  $tmp/plex/IBMPlexMono-Regular.ttf" | sha256sum -c --quiet - ||
  { echo "fonts.sh: IBMPlexMono-Regular.ttf is not the file expected (sha256)" >&2; exit 1; }
for f in Medium:98fbd727aae340b236955879dabed4d991aac9e8e90b3b2a67ce4a59221cc97c SemiBold:f04d7c488ddf7d1fa99f2574efc3406ea4cbe17bb1af3a1ab960f84d0c96a172; do
  echo "${f#*:}  $tmp/plex/IBMPlexMono-${f%%:*}.ttf" | sha256sum -c --quiet - ||
    { echo "fonts.sh: IBMPlexMono-${f%%:*}.ttf is not the file expected (sha256)" >&2; exit 1; }
done

# SDL: the TTFs whole, with their licences
for f in Figtree-Regular Figtree-Medium Figtree-SemiBold Figtree-Bold Figtree-ExtraBold Figtree-Italic; do cp "$tmp/$f.ttf" "src/sdl/fonts/$f.ttf"; done
for f in Regular Medium SemiBold; do cp "$tmp/plex/IBMPlexMono-$f.ttf" "src/sdl/fonts/IBMPlexMono-$f.ttf"; done
cp "$tmp/Figtree-OFL.txt" src/sdl/fonts/Figtree-OFL.txt
cp "$tmp/plex/LICENSE.txt" src/sdl/fonts/IBMPlexMono-OFL.txt

# Browser: Figtree's variable font and its italic cut to latin + latin-ext (the ranges of Google Fonts' two subsets),
# Plex Mono as IBM split it. The variable font keeps its hinting, a prep of 6 instructions alone (no glyph has any),
# which tells FreeType the font hints itself: a browser on Linux then rounds each letter's advance to the pixel as it
# does for the face that Google Fonts serves, the boards' (without it, FreeType's auto-hinter moves them: « nouvelle
# ligne » at 12 is 73 pixels, the board's 77), for 116 bytes; the italic is cut without its hinting, which already
# lays it as Google's (its whole hinting would weigh 6 kB more and move it by a pixel)
unicodes='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+FEFF,U+FFFD,U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
for f in Figtree-Variable:--hinting Figtree-Italic:--no-hinting; do
  "$PYTHON" -I -m fontTools.subset "$tmp/${f%%:*}.ttf" --unicodes="$unicodes" --layout-features=kern,liga,calt,ccmp,locl,mark,mkmk,tnum \
    --flavor=woff2 "${f#*:}" --desubroutinize --name-IDs='*' --output-file="$tmp/${f%%:*}.woff2" 2> /dev/null
done

"$PYTHON" -I - "$tmp" web/fonts.js "$unicodes" <<'PY'
import base64, re, sys
from fontTools.ttLib import TTFont
tmp, out, FIGTREE_RANGE = sys.argv[1], sys.argv[2], sys.argv[3]
need = "àâäçéèêëîïôöùûüÿœæÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸŒÆ«»‹›‘’“”…€–—·"
def cmap(*files):
    got = set()
    for f in files:
        got |= set(TTFont(f).getBestCmap())
    return got
faces = [["Figtree", "300 900", "normal", "Figtree-Variable"], ["Figtree", "400", "italic", "Figtree-Italic"]]
ranges = {}
css = open(tmp + "/plex/IBMPlexMono-Regular.css").read()
for name in ("Latin1", "Latin2"):
    m = re.search(r'@font-face\s*\{[^}]*?IBMPlexMono-Regular-' + name + r'\.woff2[^}]*?unicode-range:\s*([^;}\n]+)', css)
    if not m:
        sys.exit("fonts.sh: no unicode-range for " + name + " in IBM's css")
    ranges[name] = re.sub(r'\s+', ' ', m.group(1).strip())
missing = False
rows = []
for fam, w, st, f in faces:
    path = tmp + "/" + f + ".woff2"
    got = cmap(path)
    lost = [c for c in need if ord(c) not in got]
    if lost:
        missing = True
        print("fonts.sh: " + f + " lacks " + "".join(lost), file=sys.stderr)
    data = open(path, "rb").read()
    print(f, len(data), "bytes")
    rows.append((fam, w, st, FIGTREE_RANGE, data))
plex = []
for name in ("Latin1", "Latin2"):
    path = tmp + "/plex/IBMPlexMono-Regular-" + name + ".woff2"
    data = open(path, "rb").read()
    print("IBMPlexMono-Regular-" + name, len(data), "bytes")
    plex.append(path)
    rows.append(("IBM Plex Mono", "400", "normal", ranges[name], data))
lost = [c for c in need if ord(c) not in cmap(*plex)]
if lost:
    missing = True
    print("fonts.sh: Plex Mono Latin1 + Latin2 lack " + "".join(lost), file=sys.stderr)
if missing:
    sys.exit(1)
head = """// fonts.js: the fonts of the page look for the browser, as WOFF2 in base64: Figtree v2.0.3 (its variable font, the
// weights 300 to 900 in one face, which the page look draws at 400, 500, 600, 700 and 800, and its italic 400, cut to
// latin + latin-ext; SIL OFL 1.1, src/sdl/fonts/Figtree-OFL.txt) and IBM Plex Mono 2.5.0 (400, IBM's own split files
// Latin1 and Latin2, unmodified; SIL OFL 1.1 with the Reserved Font Name "Plex", src/sdl/fonts/IBMPlexMono-OFL.txt).
// tools/fonts.sh writes this file. ceres.js imports it once a page theme asks for its fonts and calls Load: the promise
// it gives is kept once the four faces are added to the document's fonts and loaded.
const FACES = [
"""
tail = """]
// A browser that isn't Chromium (navigator.userAgentData) takes Figtree's upright faces one by one, each letter in one piece
// (fonts-whole.js): Firefox on Linux leaves a light cut where the pieces of a letter of the variable font overlap.
const whole = async () => {
  if (navigator.userAgentData) return FACES
  const [family, , style, range] = FACES[0]
  try { return [...(await import('./fonts-whole.js')).WHOLE.map(([w, b]) => [family, w, style, range, b]), ...FACES.slice(1)] } catch { return FACES }
}
export async function Load() {
  return Promise.all((await whole()).map(([family, weight, style, range, b]) => {
    const face = new FontFace(family, Uint8Array.from(atob(b), c => c.charCodeAt(0)), {weight, style, unicodeRange: range})
    document.fonts.add(face)
    return face.load()
  }))
}
"""
with open(out, "w") as o:
    o.write(head)
    for fam, w, st, rng, data in rows:
        o.write("  ['%s', '%s', '%s', '%s', '%s'],\n" % (fam, w, st, rng, base64.b64encode(data).decode()))
    o.write(tail)
PY

# Browser, not Chromium: the upright faces one by one, their letters without overlaps, as wide as the variable font's
"$PYTHON" -I - "$tmp/Figtree-Variable.woff2" web/fonts-whole.js <<'PY'
import base64, io, sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
from fontTools.varLib import instancer
with open(sys.argv[2], "w") as o:
    o.write("""// fonts-whole.js: Figtree v2.0.3 at 400, 500, 600, 700 and 800, one face each, made from the variable font of fonts.js, the
// overlapping pieces of each letter joined in one, as WOFF2 in base64 (SIL OFL 1.1, src/sdl/fonts/Figtree-OFL.txt).
// tools/fonts.sh writes this file. fonts.js imports it in a browser that isn't Chromium, in place of its variable font.
export const WHOLE = [
""")
    for w in (400, 500, 600, 700, 800):
        f = instancer.instantiateVariableFont(TTFont(sys.argv[1]), {"wght": w})
        wide = {g: f["hmtx"][g][0] for g in f.getGlyphOrder()}
        removeOverlaps(f)
        if wide != {g: f["hmtx"][g][0] for g in f.getGlyphOrder()}:
            sys.exit("fonts.sh: a letter of %d changed its width" % w)
        f.flavor = "woff2"
        b = io.BytesIO()
        f.save(b)
        print("Figtree", w, len(b.getvalue()), "bytes")
        o.write("  ['%d', '%s'],\n" % (w, base64.b64encode(b.getvalue()).decode()))
    o.write("]\n")
PY

# Browser, the faces of code at 500 and 600 (codeMedium, codeStrong): IBM's own split files Latin1 and Latin2 of Plex
# Mono Medium and SemiBold as they are, each with the unicode-range that IBM's css gives it (the same subsets as the
# Regular's in web/fonts.js), into web/fonts-code.js, which ceres.js imports the first time a text is drawn in one
range() { # css subset: the unicode-range of the file of that subset in IBM's css
  sed -n "/IBMPlexMono-[A-Za-z]*-$2\.woff2/,/}/s/.*unicode-range: *\([^;}]*\).*/\1/p" "$1" | head -n 1
}
{
  cat <<'JS'
// fonts-code.js: the faces of code at 500 and 600 of the page look for the browser, as WOFF2 in base64: IBM Plex Mono
// 2.5.0 Medium and SemiBold (IBM's own split files Latin1 and Latin2, unmodified; SIL OFL 1.1 with the Reserved Font
// Name "Plex", src/sdl/fonts/IBMPlexMono-OFL.txt), the faces codeMedium and codeStrong. tools/fonts.sh writes this
// file. ceres.js imports it the first time a page theme draws a text in one of them and calls Load: the promise it
// gives is kept once the four faces are added to the document's fonts and loaded.
const FACES = [
JS
  for w in Medium:500 SemiBold:600; do
    for s in Latin1 Latin2; do
      r=$(range "$tmp/plex/IBMPlexMono-${w%%:*}.css" "$s")
      [ -n "$r" ] || { echo "fonts.sh: no unicode-range for ${w%%:*} $s in IBM's css" >&2; exit 1; }
      echo "IBMPlexMono-${w%%:*}-$s $(wc -c < "$tmp/plex/IBMPlexMono-${w%%:*}-$s.woff2") bytes" >&2
      printf "  ['IBM Plex Mono', '%s', 'normal', '%s', '%s'],\n" "${w#*:}" "$r" "$(base64 -w 0 "$tmp/plex/IBMPlexMono-${w%%:*}-$s.woff2")"
    done
  done
  cat <<'JS'
]
export function Load() {
  return Promise.all(FACES.map(([family, weight, style, range, b]) => {
    const face = new FontFace(family, Uint8Array.from(atob(b), c => c.charCodeAt(0)), {weight, style, unicodeRange: range})
    document.fonts.add(face)
    return face.load()
  }))
}
JS
} > web/fonts-code.js
ls -l web/fonts.js web/fonts-whole.js web/fonts-code.js | awk '{print $5, $9}'
