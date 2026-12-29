# Popover

A popover is a button that opens a card of widgets under it, over the page: who is on a page now, the filters of a
table, a small form. The page under it stays as it is, not dimmed.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

`web.Popover(label, body)` is the button, drawn as a menu's, with the same `icon`, `style`, `bare` and `face`; `body` is
a widget, or a function that gives one, read again as its signals change. `width` is the card's (300 pixels), `pad` the
room around `body` (12).

```cesia
unpaid = web.Signal(false)
page = one(web.Popover("Filters", web.Stack([web.Checkbox(unpaid, "Unpaid only"), web.Button("Clear", () -> web.Set(unpaid, false))]), icon = "list-filter"))
page = headless.Press("enter", headless.Press("tab", page))
text.Contains("dialog \"Filters\"", headless.Tree(page)) --> true
page = headless.Press("space", page)
web.Get(unpaid) --> true
page = headless.Settle(headless.Press("escape", page))
text.Contains("button \"Filters\" focused", headless.Tree(page)) --> true
```

Enter opened the card, the focus in its first widget; Space checked it; Escape closed the card and gave the focus back
to the button.

![The button Filters with its icon, and under it a card with the box Unpaid only checked and the button Clear.](images/elements-popover-dark.png)

`open`, a signal of true or false, is whether the card shows: `web.Set(open, false)` closes it from a button of `body`.

```cesia
open = web.Signal(false)
page = one(web.Popover("On this page", web.Stack([web.Text("Ana"), web.Button("Close the list", () -> web.Set(open, false))]), open = open))
page = headless.Settle(headless.ClickOn("Close the list", headless.Settle(headless.ClickOn("On this page", page))))
web.Get(open) --> false
```

## Where the card stands

`align` says where the card stands across: `"start"`, at the button's left, `"end"`, its right end under the button's,
or `"row"`, its right end under that of the `web.Row` the button is in, as the last of several buttons over a picture.
`gap` is the room between the button and the card. `first = "field"` gives the focus to the first field of `body` as it
opens, rather than to its first widget: a search under a row of tabs is ready to be typed in.

```cesia
q = web.Signal("")
body = web.Stack([web.Button("Icons", () -> missing), web.Input(q, label = "Search an icon")])
page = one(web.Row([web.Spacer(), web.Popover("Icon", body, align = "end", gap = 6, first = "field")]))
page = headless.Type("sun", headless.Settle(headless.ClickOn("Icon", page)))
web.Get(q) --> "sun"
```

## A card under a field, while one writes

`web.Below(item, body, shown)` puts a card under a field without a button: `body` shows while `shown()` is true and the focus is in the field, or in the
card. The letters go on in the field, and what is under it stays where it is, whatever the height of the card.

```cesia
name = web.Signal("")
help = () -> web.Text("Hello $(web.Get(name))")
page = one(web.Stack([web.Below(web.Input(name, label = "Name"), help, () -> web.Get(name) != "", label = "Help", width = 240), web.Button("Save", () -> missing)]))
page = headless.Settle(headless.Type("Ana", headless.Settle(headless.ClickOn("Name", page))))
text.Contains("dialog \"Help\"", headless.Tree(page)) --> true
```

Tab goes from the field into the card, then on to what follows the field. A press elsewhere takes the card away; the focus back in the field brings it back.

## Which one to take

| What opens | Widget |
|---|---|
| a list of actions | [`web.Menu`](menu.md): the arrows, and a letter goes to an item |
| widgets, texts, a small form | `web.Popover` |
| a question to answer before going on | [`web.Dialog`](dialog.md): it dims the page |
| what the page says of a text as it is written | `web.Below` |
| a word on what a button does | [`web.Tooltip`](tooltip.md) |

## Keys

| Key | What it does |
|---|---|
| Enter, Space on the button | opens the card, the focus in its first widget; closes it when it is open |
| Tab, Shift+Tab | go round the widgets of the card |
| the others | go to the widget in focus |
| Escape | closes the card, the focus back on the button |

A press out of the card closes it, and does nothing else.

## What a screen reader hears

The button is a `button` with `aria-haspopup="dialog"` and `aria-expanded`; the card a `dialog` named by the button's
label.

## Sources

It behaves as the Popover of [Radix UI](https://www.radix-ui.com/primitives) (MIT), and its card takes the keys of the
ARIA Authoring Practices' [dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
