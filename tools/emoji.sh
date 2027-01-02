#!/bin/sh
# The emoji of Ceres made again from emojibase-data (https://github.com/milesj/emojibase, (c) Miles Johnson, MIT), whose
# names and keywords come from Unicode CLDR (https://cldr.unicode.org): web/emoji-en.js and web/emoji-fr.js, the emoji
# of web.Emojis and web.EmojiButton with their names and keywords in English and in French, which the browser imports
# the first time a page asks for them and the headless and SDL back-ends read from disk. Each keeps what the panel of
# web.EmojiButton needs: the emoji of the nine groups, without the components (a tone, a hair) and the letters of the
# flags, those of Emoji 17.0 and before (the systems' fonts of 2026 draw those of 15.1; web/plus.js leaves out a newer one
# that the system would show as a box), each its name, its keywords that its name doesn't already say, how old it is, which the
# search ranks by among equals, and where it takes a tone of skin. Run it to take another version: VERSION and SUM below. npm and node do the work; the
# package is fetched into a folder of its own, checked against its sum, and goes once done.
set -e
cd "$(dirname "$0")/.."
version=18.0.0
sum=sha512-TPPRRYv2zPd0jKI+pTpMquwWNZXYAsC3IVsCMeg2X8y8fEzKwOks4/5bz0YavF5r6d71aGPpb6oDnUEwSLLMoA==
newest=17.0
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir "$tmp/pack"
# The licence of Unicode CLDR's names and keywords, as https://www.unicode.org/license.txt gives it, for the head of each file.
cat > "$tmp/unicode-license.txt" <<'LICENSE'
UNICODE LICENSE V3

COPYRIGHT AND PERMISSION NOTICE

Copyright © 1991-2026 Unicode, Inc.

NOTICE TO USER: Carefully read the following legal agreement. BY
DOWNLOADING, INSTALLING, COPYING OR OTHERWISE USING DATA FILES, AND/OR
SOFTWARE, YOU UNEQUIVOCALLY ACCEPT, AND AGREE TO BE BOUND BY, ALL OF THE
TERMS AND CONDITIONS OF THIS AGREEMENT. IF YOU DO NOT AGREE, DO NOT
DOWNLOAD, INSTALL, COPY, DISTRIBUTE OR USE THE DATA FILES OR SOFTWARE.

Permission is hereby granted, free of charge, to any person obtaining a
copy of data files and any associated documentation (the "Data Files") or
software and any associated documentation (the "Software") to deal in the
Data Files or Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, and/or sell
copies of the Data Files or Software, and to permit persons to whom the
Data Files or Software are furnished to do so, provided that either (a)
this copyright and permission notice appear with all copies of the Data
Files or Software, or (b) this copyright and permission notice appear in
associated Documentation.

THE DATA FILES AND SOFTWARE ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY
KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF
THIRD PARTY RIGHTS.

IN NO EVENT SHALL THE COPYRIGHT HOLDER OR HOLDERS INCLUDED IN THIS NOTICE
BE LIABLE FOR ANY CLAIM, OR ANY SPECIAL INDIRECT OR CONSEQUENTIAL DAMAGES,
OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THE DATA
FILES OR SOFTWARE.

Except as contained in this notice, the name of a copyright holder shall
not be used in advertising or otherwise to promote the sale, use or other
dealings in these Data Files or Software without prior written
authorization of the copyright holder.
LICENSE
(cd "$tmp/pack" && npm pack --silent "emojibase-data@$version" > /dev/null)
tgz="$tmp/pack/emojibase-data-$version.tgz"
[ "sha512-$(openssl dgst -sha512 -binary "$tgz" | base64 -w0)" = "$sum" ] || { echo "emoji: emojibase-data $version from npm has not its sum" >&2; exit 1; }
tar -xzf "$tgz" -C "$tmp/pack"
for lang in en fr; do
  node - "$tmp/pack/package" "$lang" "$version" "$newest" "$tmp/unicode-license.txt" > "web/emoji-$lang.js" <<'JS'
const fs = require('fs')
const [dir, lang, version, newest, unicodeFile] = process.argv.slice(2)
const data = JSON.parse(fs.readFileSync(`${dir}/${lang}/data.json`, 'utf8'))
const licence = fs.readFileSync(`${dir}/LICENSE`, 'utf8').trim()
const unicode = fs.readFileSync(unicodeFile, 'utf8').trim()
// emojibase's groups by their numbers, as web.Emojis names them: 2, the components, is none of them
const GROUPS = { 0: 'smileys', 1: 'people', 3: 'nature', 4: 'food', 5: 'travel', 6: 'activities', 7: 'objects', 8: 'symbols', 9: 'flags' }
const age = v => v <= 1 ? 0 : v <= 5 ? 1 : v <= 12.1 ? 2 : v <= 15.1 ? 3 : 4
// The places of the letters of an emoji that take a tone of skin, from 1, as "1" or "1,4": the tone goes after each, the sign of variation
// that followed it gone. Each of the five made so is checked against emojibase's own.
const toned = e => {
  const all = e.skins || []
  if (!all.length) return ''
  const cs = [...e.emoji], at = cs.map((c, i) => /\p{Emoji_Modifier_Base}/u.test(c) && !(c === '🤝' && i) ? i + 1 : 0).filter(i => i)   // the hands that two people join take none
  for (let k = 1; k <= 5; k++) {
    const want = all.find(s => s.tone === k || Array.isArray(s.tone) && s.tone.every(t => t === k))
    const got = cs.map((c, i) => at.includes(i + 1) ? c + String.fromCodePoint(0x1f3fa + k) : c === '\ufe0f' && at.includes(i) ? '' : c).join('')
    if (!want || want.emoji !== got) { console.error(`no tone: ${e.emoji} ${want && want.emoji} ${got}`); return '' }
  }
  return at.join(',')
}
const clean = s => s.replace(/\s+/g, ' ').trim()
const rows = data.filter(e => e.group in GROUPS && e.version <= Number(newest)).sort((a, b) => a.order - b.order)
const lines = []
let group = null
for (const e of rows) {
  const g = GROUPS[e.group]
  if (g !== group) { lines.push(g); group = g }
  const name = clean(e.label)
  const own = new Set(name.toLowerCase().split(' '))
  const words = [...new Set((e.tags || []).map(clean))].filter(t => t !== '' && !own.has(t.toLowerCase()) && t.toLowerCase() !== name.toLowerCase())
  for (const s of [e.emoji, name, ...words]) if (/[\t\n|`\\]|\$\{/.test(s)) throw new Error(`emoji: a sign this file can't hold in ${JSON.stringify(s)}`)
  lines.push([e.emoji, name, words.join('|'), age(e.version), toned(e)].join('\t').trimEnd())
}
const head = [
  `emoji-${lang}.js: the emoji of web.Emojis("${lang}") and web.EmojiButton(..., lang = "${lang}"): ${rows.length} emoji, with their names and`,
  `keywords in ${lang === 'fr' ? 'French' : 'English'}, from emojibase-data ${version} (https://github.com/milesj/emojibase, https://www.npmjs.com/package/emojibase-data,`,
  `MIT), whose names and keywords come from Unicode CLDR (https://cldr.unicode.org, Unicode License v3); both licences below. tools/emoji.sh`,
  `writes this file, without the components and the emoji after Emoji ${newest}. web/plus.js imports it the first`,
  `time a page asks for its emoji (a page that never asks fetches nothing of it); the headless and SDL back-ends read it`,
  `from disk. Data is a line for each: a group's name, or an emoji, its name, its keywords between |, and how old it is`,
  `(0 for Emoji 1.0 and before, 1 to 5.0, 2 to 12.1, 3 to 15.1, 4 after), and the places of its letters that take a`,
  `tone of skin, if any, as 1 or 1,4, between tabs.`,
  '',
  'The names and keywords are those of Unicode CLDR, under this licence:',
  '',
  ...unicode.split('\n'),
  '',
  'The code and the list of emojibase-data are under this one:',
  '',
  ...licence.split('\n')]
process.stdout.write(head.map(l => l === '' ? '//' : `// ${l}`).join('\n') + '\n' + 'export const Data = `' + lines.join('\n') + '`\n')
JS
done
for f in web/emoji-en.js web/emoji-fr.js; do echo "$(wc -c < "$f") $(gzip -9c "$f" | wc -c) $f"; done
