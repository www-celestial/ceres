# Dialog

A dialog asks something over the page and keeps the page from the mouse and the keys until it is answered: rename a
file, confirm that an invoice goes. A question that changes nothing yet is better asked inline.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
```

`web.Dialog(open, title, body, actions = [])` shows while the signal `open` is true: its title, `body` (a widget) and
`actions` (buttons, at its foot, at the right). The page under it is dimmed. The focus goes to the first widget of
`body`, else of `actions`, and comes back where it was when it closes, or to the nearest widget around it when that one is
gone; for a button of a row of a `web.Tree`, to that row, where it is now. With `close` (true by default), a button at its
top right, Escape and a press outside close it; `alert = true`, for a question that must be answered (Delete this
invoice?), keeps it open until an action closes it, and a screen reader says it at once. `width` is its width, 480
pixels by default; a body taller than the window scrolls inside it. `radius` rounds its corners, instead of the look's.

```cesia
open = web.Signal(false)
name = web.Signal("a.txt")
dialog = web.Dialog(open, "Rename the file", web.Input(name, label = "New name", width = 200),
  actions = [web.Button("Cancel", () -> web.Set(open, false)), web.Button("Rename", () -> web.Set(open, false))])
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([web.Button("Rename…", () -> web.Set(open, true)), dialog]))]), width = 700, height = 400)
page = headless.ClickOn("Rename…", page)
page = headless.Type("b.txt", page)
web.Get(name) --> "a.txtb.txt"
page = headless.Press("escape", page)
web.Get(open) --> false
```

The field took the focus as the dialog opened, its caret at the end of its text; Escape closed it.

![The dialog Rename the file over the dimmed page: its title, a close button at its top right, the field New name holding invoice-1017.pdf in focus, and the buttons Cancel and Rename at its foot.](images/elements-dialog-dark.png)

## Where it stands

A dialog stands a little above the middle of the window. `top = true` puts it near the top, where it stays as its body
grows, as a palette whose hits come under its field; `top = 72` puts it at so many pixels. `bare = true` draws the body
alone, from edge to edge. The color that dims the page under it is the look's: `Veil` and `VeilAt`, in
[a look of your own](look.md).

```cesia
web.Dialog(web.Signal(true), "Go to", web.Text("…"), top = 72, bare = true).Top --> 72
```

## Keys

| Key | What it does |
|---|---|
| Tab, Shift+Tab | the next, the last widget of the dialog, around: never the page under it |
| Escape | closes it, unless `alert` |
| Enter | the field's or the button's own |

## What a screen reader hears

A node `dialog` (`alertdialog` with `alert`) with `aria-modal`, named by its title; the page under it is out of the
tree while it is open, as `inert` makes it in HTML.

## Sources

Its keys and its roles are those of the ARIA Authoring Practices' [Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
pattern, and it behaves as the Dialog of [Radix UI](https://www.radix-ui.com/primitives) (MIT): the focus goes to the first widget of its content as it opens
and back to what opened it as it closes; Escape and a press outside close it.
