# Cover

A picture across the top of a page, which people change, move in its band and take off.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

`web.Cover(src)` takes a picture as [`web.Image`](image.md) does, or a signal of one, `height` high (200 by default).
`at`, a signal of `[x, y]` from 0 to 1, says which part of what overflows shows, `[0.5, 0]` its top: with it, the
cover may be moved. `onFiles(files)` gets the picture chosen or dropped, `onChange` replaces the system's dialog by
yours, `onRemove` takes the cover off, `items` adds a menu « … », `alt` describes it. `sending`, a signal of a
[`web.Send`](files.md), veils it with how far the next one is. `readOnly = true` leaves the picture alone.

```cesia
src = web.Signal("/wall.jpg")
going = web.Signal(missing)
to = web.Sends("/api/covers", done = f -> web.Set(src, "file:$(f.N)"))
cover = web.Cover(src, at = web.Signal([0.5, 0.3]), alt = "The wall", onFiles = files -> web.Set(going, web.Send(to, files[1])),
  onRemove = () -> web.Set(src, missing), sending = going)
page = headless.Settle(headless.Move(300, 100, one(cover)))
page = headless.Settle(headless.ClickOn("Remove", page))
web.Get(src) --> missing
```

![A harbour across the top of a page, and at its bottom right three tools: Change, Reposition and Remove.](images/elements-cover-dark.png)

## Moving it

"Reposition" lets the picture move under the mouse or a finger; the band keeps its height, and the place is kept in
`at`, so that it is the same on a phone and on a wide screen.

| Key | What it does |
|---|---|
| Tab | to the tools, which then show |
| the arrows | move the picture by 8 pixels, by 40 with Shift |
| Enter | keeps the place |
| Escape | gives it up |

## What a screen reader hears

An image named by `alt`, and its tools as buttons; each move says the new place.
