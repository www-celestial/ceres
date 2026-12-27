# Figure and Lightbox

A picture in a page that people write: they set its width with the mouse, its place, its caption, what a screen reader
says of it and the part of it that shows, and see it in full. [`web.Image`](image.md) draws a picture; `web.Figure`
puts the tools on it.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

`web.Figure(src, alt)` takes a picture as `web.Image` does. Each thing that a person may change is a signal that the
app keeps; a plain value shows, and has no tool:

- `width`: the part of the column that it takes, from 10 to 100; `align`: `"left"`, `"center"`, `"right"` or
  `"full"`;
- `alt`: its description, `""` while nobody wrote one: its tool then has the color of a warning;
- `caption`: the text under it; `onEnter` runs when Enter is pressed in it;
- `crop`: the part shown, `{X, Y, W, H}` in fractions of the picture, or `missing`; the file stays whole. `aspects`, a
  list of `[label, width over height]`, adds proportions to choose from;
- `places`: other names for the places of `align`, `{full: "Whole column"}`.

`onReplace` adds a tool that changes the picture, `download` is what its download saves (the picture by default),
`items` the lines of a menu « … ». `svg = true` shows an SVG of the app's own, never one that people sent ([Image](image.md)). `readOnly = true` leaves the download and the view in full, `tools = false` nothing.

```cesia
width = web.Signal(50)
page = one(web.Figure("/wall.jpg", "The wall", width = width, caption = web.Signal("The wall, in the morning.")))
page = headless.Settle(headless.Press("tab", page))
page = headless.Settle(headless.Press("right", page, shift = true))
web.Get(width) --> 55
```

![A picture of a harbour in the middle of its column, a mark at each side, its tools at its top right and its caption under it.](images/elements-figure-dark.png)

## Pictures in full

Enter, a double click, or a click on a picture already chosen shows it over the whole window. `images` is the list of
the page's pictures, or a function of it, so that the arrows go from one to the next. A page without figures opens the
same view with `web.Lightbox(images, at)`: `at` is a signal, the place of the picture shown, 0 for none.

```cesia
at = web.Signal(0)
page = one(web.Stack([web.Button("See them", () -> web.Set(at, 1)), web.Lightbox([{Src: "/wall.jpg", Alt: "The wall"}, {Src: "/door.jpg", Alt: "The door"}], at)]))
page = headless.Settle(headless.ClickOn("See them", page))
page = headless.Settle(headless.Press("right", page))
web.Get(at) --> 2
```

## Keys

| Where | Key | What it does |
|---|---|---|
| on the picture | Enter, Space | shows it in full |
| | Shift+Left, Shift+Right | narrower, wider, by 5 parts of a hundred |
| | Tab | to its tools, then to its caption |
| cutting it | the arrows | move the part kept |
| | Shift and an arrow | sizes it |
| | Tab | to its four corners, one after the other |
| on a corner | the arrows | move that corner |
| | Enter, Escape | keeps the cut, gives it up |
| in full | Left, Right, Page Up, Page Down | the picture before, the one after |
| | +, -, 0 | nearer, further, all of it |
| | Escape | closes |

Under a finger, a tap chooses the picture and shows its tools; in full, a finger dragged across changes the picture and
a double tap comes nearer. While a picture is cut, a finger drags the part kept or one of its corners at once; a corner
takes a press 24 pixels wide, 44 under a finger. The picture is not loaded again when its cut changes.

## What a screen reader hears

An image named by its description, or "Image without a description"; its width is a `slider` from 10 to 100, which
says each change. Each corner of a cut is a control with its name, "Top left corner".
The view in full is a `dialog` that holds the focus and gives it back.
