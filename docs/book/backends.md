# Back-ends

Ceres lays a page out and draws it itself, into a *draw list*: rectangles, frames, texts, lines, filled triangles, and
groups that move and clip them. Every back-end paints that list, and nothing else: so a page has the same pixels in a
window, in a test and in a browser, compiled to WebAssembly. Beside it, the *semantics tree* says what each
widget is for a screen reader: its role, its name, its value, its place, the focus.

A back-end keeps the page's state and calls these functions of `web`:

- `web.Start(app, width, height, measure, origin = ..., path = ..., native = missing)` mounts the app, its texts
  measured by `measure`, `{Width: (text, size, font) -> pixels, Line: size -> pixels}`; `native`, the width of its
  scroll bars in pixels (0 where they float over the page), says that the back-end scrolls the page by itself (below,
  *Scrolling by the back-end*);
- `web.Handle(event, page)` for each event: `{Kind: "mouse", Action, X, Y, Amount}`, `{Kind: "key", Key, Ctrl, Alt,
  Shift}`, `{Kind: "text", Text}`, `{Kind: "resize", Width, Height}`; `Amount` is the turn of the wheel in notches of
  48 pixels, up above 0, and a fraction of one for the fine moves of a touchpad or a finger;
- `web.Update(page)` once each turn of its loop: it takes in what the live screen pushed and runs the live parts whose
  signals changed;
- `web.Frame(page)`, the draw list, only when `web.Changed(page)`; then `web.Painted(page)`;
- `web.Ahead(page)` once a frame is shown and nothing else waits, while `web.Pending(page)`: the work that the page
  put off until then, so that the frame came at once (a table as tall as its rows makes the rows around the window,
  the window near the end of those it made); a frame follows when it changed something.
- `web.Awaited(page)` says that a live screen of the page waits for its first rows: a back-end may hold the frame that comes just before them, a tenth of a second at most and never
  after something that the person did, so that one frame shows all.

`web.Start(…, guard = true)` keeps an error to [the part that raised it](errors.md), as a browser and a window do. Such a
back-end draws with `web.Shown(page)`, `{Ui, Bytes, Patch}`, or `web.Shown(page, items = paint)`, `{Ui, Items}`, `paint(items)`
its own function that paints a frame (`true` for the items alone): the frame and the patch below, an error of the drawing
or of `paint` kept to its part.

`web.Semantics(page)` gives the tree, `web.Keys(page)` the keys of the band. A back-end that keeps what it painted
and what it mirrored takes only what changed, as the browser's does: `web.Encoded(page)` gives the bytes of the frame,
which paint what `web.Encode(web.Frame(page))` paints, made again only for the boxes laid out since the last frame, and
`web.Patch(page)` the nodes of the tree that came, moved or changed since the last patch; each gives the page back, as
`{Ui, Bytes}` and `{Ui, Text}`, to give to the next one.

A back-end whose fields are the system's own, as a browser's, asks for `web.Answered(page)`, `{Ui, Patch}`, after a key or
a press: what they changed in the tree, before the frame that draws it, so that the focus, the caret and the selection
are in the field for the letter, the paste or the copy that comes next.

### Scrolling by the back-end

A browser scrolls a page of HTML on its *compositor*, the thread that puts the layers of a page together on the GPU:
the wheel, a finger, the browser's keys and its scroll bar move what is painted already, without waiting for the
page's own thread, which may be busy. A back-end that can do the same says so with `native`, and Ceres keeps
the place of what scrolls:

- the page, when it is taller than the window, or else the page of a `web.Shell`, is a *scroller* in the bytes of
  `web.Encoded`: a head `[12, id, x, y, w, h, height, askY, ask, numbers, text bytes, background, thumb]`, then its
  items, where they are in it (from its top, not moved by its scroll). `id` is 0 for the page, else the box of the
  scroll; `height` is all of it; `ask` grows by one each time Ceres moves it (a key, the view shown again), to `askY`;
- after the page's items, `[13, id, x, y, w, h, up, down]` for each place in a scroller that takes the wheel itself, a
  table or a panel that holds more than it shows, `up` and `down` 1 when it can go that way, `x` and `y` in the
  scroller's items; and, `id` -1, `x` and `y` in the window, each such place in no scroller, and each place over the
  scrollers that takes it, which the kit of widgets says by its `Takers(page)`, `[{X, Y, W, H}]` (a dialog, a menu);
- the back-end tells where a scroller stands by `{Kind: "scrolled", Id, Y}`: Ceres's place of it follows, so that a
  press finds what is under it, and a table as tall as its rows makes the rows near the window; nothing is drawn again
  for it, and nothing of the semantics tree moves: a scroller is a node of its own, `{Id: "s" + id, Role:
  "scroller", W, H}`, `H` all its height, whose nodes are where they are in it, and a mirror puts them in the
  scroller, which the back-end scrolls with them;
- no scroll bar of Ceres's on a scroller: the back-end shows its own, and the scroller's items are laid out beside it,
  as a browser lays out a page of HTML: the page when it is taller than the window, the page of a shell always, its
  bar keeping its place.

Headless and SDL don't set `native`: they scroll the page themselves, as before, and their bytes hold no 12 or 13.

## Headless, for tests

`src/headless` runs a page without a window. Its text is 7 pixels a character and 21 a line at the size 14, so every
place is known in advance. `headless.Draw(page)` gives the draw list as text, a line for each item, the groups out of
sight left out; `headless.Tree(page)` the semantics tree; `test.Snapshot` keeps either beside the test.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

n = web.Signal(0)
page = p -> web.Row([web.Button("Add", () -> web.Set(n, web.Get(n) + 1)), () -> web.Text("Count: $(web.Get(n))")])
s = headless.ClickOn("Add", headless.ClickOn("Add", headless.Open(web.App([web.Route("/", page)]), width = 400, height = 120)))
headless.Draw(s) -->
```

`headless.Click(x, y, page)`, `headless.ClickOn(name, page)`, `headless.Press(key, page)`, `headless.Type(text, page)`,
`headless.Wheel(x, y, notches, page)` and `headless.Drag(x, y, x2, y2, page)` send the events a person would;
`headless.Settle(page, until = ...)` lets the live screen bring what the app pushed. Headless reads Ceres's own files
(`page.Disk`) from disk and keeps what a page keeps in `headless.Store()`, in memory: see
[What a page reads and keeps on the device](device.md).

What a page says to a screen reader (`web.Announce`) goes to the back-end's `page.Notify(words, urgent)`. Headless
keeps it in the signal `page.Said`, and `headless.Said(page)` reads it: `[{Words, Urgent}]`, in order, `[]` for a page
that keeps none. An app's own test page made with `web.Start` gets the same by setting both fields, as `headless.Open`
does. A page without `Notify` (a window of SDL3) drops what is said.

A link of a text that goes outside the app (an https or mailto `Href` of a run) goes to the back-end's `page.Open(href)`:
the browser opens it in its tab, a window of SDL3 in the system's browser, and headless keeps it for
`headless.Opened(page)`. Ctrl (Cmd) and a click, or the middle button, on a link of a `web.TextArea`'s runs goes to
`page.OpenTab(href)` instead, a route or an address: the browser opens it in a new tab, as it opens a link of a
`web.Text` pressed that way. A back-end without `OpenTab` (a window of SDL3, headless) follows the link as a click
does.

## SDL3, a window on the desktop

`src/sdl` paints the draw list with SDL3's renderer and SDL3_ttf, found at run time, as Cemacs draws: on Linux, Windows
and macOS. `sdl.Run(app, origin = ...)` opens a window and runs the app until it is closed; it needs
`--allow ffi=SDL3,ffi=SDL3_ttf` and `read=` for the fonts, Adwaita Sans and its italic, Noto Sans Medium and JetBrains
Mono in `src/sdl/fonts`, all under the SIL Open Font License. A still page sleeps in SDL until an event comes: no frame is
drawn while nothing changes. It wakes every 50 ms when it has a live screen, to take in what the app pushed, and every
250 ms without one; `rest = () -> 20` gives these milliseconds itself, asked at each turn, for a program whose own fibers
hear a socket and change its signals. Closing the window ends `sdl.Run`, and so do TERM and INT, as in Cemacs: under `cesia run --watch`,
a change of the code closes the window and opens it again. `driver = "dummy"` runs it without a screen, and
`hidden = true` in a window of the screen's own driver, drawn by its GPU, that the screen doesn't show.

```cesia norun
use deps/www-celestial/ceres/src/sdl
use deps/www-celestial/ceres/src/web

sdl.Run(web.App([web.Route("/", p -> web.Title("Hello"))]), width = 400, height = 200)
```

`sdl.Shot(app, path, ...)` draws a page into a PNG under SDL's dummy driver, without a screen: `cesia do shots` makes
the pictures of `shots/` so. `cesia do demo` opens the invoices page of `examples/invoices`, live from its app served
in the same program, where an accountant pays an invoice elsewhere every 4 seconds. The SDL3 back-end reads Ceres's own
files from disk (`page.Disk`) and keeps nothing on the device (no `page.Store`): see
[What a page reads and keeps on the device](device.md).

![The invoices page in a window of SDL3: the form, the unpaid invoices live, the graph of the unpaid sum by month, and the table of 100,000 invoices.](images/invoices.png)

## The browser: src/browser and web/ceres.js

In a browser, `page.Disk` is missing (`ceres.js` fetches Ceres's files itself) and `page.Store` is the browser's local
storage: see [What a page reads and keeps on the device](device.md).

There `page.Notify` is `ceres.js`'s `Notify`: it calls `document.ariaNotify(words, {priority})`, `"high"` when urgent,
or, in a browser without it, fills one of two live regions placed beside the page's layer, unseen and no part of the
hidden DOM: a polite `status` and an `alert`.

In the browser, the page's code, Ceres's and the app's, runs in WebAssembly, compiled by `cesia build --target wasm`:
[Ceres in a web page](web.md) is the tutorial. `browser.Run(app, origin = ..., path = ...)` is the loop of a window,
its window the page's first `<canvas>`: it paints the page's first frame as soon as the page is laid out, before what
its live screen brings, then waits for the page's events on a channel, handles them, and paints at the browser's next
frame when the page changed. Its live screen opens at the page's own origin unless `origin` names
another, and its first route is the one in the address (its path under the canvas's `data-base`, or after its `#`),
else the canvas's `data-path`, or `/`.

What WebAssembly can't reach, the canvas, WebGL2, the events and the DOM, goes through `web/ceres.js`: 500 lines
written by hand, no dependency, 9.3 KB in brotli, which `cesia build` copies beside the page's module. It never decides
anything about the page. The page calls it by `js.Call("../../web/ceres.js", name, args)` of `std/js`:

- `Start(events, form)` sets the canvas up and sends each event on `events` (the wheel by its pixels; a finger that
  drags scrolls, a tap clicks; a new size of the window is painted in the frame that shows it, the canvas taking its
  size in device pixels as that paint comes, so that no frame shows it cleared), a channel of `std/fiber`, as the JSON of
  what `web.Handle` takes, `{Kind: "mouse", Action, X, Y, Button, Amount}`, `{Kind: "key", Key, Ctrl, Alt, Shift}`,
  `{Kind: "text", Text}`, `{Kind: "resize", Width, Height}`, `{Kind: "scrolled", Id, Y}` or `{Kind: "prefs", Contrast,
  Colors, Text}`, or, with `form` `"lists"`, as the list of its fields, `["mouse", Action, X, Y, Button, Amount]`,
  `["key", Key, Ctrl, Alt, Shift]`, `["text", Text]`, `["resize", Width, Height]`, `["scrolled", Id, Y]`, `["prefs",
  Contrast, Colors, Text]`, which the page reads without JSON (`src/browser` does); it gives `[width, height, origin,
  path, check, dark, bar, still, prefs]`, `bar` the width of the browser's scroll bars, beside which a scroller's items
  are laid out (0 where they float over the page), `still` the system's less motion, `prefs` `[Contrast, Colors, Text]`;
- `prefs` tells what the system asks of what can be seen, at the start and at each change: `Contrast` `"more"` or
  `"no-preference"` (`prefers-contrast`), `Colors` the eight system colors of `forced-colors: active` as 0xRRGGBB, in
  the order `Canvas`, `CanvasText`, `LinkText`, `Highlight`, `HighlightText`, `ButtonFace`, `ButtonText`, `GrayText`
  (null when the colors are not forced), and `Text` the size of the root's text in percent of 16 pixels (100 for
  none), read again as the window changes size and as the tab comes back; `src/browser` gives them to
  `web.Start(..., prefs = {Contrast, Colors, Text, Motion})`, `Colors` by their names, `Motion` `"reduce"` from
  `still`, and `web.Handle` takes the changes. The canvas and the hidden DOM are `forced-color-adjust: none`: the page paints its own forced colors (look.md,
  *A stronger contrast*);
- the scrollers of the bytes (above, *Scrolling by the back-end*) are real `<div>`s that the browser scrolls; the
  canvas leaves a hole where each one shows. A scroller that nothing of the frame is painted over (the painter marks
  the holes that a later item overlaps) goes over the canvas, else under it, so that what the page draws over it (a
  menu, a dialog) stays over it: over the canvas, the browser finds the scroller under the wheel on its compositor by
  itself; under it, Chrome asked the page's thread what was under each turn of the wheel, the canvas being a layer it
  doesn't see through, even without the mouse. Over the canvas, the scroller is transparent and its tiles are canvases
  with alpha (painted opaque): the canvas's hole holds the scroller's background, painted at the end of the frame.
  Nothing over the canvas says it is opaque, under which Chrome's software compositor (no GPU, or one it doesn't use)
  drops the canvas outside it too: the band of keys under the page's scroller went white. Under the canvas, the
  scroller is opaque and shows through the hole. A scroller holds *tiles*, canvases
  as high as it is, that a second painter paints from its items, on an `OffscreenCanvas` whose frames go to the tiles
  as bitmaps, without a copy (made as `web/ceres.js` loads, with the canvas's own, while the page's WebAssembly
  compiles, not in the first frame), each placed by a transform, which the browser doesn't lay out again: the tiles in sight
  in the frame itself; then, a task at a time once the page's frame is done (no frame waits for them), the tile the
  scroller goes towards, and the one behind it only if it has no pixels; the others dropped, their canvases emptied
  (their memory given back) and kept for the tiles to come. A tile is painted again only when what it shows changed,
  which a number of each tile says (its items where they are, their texts, the clips over it): a table that makes its
  rows near the window again paints the tiles where rows came, not those it showed; it makes them from the tile above
  those in sight to the end of the tile under them, so that the tile painted ahead of the wheel holds all its rows and
  is painted once; the tile behind keeps the rows it showed, which a table no longer makes, until it is in sight
  again. A scroller is a
  layer of its own (`will-change: scroll-position`): without it, Chrome on a screen of one device pixel per CSS pixel
  may keep it in the page's layer and wait for the page's frame to show each turn of the wheel. The wheel over a scroller is the browser's, on its compositor, as over HTML, and so is a
  finger's drag (a tap still clicks); no listener of the wheel that could stop it is set over a scroller, but on the
  places that take the wheel themselves (the 13s), where the wheel goes to the page when the place can go that way;
  `scrolled` goes to the page as the browser scrolls, each quarter of the scroller's height, and before each move,
  press and release of the mouse, each key and each turn of the wheel that a place takes: no listener of `scroll` is
  set, with which the browser would keep each frame of a scroll for the page's thread, but an `IntersectionObserver`
  watches a zone of the scroller's height where it last stood. The end of a scroll (`scrollend`) is listened to only
  while something is drawn over the scroller (a menu, a popup that follows its field): its listener makes the
  browser's end of each scroll wait for the page's thread. Only the 13s have a listener of the wheel: elsewhere the browser doesn't even send the wheel to the page
  (Ctrl and the wheel zoom, as over HTML);
- `Measure(text, size, font)` and `Line(size)`, the width of a text in whole pixels and the height of a line, by the
  browser's own fonts, each text measured once for each font and size;
- `Paint(bytes)` paints the bytes of `web.Encoded(page)`, or of `web.Encode(web.Frame(page))`, with WebGL2, in one
  buffer of vertices and one draw call for the whole frame: one shader, whose rounded corners are a distance function
  and whose clips are a box in each vertex, which the shader cuts as a scissor would; texts are drawn once by the
  browser's own text engine into an atlas, a texture that the GPU copies, so no font is downloaded: the texts that a
  frame shows for the first time go into one strip, side by side, which goes up to the atlas once, straight from the
  strip's canvas (no copy of its pixels in script); the atlas keeps one byte a pixel, how much the letters cover it,
  a quarter of the memory of their colors, and the canvas has no depth nor stencil buffer, which a painter that draws
  in order doesn't use. Emoji keep their own colors: a text that holds some is cut where each starts and ends, its
  letters drawn from the atlas in the text's color, its emoji from a second atlas of four bytes a pixel, made at the
  first emoji (a page without any has none), in the same draw call. It reads the numbers where they are and writes the vertices into a buffer it keeps: nothing is
  made for an item. An item out of its clip or of the window is skipped, its text not even read: a page of 500 rows
  costs the rows in sight. A frame whose items outside its scrollers are those of the frame painted last, number for
  number and text for text, leaves the canvas as it is, without a call to WebGL, so the browser composes no new frame
  of it: a table that made other rows near the window, a row hovered or chosen in a scroller, paint only their tiles
  (a frame with an item of the kit, which `web/plus.js` paints itself, is always painted);
- `Patch(json)` keeps the hidden DOM of the semantics tree, an element for each node, kept by its `Id`, transparent,
  over the canvas: screen readers read it, Cmd-F finds its texts, and each field is a real `<input>`, where typing, IME,
  paste and autofill happen, the text going to the page as it comes. It takes what `web.Patch(page)` gives, the nodes
  that came, moved or changed and the lists of kids that changed, and writes only those elements, attributes and
  places: a notch of the wheel over a table moves the rows that stay, adds those that come and drops those that go.
  An element is placed in the element of its node above (a node of a width), as the tree places it. `Mirror(json)`
  takes the whole tree, `web.Semantics(page)` as JSON, the same way;
- `Early(json)` takes what `web.Answered(page)` gives, after a key or a press, as `Patch` does, without waiting for the
  frame: a letter typed before it lands at the caret of now. Letters typed while no field has the browser's focus go
  to the page too, for its field in focus;
- `Wake()` sends `"frame"` on the channel at the browser's next frame, the time to paint;
- `Begin()` says that the page paints a frame at once, not at the browser's next frame: its first, whose time in
  `Stats()` counts from there;
- `Check(json)`, in a page whose address holds `ceres-check`, where `Start` gives `check` true: `src/browser` sends the
  whole tree after each frame, and `tests/web/check.js` checks the hidden DOM against it (below).

![A form compiled to WebAssembly in Chrome, the elements of its hidden DOM outlined in orange for the picture: each label, field, message and button of the canvas has an element at its place, transparent, which a screen reader reads; the fields Client and Amount are a combobox and a real input.](images/backends-hidden-dom.png)

The bytes of the draw list: two u32, the count of f32 numbers and of bytes of text, the numbers, then the texts in
UTF-8. Each item is a code and its numbers: 1 rect and 2 frame (X Y W H Color Alpha Radius), 3 text (X Y Size Color
Alpha Font Start Length Angle), 4 line (n Width Color Alpha, then n points), 5 tris (n Color Alpha, then n points), 6 a
group (X Y W H Clip) whose items follow up to 7, its end, and 9 a text whose bytes follow those of the 9 before it, the
first at 0 (X Y Size Color Alpha Font Length Angle). `web.Encoded` writes its texts as 9s: the bytes of a box hold no
place of their texts, so it copies those of a box that didn't change whole into those of its parent, and the rows of a
table keep the bytes of their items while they stay in sight.

A patch of the semantics tree is the JSON of `[nodes, kids]`. A node is `[Id, Role, Name, Value, X, Y, W, H, Focused,
Extra]`, Extra its other fields, `{Href}` for a link, `{Invalid, Secret}` for a textbox, `{Expanded}` for a combobox,
`{Count}` for a table, `{Index}` for a row, or `null`; X and Y are those of the tree less those of the nearest node
above that has a width, or as they are when W is 0. A list of kids is `[Id, [Ids]]`, in order: a kid that leaves it
leaves the tree, with its own. Each box keeps what was sent of it and when it was laid out: a box not laid out since the
last patch and at the same place from its node above gives the same nodes, and the walk doesn't go into it. A table
sends the rows that came, with their cells, and the places of those that moved; a key typed in a field sends that field.

The live screen is a WebSocket of the page: `std/websocket`, in a program compiled to WebAssembly, is the browser's. It
wakes the loop when it brings something (`web.Start(..., wake = events)`), so a still page runs nothing.

`tools/webshot.sh` tests it all in Chrome without a window: it builds the invoices page, serves it live, plays a person
in `tests/web/page.html`, and prints what the page showed:

```text
done 17 rows, 2 inputs, field Bru, input left "", painted again true, measure 54
```

With `?ceres-check` in its address, `page.html?ceres-check` or `table.html?ceres-check`, a test page checks the hidden
DOM after every frame (`tests/web/check.js`): the tree that the hidden DOM keeps must be `web.Semantics(page)`, and each
element must say what its node says, its tag, role, name, text, attributes, place, size, kids in their order and the
focus; the title then ends with the frames checked and those with a mistake, `checks {"frames":93,"bad":0,"first":[]}`.
`tests/patch.test.ce` does the same without a browser: a mirror written in Cesia applies each patch and must hold the
tree after each of 25 steps, and `tests/encode.test.ce` reads the bytes of `web.Encoded` as a painter does and finds
those of `web.Encode(web.Frame(page))`.

![The invoices page compiled from Cesia to WebAssembly, painted by web/ceres.js with WebGL2 in Chrome.](images/invoices-webgl.png)

### What a page tells its app

When the settings of its live screen ask for it (Centauri's `APP_TELEMETRY_CLIENT`, on by default there), a page in
the browser tells its app what it sees of each visit, and nothing when they don't. `web/telemetry.js` observes what
only the browser can tell, by its `PerformanceObserver` and its events: the Web Vitals (LCP, INP, CLS, FCP, TTFB, as
Google's `web-vitals` counts them), the navigation, the resources, the long tasks, the frames that `web/ceres.js`
painted, the errors (a Cesia error with its place in the `.ce`, which the loader tells as the event `cesia-error`, a
trap of WebAssembly, an exception, a rejected promise, a refusal of the Content-Security-Policy, a file that didn't
load), and the device: browser and major version, system and mobile by the low-entropy client hints only, screen,
window, density, color scheme, reduced motion, language, the clock's offset from UTC, cores, memory, network. It reads
nothing that would tell one browser from another (no canvas, no fonts, no audio). `src/browser/telemetry.ce`, the
fiber `browser.Telemetry` that `browser.Run` starts, adds what Ceres knows: the time to the live screen and its breaks,
each action from its click to its answer with the `traceparent` it sent and the server's trace it got back, and each
view by its route (`web.RouteOf`, `/invoices/:id`, never the path). The page masks its texts (addresses of mail, long
numbers, tokens, the query of an address), sends a batch to its own app every `Every` seconds, and the rest by the
browser's beacon when the tab is hidden or closes.

A page of Ceres draws in a canvas, which the browser never counts for LCP: its first paint, from `web/ceres.js`, is its
measure of the same. The app's banner of consent, if any, tells the page by an event of the window, and a visitor can
object (or his browser's Global Privacy Control does): then nothing is measured nor sent.

```js
dispatchEvent(new CustomEvent('ceres-consent', { detail: true }))   // yes; false: the measure only; 'off': nothing
```

It adds 6.7 KB with Brotli to a page: `telemetry.js`, 3.7 KB, and 3.0 KB of WebAssembly. What Centauri keeps of it,
and what the law lets it keep, is in Centauri's chapter
[Telemetry](https://github.com/www-celestial/centauri/blob/main/docs/book/telemetry.md).
