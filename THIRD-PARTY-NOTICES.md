# Third-party notices

This is the one list of every work in Ceres that its authors did not write. The first section is code ported into Ceres, with its
notice in full. The second is data and fonts: each with its version, its licence, and the file that holds the licence's
full text, which stays where it is.

## Ported code

Ceres holds code ported from these projects, under their licenses.

### BlurHash

The decoder of a BlurHash in `src/web/image.ce` (`d83`, `toLinear`, `toSrgb`, `blurCells`) is ported from the
reference implementation of BlurHash, https://github.com/woltapp/blurhash.

```
MIT License

Copyright (c) 2018 Wolt Enterprises

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Data and fonts

### emojibase-data

Version 18.0.0, MIT License, https://github.com/milesj/emojibase. The list of emoji of `web.Emojis`, with their names and
keywords. The full text of the licence is in the head of `web/emoji-en.js` and of `web/emoji-fr.js`, which tools/emoji.sh writes.

```
Copyright (c) 2017-2019 Miles Johnson
```

### Unicode CLDR annotations

The names and keywords of the emoji, in English and in French, come from Unicode CLDR (https://cldr.unicode.org) through
emojibase-data 18.0.0. UNICODE LICENSE V3 (Unicode-3.0). The full text of the licence, which asks that its notice appear
with all copies of the data, is in the head of `web/emoji-en.js` and of `web/emoji-fr.js`.

```
Copyright © 1991-2026 Unicode, Inc.
```

### pdf.js

Version 6.5.438, Apache License 2.0, https://mozilla.github.io/pdf.js. The reader of `web.Pdf`: `web/pdfjs.js` and
`web/pdfjs-worker.js`, which tools/pdfjs.sh takes; the second is changed in one place, so that the pages after a damaged one are read. The full text of the licence is in `web/pdfjs-LICENSE.txt`.

```
Copyright 2024 Mozilla Foundation
```

### Adobe cmaps

From pdfjs-dist 6.5.438, 3-clause BSD License. The codes of the letters of Chinese, Japanese and Korean fonts, that a PDF
may name: `web/pdf-data-japan.js`, `web/pdf-data-gb.js`, `web/pdf-data-cns.js`, `web/pdf-data-korea.js` and
`web/pdf-data-other.js`. The full text of the licence is in the head of each.

```
Copyright 1990-2009 Adobe Systems Incorporated.
```

### Foxit fonts

From PDFium through pdfjs-dist 6.5.438, 3-clause BSD License. The fonts that a PDF may name without holding them:
`web/pdf-data-fonts.js`. The full text of the licence is in its head.

```
Copyright 2014 PDFium Authors. All rights reserved.
```

### Decoders of pictures and colors in PDFs

From pdfjs-dist 6.5.438: `web/pdf-data-wasm.js`, whose head has the full text of each licence. The decoder of JBIG2 is
PDFium's, 3-clause BSD License, that of JPEG 2000 is OpenJPEG's, 2-clause BSD License, that of color profiles is
qcms, MIT License; what Mozilla added around each is under Apache License 2.0, 2-clause BSD License and MIT License.

```
Copyright 2014 The PDFium Authors
Copyright 2026 Mozilla Foundation
Copyright (c) 2024, Mozilla Foundation
Copyright (C) 2009-2024 Mozilla Corporation
Copyright (C) 1998-2007 Marti Maria
```

### Figtree

Version 2.0.3, SIL OFL 1.1. The letters of the page look. The full text of the licence is in
`src/sdl/fonts/Figtree-OFL.txt`; `web/fonts.js` names it in its head.

```
Copyright 2022 The Figtree Project Authors (https://github.com/erikdkennedy/figtree)
```

### IBM Plex Mono

Version 2.5.0, SIL OFL 1.1. The keys and the code of the page look: IBM's own files of its Regular, Medium and
SemiBold, unmodified (`src/sdl/fonts/IBMPlexMono-Regular.ttf`, `IBMPlexMono-Medium.ttf`, `IBMPlexMono-SemiBold.ttf`;
the split WOFF2 of the Regular in `web/fonts.js`, of the Medium and the SemiBold in `web/fonts-code.js`). The full text
of the licence is in `src/sdl/fonts/IBMPlexMono-OFL.txt`; `web/fonts.js` and `web/fonts-code.js` name it in their heads.

```
Copyright © 2017 IBM Corp. with Reserved Font Name "Plex"
```

### Lucide

Version 1.81.0, ISC License, https://lucide.dev; some icons come from Feather, under the MIT License. The icons of
`web.Icons`. The full text of both licences is in `src/sdl/fonts/Lucide-ISC.txt`; `web/icons.js` names it in its head.

```
Copyright (c) 2026 Lucide Icons and Contributors
Copyright (c) 2013-present Cole Bemis
```

### Adwaita Sans

From adwaita-fonts 51.0, SIL OFL 1.1. The body of a window of SDL3. The full text of the licence is in
`src/sdl/fonts/AdwaitaSans-OFL.txt`.

```
Copyright (c) 2016, The Inter Project Authors (https://github.com/rsms/inter)
Copyright (c) 2015-2025, Renzhi Li (aka. Belleve Invis, belleve@typeof.net)
Copyright (c) 2025, Jamie Gravendeel (https://jamie.garden)
Copyright (c) 2025, Florian Müllner
```

### JetBrains Mono

Version 2.304, SIL OFL 1.1. The code and the numbers of a window of SDL3. The full text of the licence is in
`src/sdl/fonts/JetBrainsMono-OFL.txt`.

```
Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)
```

### Noto Sans

Version 2.015, SIL OFL 1.1. The strong face of a window of SDL3. The full text of the licence is in
`src/sdl/fonts/NotoSans-OFL.txt`.

```
Copyright 2022 The Noto Project Authors (https://github.com/notofonts/latin-greek-cyrillic)
```
