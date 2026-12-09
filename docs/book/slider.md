# Slider and Range

A value chosen on a track, where its place among the others matters more than its exact figure: a volume, a zoom, a
price. A figure that must be exact goes in a field.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

## Slider

`web.Slider(v, min = 0, max = 100, step = 1)` is bound to `v`, a signal of a number. A press on the track takes the
thumb there, a drag moves it; the keys move it by a step, a tenth of the way, or to its ends. `label` names it for a
screen reader; `say(x)` gives the text of a value, "40 %", which shows at its right (unless `shown = false`) and which a
screen reader reads; `width` is its width, 240 pixels by default.

```cesia
volume = web.Signal(5)
page = one(web.Slider(volume, min = 0, max = 10, label = "Volume"))
page = headless.Press("right", headless.ClickOn("Volume", page))
page = headless.Press("end", page)
web.Get(volume) --> 10
```

## Range

`web.Range(low, high)` holds two values, each bound to its signal, `low` never past `high`: a filter of prices, the
hours of a day. Its two thumbs share one track; Tab goes from the first to the second, and a press on the track takes
the nearer thumb there.

```cesia
low = web.Signal(20)
high = web.Signal(80)
page = one(web.Range(low, high, min = 0, max = 100, step = 5, label = "Price"))
page = headless.Press("end", headless.ClickOn("Price minimum", page))
web.Get(low) --> 80
```

The first thumb stops at the second: the range is never upside down.

![A slider Volume at 41 %, its value at its right, the focus ring around its thumb; under it the range Price from 20 € to 80 €, the track between its two thumbs in the accent's color.](images/elements-slider-dark.png)

## Keys

| Key | What it does |
|---|---|
| Right, Up | a step more |
| Left, Down | a step less |
| Page Up, Page Down | a tenth of the way more, less (a step at least) |
| Shift with an arrow | as Page Up, Page Down |
| Home, End | to the least, to the most |
| Tab | from the first thumb of a range to the second |

## What a screen reader hears

A node `slider` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and `aria-valuetext` (the text of `say`); a
range is two of them, named by its label and "minimum", "maximum".

```cesia
headless.Tree(one(web.Range(web.Signal(20), web.Signal(80), label = "Price"))) -->
```

## Beside HTML and Flutter

`<input type=range>` has one thumb; two thumbs need two inputs laid over each other, and the keys of each stay its own.
Flutter's Material `Slider` and `RangeSlider` are these two widgets.

Its keys and its roles are those of the ARIA Authoring Practices' [Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/) and
[Slider (Multi-Thumb)](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/) patterns, and it behaves as the Slider of [Radix UI](https://www.radix-ui.com/primitives) (MIT): Shift with an
arrow skips as Page Up and Page Down do.
