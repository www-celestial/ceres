# Tooltip

A short text about a widget, as the name and the key of a button that shows only its icon. A tip says nothing that a
person needs to act: what must be read stays in sight.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
```

`web.Tooltip(item, tip)` shows `tip`, a text, a signal or a function of one, under `item` after the mouse rests on it
0.7 s (at once within 0.3 s of another tip), or at once when the keyboard brings the focus into it. It stays while the
mouse goes over it; a press hides it, and so does Escape, without moving the focus (WCAG 2.2, 1.4.13: dismissible, hoverable, persistent). It goes over the window's
edge never: under the widget, or over it when there is no room under.

```cesia
save = web.Tooltip(web.Button("Save", () -> missing), "Save the file (Ctrl+S)")
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([save], pad = 10))]), width = 400, height = 200)
page = headless.Pass(0.8, headless.Move(30, 24, page))
headless.Tree(page) -->
```

![The button Save, and under it its tip Save the file (Ctrl+S) on the color of a menu.](images/elements-tooltip-dark.png)

## What a screen reader hears

The tip is the description of its widget (`aria-describedby`): the screen reader says "Save, button, Save the file
(Ctrl+S)". While it shows, it is a node `tooltip` too.

## Beside HTML and Flutter

`title=""` shows the browser's own tip after a pause, never from the keyboard, never on a phone, and a screen reader
reads it or not. Flutter's `Tooltip` is this one, a long press showing it on a phone.

Its keys and its roles are those of the ARIA Authoring Practices' [Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) pattern, and its
times those of the Tooltip of [Radix UI](https://www.radix-ui.com/primitives) (MIT): 700 ms of rest, none within 300 ms of another tip; it shows at once with
the focus, and a press hides it.
