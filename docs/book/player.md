# Video and Audio

A video or a sound in a page, under one bar and the same keys everywhere. The browser reads the file; Ceres draws the
bar, in the colors of the theme.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

`web.Video(src)` is as wide as the room it has, or `width`, at the proportions of its file. `poster` is the picture
shown until it plays, `label` what it shows, for a screen reader. `web.Audio(src, title)` is one line: its title, its
shape as bars, its speed and, with `items`, a menu « … ». The browser finds the shape of a sound of 4 MB and ten
minutes at most; `peaks`, a list of loudnesses from 0 to 1, gives that of a longer one. `play = "Listen"` names its button.

```cesia
page = one(web.Stack([web.Video("/visit.webm", poster = "/visit.jpg", label = "The visit", width = 480),
  web.Audio("/call.ogg", "The call with the mason", peaks = [0.2, 1, 0.6, 0.3])], gap = 12))
web.Clock(190) --> "3:10"
```

![A video whose bar has a button that plays it, the time and the whole screen, and under it a sound on one line, its shape as bars, its speed and its menu.](images/elements-player-dark.png)

`caption` is the text under a video: a text, or a signal, which is then written there unless `readOnly = true`. While it is
empty nothing shows; `write`, a signal, shows its field with the caret at each change, as from an item of a menu.

```cesia
words = web.Signal("The kitchen, in October")
page = one(web.Video("/visit.webm", label = "The visit", caption = words, onEnter = () -> missing))
text.Contains("The kitchen, in October", headless.Tree(page)) --> true
```

Playing one pauses the others of the page. A file that the browser can't play becomes a [card](files.md) that says so
and downloads it: `name`, `size` and `download` are that card's.

## Keys

| Key | What it does |
|---|---|
| Space, K | plays, pauses |
| Left, Right | 5 seconds back, forth |
| J, L | 10 seconds back, forth |
| Home, End | to the start, to the end |
| Up, Down | louder, quieter |
| M | cuts the sound |
| <, > | slower, faster, from 0.5 to 2 |
| F | the whole screen, for a video |

## What a screen reader hears

A group named "Video" or "Sound" and its label, a button that plays or pauses, and a `slider` whose value is the time.

## What it costs

The code that plays (`web/media.js`, 8 kB) loads when the first player shows, and the browser reads a file as one comes
near it. A page without a player loads none of it.
