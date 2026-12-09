# Selectable

Texts that a person chooses with the mouse and copies, as on any page of the web: the number of an invoice, an address,
the lines of a log. A page drawn on a canvas has no text that the browser chooses: `web.Selectable` gives its texts
back that use.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
```

`web.Selectable(item)` makes the texts that `item` draws choosable: a press and a drag chooses from one letter to
another across all of them, in the order they are read (top to bottom, then left to right), whatever widget drew them,
a title, a paragraph, the cells of a table. A double click chooses a word, three clicks a line; Shift and a press
stretch the choice, and so do Shift and Left or Right (a letter), Home or End (to the ends of the line) once it holds
the focus. Ctrl+C copies it, a tab between two texts of the same line and a new line between lines; Ctrl+A
chooses all of it; Escape, or a press out of it, lets it go. A widget in it, a button or a field, keeps its own mouse.

```cesia
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([web.Selectable(web.Stack([web.Title("Invoice 42"), web.Text("Paid in full")]))], pad = 10))]),
  width = 400, height = 200)
page = headless.Press("c", headless.Press("a", headless.Click(20, 20, page), ctrl = true), ctrl = true)
page.Plus.Copied --> "Invoice 42\nPaid in full"
```

In a browser, the copy goes to the system's clipboard; on the headless back-end, a test reads it in `Plus.Copied`.

![Invoice 1017, Atelier Brun, due on 13 December and Total 1,240.00 €, a part of them chosen by a drag, lit in the accent's color.](images/elements-selectable-dark.png)

## Beside HTML and Flutter

Every text of HTML is chosen by the browser, its handles on a phone included. Flutter draws its texts as Ceres does and
gives them back the same way: `SelectionArea` around them.

It does what Flutter's `SelectionArea` (BSD-3-Clause) does: a drag, a double click for a word, a triple
click for a line, Shift with a press or with the arrows to stretch the choice, Ctrl+A and Ctrl+C.
