# Cells

Cells are small things to choose among, laid out in rows: the icons of a page, its colors, its covers, emoji. One picks
by the eye, not by a name in a list.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 400)
```

`web.Cells(groups, onPick)` draws groups of items. An item is `{Key, Label, Face}`: `Face` is what is drawn, a widget or
a text as an emoji, `Label` is what a screen reader says of it, and `onPick(key)` runs with the `Key` of the one picked.

```cesia
weather = web.Signal("sun")
skies = [{Title: "Weather", Items: [{Key: "sun", Label: "Sun", Face: "☀️"}, {Key: "rain", Label: "Rain", Face: "🌧️"}, {Key: "snow", Label: "Snow", Face: "❄️"}]}]
page = one(web.Cells(skies, k -> web.Set(weather, k), label = "Weather", columns = 3, chosen = weather))
page = headless.Press("enter", headless.Press("right", headless.Press("tab", page)))
web.Get(weather) --> "rain"
```

Tab brought the focus to the sun, the one chosen; Right went to the rain, Enter picked it. `chosen`, a signal of a key,
draws a ring around its cell.

![Two groups of cells: under Color, six squares of color, the third ringed; under Emoji, a row of eight emoji.](images/elements-cells-light.png)

## Its measures

`columns` is how many cells a row holds (8), `cell` their width and height (`[36, 36]`), `gap` what is between two
columns and between two rows. A width of 0 shares the room among the columns, for covers as wide as their card. A group
may have its own `Columns` and `Cell`, and a `Title`, on a line `titleHeight` high (26 by default).

```cesia
covers = [{Key: "sky", Label: "Sky", Face: web.Stack([], height = 52, fill = 0x14213d)}, {Key: "sand", Label: "Sand", Face: web.Stack([], height = 52, fill = 0xf2e8d5)}]
page = one(web.Stack([web.Cells([{Items: covers}], k -> missing, label = "Cover", columns = 2, cell = [0, 52], gap = [8, 8])], width = 300))
text.Contains("option \"Sky\"", headless.Tree(page)) --> true
```

With texts for faces, `height` is the most it shows: the wheel and the arrows go to the rest, and the cells out of sight
cost nothing. That is how thousands of emoji fit in a small card. `groups` may be a function, read again as its signals
change, for a field that filters them; `none` is the line shown when nothing is left. For drawings by the hundred, give
`Draw` in place of `Face`, a function that gives a `web.Vector`: it runs for the cells in sight alone, so that
[icons in two tones](icons.md) are read theme by theme as one scrolls to them.

## Keys

| Key | What it does |
|---|---|
| Tab | goes to the cell chosen, or the first; again, leaves the cells |
| Left, Right | the cell before, the next one |
| Up, Down | the cell over, the cell under |
| Home, End | the first, the last |
| Page Up, Page Down | by what it shows |
| Enter, Space | picks the cell |

## What a screen reader hears

A `listbox` named by `label`, each cell an `option` named by its `Label`, the one chosen `aria-selected`.

## In a card

Cells are most often in a [popover](popover.md), under the button that shows what is chosen now; for emoji with their
search and their names, take [`web.EmojiButton`](emoji.md).
