# Progress and Spinner

How far a task is: a bar that fills when the task can tell, a stripe that moves when it can't, a ring that turns while
a part of the page loads.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

`web.Progress(v, max = 1)` shows `v` from 0 to `max`: a number, a signal or a function of one; `missing` while the task
can't tell how far it is. `label` names it for a screen reader, `say(x)` gives what it reads, "45 %" by default.
`web.Spinner(label = "Loading", size = 16)` is a ring that turns.

```cesia
done = web.Signal(0.25)
page = one(web.Stack([web.Progress(done, label = "Upload"), web.Progress(missing, label = "Sync"), web.Spinner()]))
web.Set(done, 0.5)
headless.Tree(web.Update(page)) -->
```

A moving stripe and a turning ring ask for their next step on a timer of the page, 30 times a second, and only
while they are in the page: a page at rest wakes for nothing. With the system's setting of less motion, they stand
still.

![A bar Upload at 45 %, a bar Sync whose stripe moves, and a spinner Loading.](images/elements-progress-dark.png)

## What a screen reader hears

A node `progressbar` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax` and `aria-valuetext`; without a value,
none of them, which a screen reader says as busy. A spinner is a `progressbar` named by its label.

## Beside HTML and Flutter

`<progress value max>` is the bar, and `<progress>` without a value the moving one; a spinner is a picture with
`role=progressbar`. Flutter's `LinearProgressIndicator` and `CircularProgressIndicator` are the same.

Its role is WAI-ARIA's `progressbar`, and it behaves as the Progress of [Radix UI](https://www.radix-ui.com/primitives) (MIT): no `aria-valuenow`
while the task can't tell how far it is.
