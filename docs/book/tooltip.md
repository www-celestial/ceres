# Tooltip

A short text about a widget, as the name and the key of a button that shows only its icon. A tip says nothing that a
person needs to act: what must be read stays in sight.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
```

`web.Tooltip(item, tip)` shows `tip`, a text, a signal or a function of one, under `item` after the mouse rests on it
half a second, or at once when the keyboard brings the focus into it. It stays while the mouse goes over it, and Escape
hides it without moving the focus (WCAG 2.2, 1.4.13: dismissible, hoverable, persistent). It goes over the window's
edge never: under the widget, or over it when there is no room under.

```cesia
save = web.Tooltip(web.Button("Save", () -> missing), "Save the file (Ctrl+S)")
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([save], pad = 10))]), width = 400, height = 200)
page = headless.Pass(0.6, headless.Move(30, 24, page))
headless.Tree(page) -->
```

![The button Save, and under it its tip Save the file (Ctrl+S) on the color of a menu.](images/elements-tooltip-dark.png)

## What a screen reader hears

The tip is the description of its widget (`aria-describedby`): the screen reader says "Save, button, Save the file
(Ctrl+S)". While it shows, it is a node `tooltip` too.

## Beside HTML and Flutter

`title=""` shows the browser's own tip after a pause, never from the keyboard, never on a phone, and a screen reader
reads it or not. Flutter's `Tooltip` is this one, a long press showing it on a phone.
