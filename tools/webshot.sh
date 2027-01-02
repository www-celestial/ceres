#!/bin/sh
# The test of the pages in a browser, after the glue of web/ceres.js that runs without one (node tests/web/keys.js, the
# keys that stay the browser's, and node tests/web/glue.js, the events as lists, a finger, the links a new tab opens):
# the invoices page and the pages of tests/web/align.ce, tests/web/emoji.ce and tests/web/faces.ce compiled from Cesia
# to WebAssembly, then served (the invoices with their app's live screen) and played by Chrome without a window, which
# tools/webshot.ce drives (cesia do webshot): the invoices page as a person uses it, then the texts of the widgets in
# the middle of their boxes and the emoji of texts in their own colors, read from the pixels, dark and light, and the
# fonts of the page look, loaded and missing; then the page of each element of the gallery (tools/docshots/kit.ce),
# checked by axe-core: no violation. Writes shots/invoices-webgl.png and prints the title of each page, which says what
# it showed. CHROME names the browser, chrome by default. axe-core (MPL-2.0, Deque Systems) is no part of Ceres: it is
# fetched from npm once, its sum checked, into the browser's folder .cesia/webshot, which git ignores.
set -e
cd "$(dirname "$0")/.."
chrome=${CHROME:-chrome}
command -v "$chrome" > /dev/null || { echo "webshot: no browser $chrome; set CHROME to a Chrome or a chrome-headless-shell" >&2; exit 1; }
node tests/web/keys.js
node tests/web/glue.js
cesia build --target wasm examples/invoices/browser.ce
cesia build --target wasm tests/web/align.ce
cesia build --target wasm tests/web/emoji.ce
cesia build --target wasm tests/web/faces.ce
cesia build --target wasm tests/web/picker.ce
cesia build --target wasm tests/web/route.ce
cesia build --target wasm tests/web/announce.ce
cesia build --target wasm tests/web/feed.ce
cesia build --target wasm tests/web/zone.ce
cesia build --target wasm tests/web/roving.ce
cesia build --target wasm tests/web/contrast.ce
cesia build --target wasm tests/web/bidi.ce
cesia build --target wasm tests/web/editing.ce
cesia build --target wasm tests/web/nesting.ce
cesia build --target wasm tests/web/order.ce
cesia build --target wasm tests/web/ratio.ce
cesia build --target wasm tests/web/tails.ce
cesia build --target wasm tests/web/dropped.ce
cesia build --target wasm tests/web/know.ce
cesia build --target wasm tools/docshots/kit.ce
axe=.cesia/webshot/axe-core.js
version=4.14.1
sum=FHfa+lmNjQZfJz1q8wKqIDwC6DExcHt/pkjNQb09a3NPjCKg2rhu5qb2S4r76ASyFNNtuFooJpZe37OgudVGtQ==
if [ "$(head -n 1 "$axe" 2>/dev/null)" != "/*! axe v$version" ]; then
  mkdir -p .cesia/webshot
  curl -fsSL --max-time 60 "https://registry.npmjs.org/axe-core/-/axe-core-$version.tgz" -o .cesia/webshot/axe-core.tgz
  [ "$(openssl dgst -sha512 -binary .cesia/webshot/axe-core.tgz | base64 -w0)" = "$sum" ] || { echo "webshot: axe-core $version from npm has not its sum" >&2; exit 1; }
  tar -xzOf .cesia/webshot/axe-core.tgz package/axe.min.js > "$axe"
  rm .cesia/webshot/axe-core.tgz
fi
CHROME="$chrome" cesia do webshot
