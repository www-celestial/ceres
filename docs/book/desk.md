# Layout like a desktop tool

An app with much to show and many actions, as the admin of a platform or an editor, reads best laid out as a desktop
tool does it (the editor of Unreal Engine, Blender, an IDE): panels with tabs docked around a center, splitters between
them that the mouse drags, an outliner at the left, the details of what is chosen at the right, a console at the
bottom, a toolbar on top, a status bar under all. `web.Dock` is that layout, and it fills the window. An app with
little to show keeps a page in one column, a `web.Stack`: the dock is a choice of the app, and a page that makes none
of these widgets holds none of their code.

![The invoices of a small office in a dock, dark: the sections in an outliner at the left, 2000 invoices in a table at the center under its tab, the invoice chosen in the details at the right with its fields, the log at the bottom, the toolbar with its buttons and keys, the status bar.](images/desk-dark.png)

![The same dock in the light theme: grey panels around white tables and fields, the same blue for the choice.](images/desk-light.png)

## The dock and its panels

`web.Dock(center, left, right, bottom, toolbar, status, key, sizes)` takes lists of `web.Panel(title, body, icon,
key)`: each area is a group of tabs, the panel of the chosen tab shown. A body taller than its panel scrolls; a body
that fills it, as a table that `web.Grow` marks, takes its height. A tab dragged onto another area moves its panel
there, or onto the edge of an empty area, which opens it. With `key`, the dock keeps its layout on the machine (the
browser's local storage, the folder of the app's data in a window): the size of each area, its panels, the one shown.

```cesia hide=code
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/list

rows = []
columns = []
details = web.Text("")
log = web.Text("")
save = () -> missing
```

```cesia
dock = web.Dock([web.Panel("Invoices", web.Grow(web.Table(rows, columns, label = "Invoices")))],
  left = [web.Panel("Outliner", web.Tree([web.Item("Invoices", count = 2000, to = "/invoices")], label = "Sections"))],
  right = [web.Panel("Details", details)], bottom = [web.Panel("Log", log)],
  toolbar = web.Toolbar([web.Button("Save", save, icon = "save", key = "C-s")]),
  status = web.StatusBar([web.Text("Ready", color = "Ok"), web.Spacer(), web.Text("2000 invoices", color = "Muted")]), key = "desk")
```

`web.Toolbar` holds buttons drawn flat with their icon, their label and their key; `web.Spacer` pushes what follows to
the right, `web.Divider` is a thin line between two groups. `web.StatusBar` holds short texts: the connection
(`web.Connection`), who is signed in, counts.

## The outliner and the details

`web.Tree(items, chosen, closed, label)` is an outliner of `web.Item(label, icon, kids, on, count, key, to)`: a row
with rows under it opens and closes, a click chooses a row and runs its `on()`. A row made with `to`, a route of the
app, is a link to it: choosing it goes there, the row stays chosen while its page shows (Back and Forward move the
choice with the page), and in a browser Ctrl or the middle button opens it in a new tab. Rows that move, in a tree or
from one to another, are on [its own page](tree.md).

`web.Inspector(sections)` shows the details of a thing, as a desktop tool's properties: `web.Section(title, rows)`
opens and closes, each `web.Property(label, editor, note, error)` a label in its column, its editor filling the rest,
a note in the muted color (a type), and what is wrong with it under it.

`web.Tabs`, `web.Split` and `web.Scroll` are the parts of the dock, to use alone: panels over one another under their
tabs, two parts and the handle between them, a widget that scrolls in a place of a given height.

## When there is nothing yet

A fresh app has little in it: three notes, no event, nothing chosen. `web.Empty(title, about, action, icon)` is what a
place with nothing in it shows: a title that says so, what goes here and where it comes from, and the button that fills
it with its key. The bottom panels of a dock fold to their tabs while the panel they show has only that to show, its
title at the right of their strip, so the center takes the room; they open by themselves when something comes.
Ctrl+J, the arrow at the right of their strip, Enter on their tabs, a click on a tab or a drag of the handle folds them
or opens them by hand, and the layout keeps that choice.

![A dock of a fresh app: three notes in the table, the details say Nothing chosen and what to do, the console at the bottom folded to its tabs Events and Log with No events yet at their right, the band of keys with C-j fold or open the bottom panels.](images/desk-folded.png)

## The keyboard

Everything the mouse does, the keyboard does, and the band at the bottom of the window says the keys of the widget in
focus. Tab and Shift+Tab go from widget to widget in the order of the page, column after column; F6 and Shift+F6 go
from area to area of the dock in the same order (left, center, bottom, right), on the first widget of each that takes
the focus. On the tabs of an area, Left and
Right show the panel before or after, and Alt+Shift with an arrow moves the panel shown to the area on that side, as a
drag of its tab does. In an outliner, Up and Down choose a row, Left and Right close and open, Enter runs it. Ctrl+J
folds or opens the bottom panels.

## Zones

A page without a dock is still made of parts: a sidebar, a list, the page itself, a panel. `web.Zone(item, label, role =
"region")` names one. A screen reader lists it among the page's landmarks, a region, or with `role = "navigation"` a
navigation (a `<section>` or a `<nav>` in the browser's hidden DOM), and F6 and Shift+F6 go from zone to zone in
reading order, wrapping around, after a dock's own areas. The focus lands where it was last in that zone, else on its
current item (the tab of the route shown in a `web.TabBar`), else on its first widget that takes the focus; a zone
with nothing that takes the focus is skipped. A zone takes no room: `item` is laid out and drawn as without it.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

none = () -> missing
page = p -> web.Row([web.Zone(web.Stack([web.Button("Inbox", none), web.Button("Sent", none)]), "Folders", role = "navigation"),
  web.Zone(web.Stack([web.Button("Reply", none)]), "Message")])
s = headless.Press("f6", headless.Press("f6", headless.Open(web.App([web.Route("/", page)]))))
text.Contains("button \"Reply\" focused", headless.Tree(s)) --> true
```

### What one comes for in a zone

`web.ToZone(p, label)` goes to a zone by its name, for a key of the app's own. `web.Main(item)` marks what one comes for
there, the text or the cards: `web.ToZone` goes to it, and not to the first button above it. It comes back where one
was in it; `first = true` goes to its start.

`web.FocusAt(p)` says where the focus is, for a line that tells the keys of where one is: `{Zone, Kind}`, the label of the zone and what holds the focus there, `"editor"`, `"tree"`, `"worksheet"`, `"input"`... A live part that reads it is made
again when one of the two changes, not at each button.

A panel that opens beside the page is a zone too: `web.ToZone(p, label, byKey = true)` after what opens it puts the
focus in it when a key did, and leaves it where it is after a press of the mouse. `web.Zone(panel, label, out = "The
page", onLeave = close)` closes it at Escape, and the focus goes back to the page.

```cesia
cards = web.Main(web.Stack([web.Button("Quote 12", none), web.Button("Quote 13", none)]))
quotes = web.Zone(web.Stack([web.Button("Print", none), cards]), "Quotes")
page = p -> web.Shortcut(web.Shortcut(quotes, "M-q", "Quotes", () -> web.ToZone(p, "Quotes")), "M-1", "First quote", () -> web.ToZone(p, "Quotes", first = true))
s = headless.Settle(headless.Press("q", headless.Open(web.App([web.Route("/", page)])), alt = true))
text.Contains("button \"Quote 12\" focused", headless.Tree(s)) --> true
s = headless.Press("tab", s)
s = headless.Settle(headless.Press("q", s, alt = true))
text.Contains("button \"Quote 13\" focused", headless.Tree(s)) --> true
s = headless.Settle(headless.Press("1", s, alt = true))
text.Contains("button \"Quote 12\" focused", headless.Tree(s)) --> true
```

## Themes

`web.Dark`, the default of a desktop tool, and `web.Light` are its themes; `web.System()` follows the system and
changes with it. A color in a widget is a number or the name of a role of the theme, as `"Muted"` or `"Ok"`, so a page
looks right in both. `web.Tokens.Desktop` holds every value of the design of this look by its name, dark and light,
which the themes are made of and carry as their field `Tokens`: one set of materials for every platform, the pages of a
web app (the chapter [Pages of a web app](pages.md)) as the dock of a window; `web.Tokens.Web` stays empty, there is no
second palette. The themes come at three densities (`web.Densities`: dense, compact, comfortable), which
`web.App(density = ...)` and `web.SetLook` choose.

Each text of these themes over each surface it is drawn on reaches the contrast of WCAG 2.2 AA, 4.5:1, and the focus
3:1. `web.Contrast(a, b)` measures two colors; `headless.Contrasts(page)` measures each text a page draws against what
is painted under it, the band of keys too, which a test reads (tests/contrast.test.ce reads a whole dock this way):

```cesia
app = web.App([web.Route("/", p -> web.Stack([web.Text("Ready", color = "Ok"), web.Text("2000 invoices", color = "Muted")]))], theme = web.Dark)
list.All([c.Ratio >= 4.5 for c in headless.Contrasts(headless.Open(app))]) --> true
```
