#!/bin/sh
# The reader of PDFs that web.Pdf uses, taken again from pdf.js (https://mozilla.github.io/pdf.js, (c) Mozilla and its
# contributors, Apache-2.0): web/pdfjs.js and web/pdfjs-worker.js, its own two files, the second with one change (below), web/pdfjs-LICENSE.txt,
# and what it asks for while it reads some files, each a module of texts in base64 that web/pdf.js imports only then:
# the codes of the letters of Chinese, Japanese and Korean fonts (Adobe's cmaps, web/pdf-data-japan.js, -gb.js, -cns.js,
# -korea.js, -other.js), the fonts that a PDF may name without holding them (Foxit's, web/pdf-data-fonts.js), and the
# decoders of JPEG 2000 and JBIG2 and of color profiles (web/pdf-data-wasm.js). The Liberation fonts and QuickJS of the package are
# left in it: the browser's own fonts stand for the first, and no script of a PDF ever runs.
# Run it to take another version: version and sum below. It needs curl, tar, sha512sum and base64; the package is
# fetched into a folder of its own, checked against its sum, and goes once done.
set -eu
cd "$(dirname "$0")/.."
version=6.5.438
sum=be0f0fc35c7e0052b2e00303be1b9697970e615f1debdf14a0400da0516173bf61a970e7650aa7397a31c371c6f74ed61ce8352583af2e13fbe7a6e875d171a4
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
curl -fsSL -o "$tmp/pdfjs.tgz" "https://registry.npmjs.org/pdfjs-dist/-/pdfjs-dist-$version.tgz"
echo "$sum  $tmp/pdfjs.tgz" | sha512sum -c - > /dev/null || { echo "tools/pdfjs.sh: the package isn't the one expected (sha512)" >&2; exit 1; }
mkdir "$tmp/x"
tar xzf "$tmp/pdfjs.tgz" -C "$tmp/x" --no-same-owner --exclude='*Liberation*' --exclude='*LIBERATION*' --exclude='*quickjs*' --exclude='*QUICKJS*' --exclude='*.map'
from=$tmp/x/package

cp "$from/build/pdf.min.mjs" web/pdfjs.js
cp "$from/build/pdf.worker.min.mjs" web/pdfjs-worker.js
cp "$from/LICENSE" web/pdfjs-LICENSE.txt
# One change in the worker, said in its first line: a page of the list that is no page is an error of its own, and the pages after it are
# read; as it comes, the list ends there and they are lost.
was='wrong type of object."));break}let f=' now='wrong type of object."));e.posInKids++;continue}let f='
[ "$(grep -cF "$was" web/pdfjs-worker.js)" = 1 ] || { echo "tools/pdfjs.sh: the worker isn't the one this change was written for" >&2; exit 1; }
W=$was N=$now awk 'BEGIN { w = ENVIRON["W"]; n = ENVIRON["N"]; print "// Changed by Ceres (tools/pdfjs.sh): the pages after one that is damaged in the list of pages are read." }
  { i = index($0, w); if (i) $0 = substr($0, 1, i - 1) n substr($0, i + length(w)); print }' web/pdfjs-worker.js > "$tmp/worker.js"
cp "$tmp/worker.js" web/pdfjs-worker.js
chmod 644 web/pdfjs.js web/pdfjs-worker.js web/pdfjs-LICENSE.txt

# The licences files given, as a comment in the head of a module.
licences() {
  for f in "$@"; do
    echo "//"
    echo "// ---- ${f##*/}"
    sed -E 's/\r$//; s,^// ?,,; s,^,// ,; s/ +$//' "$f"
  done
}
# The module $1, whose head says $2, with the files given after, by their names.
module() {
  out=$1; what=$2; shift 2
  { echo "// $what, from pdfjs-dist $version: made by tools/pdfjs.sh, imported by web/pdf.js when a PDF asks for it."
    cat "$tmp/licences"
    echo "export default {"
    for f in "$@"; do printf "'%s': '" "${f##*/}"; base64 < "$f" | tr -d '\n'; echo "',"; done
    echo "}"
  } > "$out"
}

licences "$from/cmaps/LICENSE" > "$tmp/licences"
japan= gb= cns= korea= other=
for f in "$from"/cmaps/*.bcmap; do
  case ${f##*/} in
    UniGB* | GB* | Adobe-GB*) gb="$gb $f" ;;
    UniCNS* | CNS* | B5* | ET* | HK* | Adobe-CNS*) cns="$cns $f" ;;
    UniKS* | KSC* | Adobe-Korea*) korea="$korea $f" ;;
    WP-Symbol*) other="$other $f" ;;
    *) japan="$japan $f" ;;
  esac
done
# The paths hold no space: the folder is mktemp's, the names Adobe's.
module web/pdf-data-japan.js "The codes of the letters of Japanese fonts" $japan
module web/pdf-data-gb.js "The codes of the letters of simplified Chinese fonts" $gb
module web/pdf-data-cns.js "The codes of the letters of traditional Chinese fonts" $cns
module web/pdf-data-korea.js "The codes of the letters of Korean fonts" $korea
module web/pdf-data-other.js "The codes of the letters of symbols" $other
licences "$from/standard_fonts/LICENSE_FOXIT" > "$tmp/licences"
module web/pdf-data-fonts.js "The fonts that a PDF may name without holding them" "$from"/standard_fonts/Foxit*.pfb
licences "$from/wasm/LICENSE_JBIG2" "$from/wasm/LICENSE_PDFJS_JBIG2" "$from/wasm/LICENSE_OPENJPEG" "$from/wasm/LICENSE_PDFJS_OPENJPEG" "$from/wasm/LICENSE_QCMS" "$from/wasm/LICENSE_PDFJS_QCMS" > "$tmp/licences"
module web/pdf-data-wasm.js "The decoders of JBIG2, JPEG 2000 and color profiles" "$from/wasm/jbig2.wasm" "$from/wasm/openjpeg.wasm" "$from/wasm/qcms_bg.wasm"
wc -c web/pdfjs*.js web/pdf-data-*.js
