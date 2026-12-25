#!/bin/sh
# The media of a page in a browser, alone (tests/web/media.html says what it plays): the gallery tests/web/know.ce built, then
# played by Chrome without a window, which tools/webshot.ce drives, in under a minute; tools/webshot.sh plays it with the
# other pages. CHROME names the browser, chrome by default. Without one it says so and ends with 77, neither passed nor failed.
#   CHROME=chrome-headless-shell tools/mediacheck.sh
set -e
cd "$(dirname "$0")/.."
chrome=${CHROME:-chrome}
command -v "$chrome" > /dev/null || { echo "mediacheck: SKIPPED, no browser $chrome; set CHROME to a Chrome or a chrome-headless-shell" >&2; exit 77; }
cesia build --target wasm tests/web/know.ce
mkdir -p .cesia/webshot
CHROME="$chrome" WEBSHOT_ONLY=media.html cesia do webshot
