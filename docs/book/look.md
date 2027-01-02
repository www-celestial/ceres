# The page look

The page look is the way Celestial's messaging app is drawn: Figtree and IBM Plex Mono for the letters, one petrol green
for every action, a bar of modules at the left (near black in the dark theme, a deep petrol in the light one), the list
of conversations on the paper and the conversation on a card with rounded corners. It is a look of Ceres, next to the
plain look and to `web.Dark` and `web.Light` (the desktop tool's look, see [Layout like a desktop tool](desk.md)): an
app chooses it with two words, and nothing changes for an app that doesn't.

![A messaging page in the page look, dark: the bar of modules at the left with the Discussions button lit, the list of four conversations under a search field and the chips All and Unread, All chosen and edged in petrol, the first conversation chosen with a badge 2, and the conversation on a card at its right, a message that names the reader on a warm band, and the box to write with a Send button in petrol.](images/look-dark.png)

![The same page in the light theme: a grey paper, the bar of modules in a deep petrol, a white card, the chosen row and the chosen chip in a pale petrol, the same petrol for the badge and for Send.](images/look-light.png)

The page of these pictures is built in [A messaging page](#a-messaging-page) below, and made again by
`tools/docshots.sh` (`tools/docshots/look/look.ce`).

## Turning it on

A **theme** is the set of colors, sizes and fonts a page is drawn with. The page look has two, `web.PageDark` and
`web.PageLight`; `look = "page"` tells the app that it is a page of this look, so that the choices a person makes on
their machine (dark, light, or the system's) give these two and not the desktop tool's.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/list
use std/text

routes = [web.Route("/", p -> web.Stack([web.Button("Send", () -> missing, style = "primary"),
  web.Button("Light", () -> web.SetLook(p, theme = "light"))], pad = 12))]
app = web.App(routes, theme = web.PageDark, look = "page")
page = headless.Open(app, width = 1280, height = 760)
page.Theme.Name --> "dark"
page.Theme.Fonts.Body --> "Figtree"
page.Theme.Field --> 32
```

`look` is `"desktop"` by default. With `look = "page"` and no `theme`, the app starts in `web.PageDark`.
`web.System(dark = web.PageDark, light = web.PageLight)` follows the system's choice of dark or light. A person's choice,
made by `web.SetLook(p, theme = "light")` or by the theme button of the top bar of a `web.Shell` and kept on their machine, is read as one of
these two: `"dark"` is `web.PageDark`, `"light"` is `web.PageLight`, `"system"` is `web.System(dark = web.PageDark,
light = web.PageLight)`.

```cesia
page = headless.ClickOn("Light", page)
page.Theme.Name --> "light"
page.Theme.Back --> 0xf2f4f5
```

A person who chose "light" in the desktop look, before the app changed to the page look, has `"light"` kept on their
machine: the next start gives them `web.PageLight`, not `web.Light`.

```cesia
kept = headless.Store()
kept.Put("look theme", "light")
headless.Open(app, store = kept).Theme.Chrome --> 0x0e3a3a
```

## Tokens and roles

A **token** is one value of the design under its name: a color `0xRRGGBB` (a color drawn over others is `[color,
alpha]`, alpha from 0 to 255) or a size in pixels. `web.Tokens.Web = {Dark, Light, Shape, Type}` holds the page look's:
`Dark` and `Light` the colors of each theme, `Shape` the radii, `Type` the fonts and their sizes. A **role** is a field
of a theme, the name a color is given by in a widget (`color = "Muted"`, `fill = "Panel"`): a page written with roles
looks right in both themes without a color of its own. A theme takes each of its roles from a token, and the roles are
those of `web.Dark`, with these of its own: `Chrome`, `ChromeRaised`, `ChromeInk`, `ChromeMark`, `ChromeMarkInk`,
`Faint`, `Mention`, `MentionInk`, `SoftInk`, `SoftHover`, `Notice`, `Count` (all in the table below), `IconStroke` (the
stroke of its icons) and `Fonts` (the families of its letters); a phone's width sets more (see [On a phone's
width](#on-a-phones-width)).

```cesia
web.Tokens.Web.Dark.Primary --> 0x14807b
web.Tokens.Web.Shape.RCard --> 12
web.PageLight.Chrome --> 0x0e3a3a
web.PageDark.Link --> 0x5dd0c6
```

`Tokens.Web.Dark` and `Tokens.Web.Light` give a value to every token name of `web.Tokens.Desktop` too (a widget reads
its colors by those names), set to the page's values; the violet of a state and the colors of a graph's series (`S1` to
`S5`) are the desktop's own.

| Role | Token | What it paints | Dark | Light |
|---|---|---|---|---|
| `Back` | `Desk` | the page's ground, and the list on it | `#101316` | `#f2f4f5` |
| `Panel` | `Panel` | a card: the conversation | `#16191d` | `#ffffff` |
| `Paper` | `Recessed` | a well: a band sunk under the ground | `#0e1114` | `#f7f8f8` |
| `Raised` | `Dropdown` | a menu, a dialog, a tip | `#1e2226` | `#ffffff` |
| `Hover` | `GhostHover` | a button or a row under the mouse | `#1c2024` | `#e6ecee` |
| `Pressed` | `GhostPress` | the same, held down | `#24292e` | `#d7e0e3` |
| `Soft` | `SelectInactive` | what is chosen: a row, a chip, a toggle pressed | `#13302e` | `#dcefed` |
| `SoftInk` | `SoftInk` | the text on `Soft`: the label of the chosen chip | `#5dd0c6` | `#0b5c5c` |
| `SoftHover` | `SoftHover` | `Soft` under the mouse: the chosen chip, row or toggle | `#173a37` | `#d2e9e7` |
| `Edge` | `Divider` | a quiet line between parts | `#24292e` | `#e7eaec` |
| `Line` | `InputLine` | the border of a control and of the box to write | `#30363c` | `#cdd3d7` |
| `Ink` | `Fg` | the text | `#e8ebed` | `#14181c` |
| `Strong` | `FgStrong` | a title's text | `#e8ebed` | `#14181c` |
| `Muted` | `FgMuted` | the text of second importance | `#9aa2a9` | `#545b61` |
| `Faint` | `Faint` | the quietest text: a time, « edited » | `#8b939a` | `#646b71` |
| `Accent` | `Primary` | the main button, a badge of a count | `#14807b` | `#0f6e6e` |
| `Link` | (its own) | a link's underline, the current item, a word found | `#5dd0c6` | `#0f6e6e` |
| `Danger` | `Err` | an error, a deletion | `#f2706a` | `#bb2626` |
| `Ok` | `Ok` | a success | `#3fb26b` | `#267241` |
| `Warn` | `Warn` | a warning | `#f2c35b` | `#8a5300` |
| `Count` | `Count` | the fill of a badge that asks to be seen, white on it: a tab's count on a phone | `#d93a3a` | `#c62828` |
| `Notice` | `Notice` | a quiet band that stands out: a pinned message | `#132623` | `#ecf5f4` |
| `Mention` | `Mention` | the band of a message that names the reader | `#2a2413` | `#fff4dc` |
| `MentionInk` | `MentionInk` | the text on it | `#f2c35b` | `#8a5300` |
| `Chrome` | `Chrome` | the bar of modules | `#0a0c0e` | `#0e3a3a` |
| `ChromeRaised` | `ChromeRaised` | the lit button on it, a button under the mouse | `#1c2024` | `#1a5654` |
| `ChromeInk` | `ChromeInk` | the icons on it | `#aab2b9` | `#b9d3d1` |
| `ChromeMark` | `ChromeMark` | the mark of the module shown on it, the button of the space | `#3fc1b8` | `#3fc1b8` |
| `ChromeMarkInk` | `ChromeMarkInk` | the text on that mark | `#0b1f1e` | `#0b1f1e` |
| `Header` | `Header` | the header of a table or a grid | `#0e1114` | `#f7f8f8` |
| `Disabled` | `FgDisabled` | what is disabled | `#8b939a` | `#62676c` |
| `Grid` and `Rule` | `Grid` | the lines of a table, the rules of a graph | `#24292e` | `#e7eaec` |
| `Chosen` | `Select` | what is selected: a row of a grid, the text selected in a text area with the focus | `#14807b` | `#0f6e6e` |
| `ChosenInk` | `SelectInk` | the text on it | `#ffffff` | `#ffffff` |
| `Band` | `Panel` | the band of keys, a toolbar, a status bar | `#16191d` | `#ffffff` |

Two tokens have no role of their own and are read by name: `Input`, the fill of a field (`#16191d` dark, `#ffffff` light),
and `Focus`, the color of the frame of a field that has the focus (`#14807b`, `#0f6e6e`), with `FocusHalo`, the halo
around it (`[0x5dd0c6, 56]`, `[0x0f6e6e, 41]`).

A look of your own may name more tokens, which change how what stands over a page and the rows of a tree are drawn. Without them nothing
changes; none of the two themes here has them.

| Token | What it changes | Without it |
|---|---|---|
| `MenuRow` | the height of a menu's row; its rows then stand 5 inside the frame, with their icons 8 inside the row, and the lines go from edge to edge | as high as a control |
| `MenuIcon` | the color of a menu's icons | that of their label |
| `MenuLit` | the fill of the row active in a menu or a list of hits | `Soft` |
| `MenuEdge` | the frame of a menu, a dialog, a popover | `Line` |
| `MenuGap` | the pixels between a button and its menu or its popover; one with no room at the right then ends where the button does | 2 for a menu, 4 for a popover |
| `FileTiles` | the tiles of the kinds of files, `{pdf, sheet, doc, lock, other}`, each `[icon, background]` | the colours of the palette |
| `Added`, `Removed`, `RemovedInk` | in `web.Editor`, what is behind the words of the marks `"added"` and `"removed"`, and the ink of these | a green, a red, a dark red; darker ones in a dark theme |
| `SwitchOn` | the track of a `web.Switch` that is on | `Primary` |
| `ToastMark` | the button of a `web.Toast` | `ChromeMark` |
| `PeerFont` | the face of a colleague's name in a `web.Editor`, as `"strong"` | `"body"` |
| `TreeRow` | the height of a row of a `web.Tree` | 28 |
| `TreeOn`, `TreeOnInk`, `TreeEdge` | the fill of the row chosen of a `web.Tree`, its words, and a frame around it | `Soft`, `SoftInk`, no frame |
| `TreeDot` | a dot of 6 at the right of the row chosen, while nothing else stands there | no dot |
| `CellEdge` | the frame around the cells chosen of a `web.Worksheet` | `Primary` |
| `Veil`, `VeilAt` | the color that dims the page under a dialog, and how much it covers, in percents | near black, 45 |

```cesia
use std/dict

own = {MenuRow: 32, MenuIcon: 0x7c828c, MenuLit: 0xeaedf4}
look = web.PageLook(dict.Merge(web.Tokens.Web.Light, own), "light", 0x2559c8)
look.MenuRow --> 32
```

Each text, over each surface it is drawn on, reaches the contrast that WCAG 2.2 AA asks of text, 4.5 to 1, and the ring
of the focus 3 to 1; `tests/contrast.test.ce` measures every pair. Only while a press lasts are three texts under it:
on the light `Pressed`, `#d7e0e3`, `Faint` is 4.03 to 1, `Ok` 4.39 and a phone's `Danger` 4.19. The design's colors are
kept but for three, moved to the nearest shade of their hue that reaches it: the dark `Faint` from `#858d95` (4.19 on
`Soft`) to `#8b939a`, the light `Ok` from `#2e8a4f` to `#267241`, the light `Danger` from `#c62828` to `#bb2626`. The
quiet edge of a field, `Line`, is not text and doesn't reach 3 to 1; a field is told apart from the page by its fill.
`InputLineHigh`, `#8b939a` dark and `#62676c` light, is the edge of a box to check or a radio and the rail of a slider,
which are no text either but must be seen.

### Radii, sizes and fonts

| `Tokens.Web.Shape` | Pixels | Used by |
|---|---|---|
| `RControl` | 8 | buttons, fields, rows, the rows of a menu, a tip |
| `RFile` | 10 | a file's card, a button of the bar of modules, a `web.Tile` |
| `RCard` | 12 | the conversation's card |
| `RMenu` | 12 | a menu, a dialog, the box to write |
| `RPill` | 999 | a pill, a chip: half its height |
| `RKey` | 4 | a key cap |

`Tokens.Web.Type` holds `Font` (`"Figtree"`), `Code` (`"IBM Plex Mono"`) and the sizes `Body` 14, `Small` 12.5, `Title`
17, `Figure` 20, `Line` 21, in pixels, and `Weights` `[400, 600, 700]`. A page theme's `IconStroke` is the width of the
lines its icons are drawn with, on Lucide's grid of 24 (the icons' own square): 1.5 on a desk and 1.75 on a phone's
width, as the boards draw them, where a theme without it draws Lucide's own 2.

A page theme is a pixel larger than the desktop tool's and its fields are four pixels higher, at each density:

| Density | Text (`Size`) | Field | Row |
|---|---|---|---|
| `"dense"` | 13.5 | 28 | 24 |
| `"compact"` (the default) | 14 | 32 | 30 |
| `"comfortable"` | 15 | 38 | 44 |

On a window narrower than 760 pixels, a phone's, a field and a row are 44 pixels high, a target for a finger, at every
density. The page follows the window across 760 either way, with no size left from before.

```cesia
headless.Open(app, width = 390, height = 760).Theme.Field --> 44
comfortable = web.App(routes, theme = web.PageDark, look = "page", density = "comfortable")
headless.Open(comfortable, width = 1280, height = 760).Theme.Size --> 15
headless.Open(comfortable, width = 1280, height = 760).Theme.Field --> 38
```

## A stronger contrast

Two more themes, `web.PageDarkMore` and `web.PageLightMore`, put every text at 7:1 on what it is drawn on (WCAG 1.4.6,
level AAA; the text of a widget turned off at 4.5:1) and the edges of fields and boxes at 3:1. A page of this look takes
them by itself when the system asks for a stronger contrast (`prefers-contrast: more`), or when a person chooses it:
`web.SetLook(p, contrast = "more")`, `"normal"` for never, `"system"` (the default) to follow the system again. A
desktop tool's look keeps `web.Dark` and `web.Light`. The grounds and the main text stay; these roles change:

| Role | Token | Dark | Dark, more | Light | Light, more |
|---|---|---|---|---|---|
| `Muted` | `FgMuted` | `#9aa2a9` | `#bdc5cd` | `#545b61` | `#40464c` |
| `Faint` | `Faint` | `#8b939a` | `#bdc5cc` | `#646b71` | `#40464c` |
| `Disabled` | `FgDisabled` | `#8b939a` | `#969ea5` | `#62676c` | `#5e6267` |
| `Line` | `InputLine` | `#30363c` | `#787f86` | `#cdd3d7` | `#787d81` |
| `Accent`, `Chosen` | `Primary`, `Select` | `#14807b` | `#08635f` | `#0f6e6e` | `#0c6161` |
| `Link` | (its own) | `#5dd0c6` | `#64d7cc` | `#0f6e6e` | `#0a4e4e` |
| `SoftInk` | `SoftInk` | `#5dd0c6` | `#64d7cc` | `#0b5c5c` | `#0a5252` |
| `Danger` | `Err` | `#f2706a` | `#fdb1ab` | `#bb2626` | `#8c0f13` |
| `Ok` | `Ok` | `#3fb26b` | `#6bda91` | `#267241` | `#025126` |
| `Warn` | `Warn` | `#f2c35b` | `#f2c35b` | `#8a5300` | `#643b03` |
| `Count` | `Count` | `#d93a3a` | `#b40219` | `#c62828` | `#b20615` |
| `ChromeInk` | `ChromeInk` | `#aab2b9` | `#aab2b9` | `#b9d3d1` | `#d7f1ef` |

The six faces (`Face1` to `Face6`, the round of a person without a picture) are darker in both, for their initials in
white.

```cesia
web.PageDarkMore.Faint --> 0xbdc5cc
web.PageLightMore.Accent --> 0x0c6161
more = headless.Prefs({Contrast: "more"}, headless.Open(app, width = 1280, height = 760))
more.Theme.Muted == web.PageDarkMore.Muted --> true
```

![The page look at 7:1 in its dark theme: the quiet texts lighter, the edges of the field and the boxes clearer.](images/look-more-dark.png)

When the system forces its own colors (Windows' contrast themes, `forced-colors: active`), the page paints itself in
them: a browser gives its eight system colors, and each role takes the one the system means for it. The page's own
`fill` and `color` given by role follow; a color given as a number stays.

| System color | The roles it paints |
|---|---|
| `Canvas` | the grounds: `Back`, `Panel`, `Paper`, `Header`, `Hover`, `Pressed`, `Soft`, `Notice`, `Mention`, `Chrome` |
| `CanvasText` | the texts and their lines: `Ink`, `Strong`, `Muted`, `Faint`, `Danger`, `Ok`, `Warn`, `Line`, `Edge`, `ChromeInk` |
| `LinkText` | `Link`, `SoftInk` |
| `Highlight` | `Accent`, `Chosen`, `Count`, `ChromeMark`, and the ring of the focus |
| `HighlightText` | the text on them: `ChosenInk`, `OnAccent`, `ChromeMarkInk` |
| `ButtonFace` | `Raised` (a menu, a dialog) and the faces |
| `ButtonText` | `FaceInk`, the initials on a face |
| `GrayText` | `Disabled` |

```cesia
colors = {Canvas: 0x000000, CanvasText: 0xffffff, LinkText: 0xffff00, Highlight: 0x1aebff, HighlightText: 0x000000,
  ButtonFace: 0x000000, ButtonText: 0xffffff, GrayText: 0x3ff23f}
forced = headless.Prefs({Colors: colors}, headless.Open(app, width = 1280, height = 760))
forced.Theme.Back --> 0x000000
forced.Theme.Link --> 0xffff00
headless.Prefs({Colors: missing}, forced).Theme.Back == web.PageDark.Back --> true
```

![The same page in the system's forced colors, here white with black texts: the main button in Highlight, the ring of the focus around it.](images/look-forced.png)

## Less motion and a larger text

The page look moves little: a message fades in, a panel slides, a menu, a dialog or a popover comes up by 4 pixels in 140 ms (it takes the keys at once), a reaction pops. With less motion, the person's
(`web.SetLook(p, motion = "less")`) or the system's (`prefers-reduced-motion`, followed as it changes), nothing moves
and the spinners stand; `motion = "full"` moves even when the system asks for less.

Its sizes are tokens, so they grow together with the text: `web.SetLook(p, textSize = 200)`, or the browser's own
size of text, makes every text, row, field and gap twice as large; a phone's 44 pixels stay the least.

| Size | 100 | 200 |
|---|---|---|
| `Size` (the text) | 14 | 28 |
| `Title` | 17 | 34 |
| `Row` | 30 | 60 |
| `Field` | 32 | 64 |
| `Gap` | 8 | 16 |

```cesia
large = headless.Prefs({Text: 200}, headless.Open(app, width = 1280, height = 760))
large.Theme.Field --> 64
still = headless.Prefs({Motion: "reduce"}, headless.Open(app, width = 1280, height = 760, motion = true))
still.Still --> true
```

![The page look with the browser's text twice as large: the title, the texts, the buttons, the field and the band of keys.](images/look-text-200.png)

## What each widget does in it

Only a page theme, one that has the role `Chrome`, draws as this section says. In any other theme every widget is drawn
as before, but for a few fixes that every theme takes (the CHANGELOG lists them).

- **Buttons.** Radius 8. `"primary"` is filled with `Accent` and its label is strong; a secondary one has no fill and a
  frame in `Line`; a ghost or icon button has no frame. A key cap (the `key` of a button) is code text at 11 pixels in a
  frame of radius 4, with no fill, and is not drawn on a phone's width, which has no keyboard: the key still presses the
  button where there is one. For the same reason the band of keys at the foot of the window doesn't show there.
- **Fields** (`web.Input`, `web.Select`, `web.DateInput`, `web.TextArea`, a button of style `"field"`). Filled with
  the token `Input`, framed in `Line` (in the token `InputLineHover` under the mouse); `web.Input`, `web.Select`,
  `web.DateInput` and `web.TextArea`, with the focus, are framed in the token `Focus` (the petrol) after a halo of 3 pixels
  around it, and an invalid one in `Danger`. A button of style `"field"` has the ring of the focus of every button, a frame
  of 1 pixel in `Focus` and a halo of 1 pixel.
- **Links.** A `web.Link` is strong ink, underlined in `Link` only under the mouse. A run of a text (`{Text, Font, Strike, Color}`) is no link: a word that looks
  like one is a run with `Color: "Link"`, which keeps that color. Every link is a stop of Tab; in the focus the keyboard brought it, it is ringed at
  its box, at the radius of a control.
- **Pills and chips.** A `web.Pill` of tone `"Accent"` is a solid badge, white and strong on `Accent`, as the count of
  unread messages of a row; one of tone `"Warn"` is drawn in `Mention` and `MentionInk`. `web.Chips` are separate pills
  on one line that never wraps, 28 pixels high (36 on a phone), each framed in `Line`, its label 13 pixels in `Ink`
  (medium, at the text's size, on a phone); the chosen one is filled with `Soft` and framed in `Accent` (in `Link` on a
  phone), its label bold in `SoftInk`. A chip under the mouse is filled with `Hover`, the chosen one with `SoftHover`. A
  line that its width cuts fades over its last 32 pixels (40 on a phone) and slides sideways under the wheel and under a
  finger dragged across it, as far as its ends; at an end, the wheel scrolls the page. In a browser a finger slides it
  where the browser doesn't scroll the page itself (a `web.Fill`); on a page the browser scrolls, the browser takes the
  finger.
- **Rows that go to a route.** `web.Row(…, to = "/c/purchasing")` and `web.Stack(…, to = …)` go to a route on a click
  anywhere in them that no child takes. Under the mouse the row is filled with `Hover` at its radius, held down with
  `Pressed`; a row with a fill (the chosen one, on `Soft`) keeps it, shaded with its ink over it (its `Ink` at alpha 20 under the mouse, 40 held down). Its title is a `web.Link` to the same
  route: that link is the row's one stop of Tab, and for a screen reader and in a browser it stands over the whole row.
- **Menus, dialogs and tips.** `web.Menu`, `web.ContextMenu`, `web.Dialog` and the panel of `web.EmojiButton` are cards of
  radius 12 filled with `Raised` and framed in `Line`, over a shadow; the rows of a menu keep the radius 8 of a control, the
  active one in `Soft` with its text in ink. A `web.Tooltip` is rounded 8 and has no shadow: the page look keeps its
  shadows for menus, dialogs and the strip of tools of a `web.Chat`. `web.Menu(label, items, icon = "ellipsis", bare = true)`
  shows only its icon, in an icon button's square, with no chevron; `label` is what a screen reader says.
- **The search box and the palette.** The list of a `web.SearchBox` is a card of the same kind. The hits that have the
  same `Label` follow each other under one heading (12 pixels, strong, `Muted`) instead of repeating it at their right;
  the active hit is in `Soft`, and the words found are strong, in `Link`. `web.SearchBox(…, inline = true)` lays the
  hits in the page under the field, as a palette does in its dialog, and `web.Dialog(…, top = true)` stands near the top
  of the window, its top at 96 pixels in a page theme (the board's; 12 % of the window's height, 48 pixels at least, in
  another theme), and keeps it as the hits come, so that the field doesn't move.
- **Toggles and tiles.** A `web.Button` or `web.IconButton` with `pressed` (mute, pin) is a toggle: while pressed it is
  drawn on `Soft`, its label and icon in `Link`, in every theme. `web.Tile(icon, label, onClick)` is a button of 56
  pixels high with a 20 pixel icon over an 11 pixel label; in a page theme it is framed in `Line` with a radius of 10,
  and on a desk it is 52 pixels high, its icon 16 and its label 11.5, as the boards' tiles.
- **The box to write.** A `web.TextArea` whose nearest box above that has a `border` (a stack or a row) draws no fill and no frame of its own; that
  box is framed in the token `Focus` with a halo of 3 pixels, around it and never over its inside, while the area has the focus.
- **The bar of modules.** On a box filled with `"Chrome"`, a ghost or icon button is drawn in `ChromeInk`, raised in
  `ChromeRaised` and white under the mouse. The module one is in is an icon button inside a stack filled with
  `"ChromeRaised"`, radius 10.
- **The ways of a phone.** `web.TabBar(items)` is the bar of ways at the foot of a phone's window, each `web.Item` a
  link with its icon over its label. On a phone's width it is 69 pixels high (a hairline of `Edge` over items 68 high),
  on the page's ground; the item of the route shown has its icon in a pill of `Soft`, in `Link`, and its label bold in
  `SoftInk`, the others in `Muted`; a count is a badge of `Count`, white, at the pill's top right. Wider, and in every
  other theme, the bar is 56 pixels high on `Panel`, the current item in `Link` and a count in a small badge of
  `Accent`.

## On a phone's width

A window narrower than 760 pixels is a phone's. There a page theme takes the phone's look of its boards, and takes it
again each time the window crosses 760, either way:

- its fields and rows are 44 pixels high (see the densities above), its icons are drawn at a stroke of 1.75
  (`IconStroke`), no key cap and no band of keys show (its field `Keys` is false: a phone has no keyboard; the band
  still asks, while a view left with changes not saved waits), and its field `Phone` is true, which the widgets read to
  take a phone's shapes (chips 36 high, the bar of ways 69, icon buttons 44 by 44); a live part of a page reads it as
  `web.LookOf(page).Phone`;
- its roles take the phone's colors: each role of the table below comes from a token of its own, a **Phone token** (a
  token read only under 760 pixels), which the theme carries as a field of the same name.

| Role | Phone token | Dark | Light |
|---|---|---|---|
| `Back` | `PhoneBack` | `#101316` | `#ffffff` |
| `Well` (the fill of a field) | `PhoneField` | `#1c2126` | `#f2f5f6` |
| `Edge` | `PhoneLine` | `#24292e` | `#e7eaec` |
| `Line` | `PhoneBorder` | `#30363c` | `#cdd3d7` |
| `Ink` and `Strong` | `PhoneInk` | `#e8ebed` | `#14181c` |
| `Muted` | `PhoneMuted` | `#9aa2a9` | `#545b61` |
| `Faint` | `PhoneFaint` | `#858d95` | `#646b71` |
| `Accent` | `PhoneBrand` | `#14807b` | `#0f6e6e` |
| `OnAccent` (the text on it) | `PhoneOnBrand` | `#ffffff` | `#ffffff` |
| `Link` | `PhoneLink` | `#5dd0c6` | `#0f6e6e` |
| `Soft` | `PhoneTint` | `#13302e` | `#dcefed` |
| `SoftInk` | `PhoneTintInk` | `#5dd0c6` | `#0b5c5c` |
| `SoftHover` | `PhoneTintHover` | `#173a37` | `#d2e9e7` |
| `Notice` | `PhoneBand` | `#132623` | `#ecf5f4` |
| `Mention` | `PhoneMention` | `#2a2413` | `#fff4dc` |
| `MentionBar` (its bar at the left) | `PhoneMentionBar` | `#c9971f` | `#d99a00` |
| `MentionInk` | `PhoneMentionInk` | `#f2c35b` | `#8a5300` |
| `Guest` and `GuestInk` (the tag of a guest) | `PhoneGuest`, `PhoneGuestInk` | `#33291a`, `#f2c35b` | `#fff1d6`, `#8a5300` |
| `Danger` | `PhoneDanger` | `#f2706a` | `#c62828` |
| `Hover` and `Pressed` | `PhoneHover` | `#1c2024` | `#e6ecee` |

`PhoneBack`, the page's ground on a phone, is white in the light look, where the desk's `Back` is a grey paper, and the
same as `Back` in the dark one. The tokens a widget reads by their names follow too: `Fg` and `FgStrong` from
`PhoneInk`, `Primary` from `PhoneBrand`, `GhostPress` from `PhonePress` (a button held down: `#24292e` dark, `#d7e0e3`
light), `PrimaryHover` and `PrimaryPress` from `PhoneBrandHover` and `PhoneBrandPress` (the accent under the mouse and
held down), and the others as their roles. A role that has no Phone token (`Count`, `Chrome`, `Panel`…), or whose Phone
token a theme lacks, keeps its desk value.

So an app that changes a role of `web.PageLight` or `web.PageDark` changes its Phone token too, or a phone shows the
token's value: `Back` set alone gives white under 760 pixels.

```cesia
own = web.PageLight
own.Back = 0xe9eef0
headless.Open(web.App(routes, theme = own, look = "page"), width = 390, height = 760).Theme.Back --> 0xffffff
own.PhoneBack = 0xe9eef0
headless.Open(web.App(routes, theme = own, look = "page"), width = 390, height = 760).Theme.Back --> 0xe9eef0
```

## A messaging page

This page is the one of the pictures. The conversations first, and a row of the list: its name and the start of its last
message, its time, and a badge of the unread ones, on `Soft` when it is the one open.

```cesia
conversations = [
  {Id: "purchasing", Name: "Purchasing", Last: "Bo: The quote is ready", Time: "10:42", Unread: 2},
  {Id: "sales", Name: "Sales team", Last: "Ana Martin: Thank you all", Time: "9:15", Unread: 0},
  {Id: "bo", Name: "Bo Durand", Last: "See you on Monday", Time: "Tue", Unread: 0},
  {Id: "workshop", Name: "Workshop", Last: "Léa: The saw is back", Time: "Mon", Unread: 0}]

defn row(c, current)
  web.Row([
    web.Grow(web.Stack([web.Link(c.Name, "/c/$(c.Id)", lines = 1), web.Text(c.Last, color = "Muted", lines = 1)], gap = 2)),
    web.Stack([web.Text(c.Time, size = "small", color = "Muted"), if c.Unread > 0 web.Pill("$(c.Unread)", tone = "Accent", dot = false) else missing end],
      gap = 4, align = "end")],
    gap = 8, pad = 8, radius = 8, fill = if c.Id == current "Soft" else missing end, to = "/c/$(c.Id)")
end
```

The list, with its search field, its chips and a button for a new discussion. `phoneFill = true` keeps its 300 pixels on
a desk and makes it fill the window on a phone, inside the 12 pixels of margin of the page and the 12 of the list; its
search field, given `width = 100000`, fills the list as well.

```cesia
search = web.Signal("")
show = web.Signal("all")

defn conversationList(current)
  web.Stack([
    web.Row([web.Grow(web.Title("Discussions", level = 2)), web.IconButton("square-pen", "New discussion", () -> missing)]),
    web.Input(search, label = "Search", placeholder = "Search", icon = "search", width = 100000),
    web.Chips(show, [web.Chip("all", "All"), web.Chip("unread", "Unread", count = 1)], label = "Show"),
    web.Stack([row(c, current) for c in conversations], gap = 2)],
    gap = 8, pad = 12, width = 300, phoneFill = true)
end
```

The conversation: a message that names the reader is on `Mention` with its text in `MentionInk`, and the box to write is
a stack with a `border`, which makes the text area inside it frameless and puts the focus on the stack.

```cesia
draft = web.Signal("")
settings = web.Signal(false)
muted = web.Signal(false)
pinned = web.Signal(true)

defn message(who, time, body, mention = false)
  web.Stack([
    web.Row([web.Text(who, font = "strong"), web.Text(time, size = "small", color = "Faint")], gap = 8),
    web.Text(body, color = if mention "MentionInk" else missing end)],
    gap = 2, pad = if mention 8 else 0 end, radius = 8, fill = if mention "Mention" else missing end)
end

defn card(c)
  web.Stack([
    web.Row([web.Grow(web.Title(c.Name, level = 2, lines = 1)),
      web.Menu("Actions", [web.MenuItem("Mute", () -> web.Set(muted, not web.Get(muted)), icon = "bell-off", checked = muted),
        web.MenuItem("Pin", () -> web.Set(pinned, not web.Get(pinned)), icon = "pin", checked = pinned),
        web.Divider(), web.MenuItem("Notifications…", () -> web.Set(settings, true), icon = "settings")], icon = "ellipsis", bare = true)]),
    web.Stack([message("Bo Durand", "10:40", "The quote for the new saw is ready."),
      message("Bo Durand", "10:42", "@Ana Martin can you approve it before noon?", mention = true),
      message("Ana Martin", "10:44", "Sending it to the bank now.")], gap = 12),
    web.Spacer(),
    web.Stack([web.TextArea(draft, label = "Message", placeholder = "Write a message", rows = 2, grows = 6),
      web.Row([web.IconButton("at-sign", "Mention", () -> missing), web.IconButton("smile", "Emoji", () -> missing), web.Spacer(),
        web.Button("Send", () -> web.Set(draft, ""), style = "primary", icon = "send")])],
      border = "Line", radius = 12, pad = 8, gap = 4)],
    gap = 12, pad = 16)
end
```

The bar of modules and the page. On a phone `web.Wide` leaves the bar and the card out: the list is the window.

```cesia
defn rail()
  web.Stack([
    web.Stack([web.IconButton("message-square", "Discussions", () -> missing)], fill = "ChromeRaised", radius = 10),
    web.IconButton("star", "Starred messages", () -> missing),
    web.Spacer(),
    web.IconButton("settings", "Settings", () -> web.Set(settings, true))],
    fill = "Chrome", width = 56, pad = 8, gap = 8, align = "center")
end

defn screen(id)
  c = [x for x in conversations if x.Id == id][1]
  web.Fill(web.Row([web.Wide(rail(), phone = web.Stack([])), conversationList(id),
    web.Wide(web.Grow(web.Stack([card(c)], fill = "Panel", radius = 12)), phone = web.Stack([]))], gap = 0, align = "start"))
end

defn notifications()
  web.Dialog(settings, "Notifications",
    web.Stack([web.Switch(muted, "Mute this discussion", note = "No sound, no badge"), web.Switch(pinned, "Pin it to the top of the list")], gap = 12),
    actions = [web.Button("Cancel", () -> web.Set(settings, false)), web.Button("Save", () -> web.Set(settings, false), style = "primary")])
end

pageRoutes = list.Concat([web.Route("/", _ -> web.Stack([screen("purchasing"), notifications()]))],
  [web.Route("/c/$(c.Id)", _ -> web.Stack([screen(c.Id), notifications()])) for c in conversations])
messaging = web.App(pageRoutes, theme = web.System(dark = web.PageDark, light = web.PageLight), look = "page")
```

Opened at a desk's width, it shows the list and the conversation; a click on a row goes to its route, which the
heading of the card says; every text it draws reaches 4.5 to 1, in the dark theme and in the light one.

```cesia
desk = headless.Open(messaging, width = 1280, height = 760)
text.Contains("heading \"Purchasing\"", headless.Tree(desk)) --> true
desk = headless.ClickOn("Sales team", desk)
text.Contains("heading \"Sales team\"", headless.Tree(desk)) --> true
list.All([r.Ratio >= 4.5 for r in headless.Contrasts(desk)]) --> true
night = headless.Scheme(true, desk)
list.All([r.Ratio >= 4.5 for r in headless.Contrasts(night)]) --> true
```

On a phone's width the bar and the card are out, the list fills the window inside those margins, the field and the
button are 44 pixels high, and the band of keys is gone.

```cesia
phone = headless.Open(messaging, width = 390, height = 760)
text.Contains("textbox \"Search\" = \"\" at 24,76 342x44", headless.Tree(phone)) --> true
text.Contains("button \"Discussions\"", headless.Tree(phone)) --> false
text.Contains("first field", headless.Draw(phone)) --> false
```

![The list on a phone, in the light theme, on a white ground: the title Discussions with the button for a new one, the search field, the chips All and Unread 1 on one line, All chosen and edged in petrol, four rows of 60 pixels, the second chosen in pale petrol, and no band of keys at the foot, as a phone has no keyboard.](images/look-phone-light.png)

The menu of the card's button of three dots opens under it, a card of radius 12 over a shadow: Mute with the crossed
bell, Pin with its check mark, a line, Notifications….

![The menu of the conversation open in the dark theme: Mute with a crossed bell and Pin with a check mark, a line, then Notifications… with a cog, in a card framed in a fine line at the top right of the conversation.](images/look-menu-dark.png)

Notifications… opens a dialog over the page, dimmed.

![The dialog Notifications in the light theme, over the page dimmed: two switches, Mute this discussion with its note No sound, no badge, off, and Pin it to the top of the list, on in petrol, then Cancel and Save in petrol.](images/look-dialog-light.png)

### A palette and the ways of a phone

The key Ctrl K opens a palette: a dialog near the top of the window with a search box inline; on a phone the key cap isn't
drawn on its button, which is 44 pixels high there, and the ways between the pages are a bar at the foot.

```cesia
names = ["Purchasing", "Sales team", "Bo Durand", "Workshop"]
open = web.Signal(false)
found(q) = {Rows: [{Title: n, Snippet: "", Label: "Discussion"} for n in names if text.Contains(text.Lower(q), text.Lower(n))], Total: 1}
palette = web.Dialog(open, "Go to…", web.SearchBox(found, label = "Go to", placeholder = "A discussion", inline = true, width = 360), top = true)
home = web.Fill(web.Stack([web.Grow(web.Stack([web.Button("Go to…", () -> web.Set(open, true), key = "C-k", icon = "search"), palette], pad = 12)),
  web.TabBar([web.Item("Discussions", icon = "message-square", to = "/"), web.Item("Starred", icon = "star", to = "/starred", count = 2)], label = "Main")], gap = 0))
shell = web.App([web.Route("/", _ -> home)], theme = web.PageDark, look = "page")
desk = headless.Open(shell, width = 1280, height = 760)
phone = headless.Open(shell, width = 390, height = 760)
text.Contains("button \"Go to…\" at 12,12 132x32", headless.Tree(desk)) --> true
text.Contains("button \"Go to…\" at 12,12 84x44", headless.Tree(phone)) --> true
desk = headless.Press("k", desk, ctrl = true)
text.Contains("dialog \"Go to…\" at 400,96 480x141", headless.Tree(desk)) --> true
text.Contains("link \"Starred\" = \"2\" href /starred", headless.Tree(phone)) --> true
text.Contains("navigation \"Main\" at 0,704 1280x56", headless.Tree(desk)) --> true
text.Contains("navigation \"Main\" at 0,691 390x69", headless.Tree(phone)) --> true
```

The button is 132 pixels wide on the desk with its key cap and 84 on the phone without; the palette's dialog stands at
96 pixels from the top, the board's, and the bar of ways is a navigation with its two links, 56 pixels high on the desk
and 69 on the phone.

## The fonts

The page look is drawn in **Figtree** (the body, its strong face SemiBold, a title in Bold, a medium and a heavy face,
and an italic) and **IBM Plex Mono** (code, and the figures of an amount). A **face** here is one font in one weight and
style; a page theme has seven, each a font of the draw list, the list of what a page draws that the back-ends read (the
icons are faces of that list too, one for each stroke):
`"body"` (Figtree 400), `"medium"` (Figtree 500), `"strong"` (Figtree 600), `"title"` (Figtree 700), `"heavy"` (Figtree
800), `"italic"` (Figtree italic 400) and `"code"` (IBM Plex Mono 400). A page theme names the two families in its field `Fonts`, `{Body: "Figtree",
Code: "IBM Plex Mono"}`.

**In a browser** the fonts are one file, `web/fonts.js`, which `cesia build --target wasm` copies beside the page as it
copies the icons: the fonts as WOFF2 (a compressed format of web fonts), written in base64 (letters and figures for
bytes) so that a page needs no file of fonts to fetch. It holds four files for the seven faces: Figtree's **variable
font**, one file that holds every weight from 300 to 900 (the browser draws each weight the page asks for from it, as
Google Fonts serves Figtree), its italic, and IBM Plex Mono's one face, split in two files by range of characters:

| Face | Source | Cut |
|---|---|---|
| Figtree 400, 500, 600, 700 and 800, one variable font | Figtree v2.0.3 | cut to latin and latin-ext (a **subset**: only the letters of these scripts), 22,316 bytes of WOFF2, where its five faces of one weight each weighed 62,852 |
| Figtree italic 400 | Figtree v2.0.3 | the same cut, 13,020 bytes of WOFF2 |
| IBM Plex Mono 400, twice | IBM Plex Mono 2.5.0 | IBM's own split files, Latin1 and Latin2, as IBM made them, 30,804 bytes of WOFF2; they cover latin and latin-ext |

A browser that isn't Chromium takes Figtree's upright faces from **`web/fonts-whole.js`** (five files of one weight, 68 kB of WOFF2) in place of the
variable font: a letter of a variable font is made of pieces that overlap, and Firefox on Linux leaves a light cut where they do. There each
letter is in one piece. Chromium never fetches that file.

The budget is **`web/fonts.js` at 112,000 bytes at most**: it is 90,915, which is 66,140 bytes of WOFF2 written in
88,188 characters of base64 (four strings, each padded on its own: 29,756 + 17,360 + 23,392 + 17,680), and a test
(`tests/look.test.ce`) fails when the file passes the budget. On a slow mobile connection (50 KB/s, 400 ms for a round
trip) the fonts arrive in about 2.2 seconds after the page's script; nothing waits for them.

A page of the page look draws its **first frame in the system's fonts**, never later because of the fonts, and the page is
laid out once more when they have loaded: that **relayout** is the event `{Kind: "fonts"}` of `web.Handle`. The text
typed, the caret and the selection stay where they were, and the next letter goes at the caret. A page offline, or one
without `web/fonts.js`, stays in the system's fonts, draws, and neither asks again nor fails. A text is measured at the
size it is drawn at, times the **device pixel ratio** (how many pixels of the screen make one pixel of the page: 2 on a
Mac, most laptops and many phones, 3 on some), so that the parts of a line meet whatever the screen.

**On SDL**, a window of the page look uses the whole, unmodified TTF files in `src/sdl/fonts` (TrueType files, the format SDL reads; Figtree Regular, Medium, SemiBold,
Bold, ExtraBold and Italic, one face each, IBM Plex Mono Regular), unless `sdl.Run` is given fonts of its own.

**Fetching and cutting them again** is `tools/fonts.sh`:

```bash
tools/fonts.sh
```

It needs `curl`, `unzip` and `python3` with fontTools, brotli and skia-pathops (`pip install fonttools brotli skia-pathops`; `PYTHON=` names another
interpreter, as the one of a virtual environment). It checks each download against its sha256 (a fingerprint of the file, which a changed file cannot keep), writes the TTFs and the
licenses into `src/sdl/fonts`, and writes `web/fonts.js` and `web/fonts-whole.js`.

**Licenses.** Both fonts are under the SIL Open Font License 1.1; its text lies beside each TTF (`Figtree-OFL.txt`,
`IBMPlexMono-OFL.txt`) and is named at the head of `web/fonts.js`. Figtree declares no Reserved Font Name, so it may be
cut. A Reserved Font Name is a name the licence keeps for the original: a font changed may not keep it, so cutting IBM Plex
Mono (which has the Reserved Font Name « Plex ») would force a new name. It is **never modified**, and only IBM's own files are used.
