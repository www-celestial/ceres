# Toast

A toast is a short word of what just happened, *Invoice 1017 saved*, at the bottom of the page. It goes by itself, and
may have a button that takes back what was just done.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text
```

`web.Toast(p, words)` shows the words for four seconds, in the page of `p`, the argument of the route. A page made with
[`web.Shell`](pages.md) shows them; any other goes in `web.Toasts`, once, around the whole page. `action`, a
`web.Button`, stands after the words: the toast then stays ten seconds, and as long as the focus or the mouse is on the
button.

```cesia
kept = web.Signal(["Quotes", "Clients"])

defn throw(p)
  web.Set(kept, ["Clients"])
  web.Toast(p, "Quotes moved to the trash", action = web.Button("Undo", () -> web.Set(kept, ["Quotes", "Clients"])))
end

app = web.App([web.Route("/", p -> web.Fill(web.Toasts(web.Stack([web.Button("Throw away", () -> throw(p))]))))])
page = headless.Settle(headless.ClickOn("Throw away", headless.Open(app, width = 600, height = 300)))
web.Get(kept) --> ["Clients"]
text.Contains("Quotes moved to the trash", headless.Tree(page)) --> true
page = headless.Settle(headless.ClickOn("Undo", page))
web.Get(kept) --> ["Quotes", "Clients"]
```

![At the foot of the page, on a dark ground (light on a dark page), Quotes moved to the trash, and at its right the button Undo, bold.](images/elements-toast-light.png)

One toast shows at a time: a new one takes the place of the one before, its button too. So what a toast takes back must
have another way to be taken back, as a trash.

## Keys

Tab reaches the button of a toast as the last widget of the page, and Enter or Space presses it; its time stops while it
has the focus. The focus then goes back where it was when the toast came.

## What a screen reader hears

The words are a `status`, read when they come without leaving what one is doing, followed by the label of the button.

## Sources

It behaves as Material Design's [snackbar](https://m3.material.io/components/snackbar/overview): one at a time, one
action at most. Its time that stops follows WCAG 2.2.1, [Timing
Adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html).
