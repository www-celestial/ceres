# When a part fails

A program has bugs, and one of them should cost what it touches, not the page. In Ceres, an error raised by a part of the
page stays in that part: a quiet line shows in its place, the rest of the page lives, and the part is tried again as soon
as something it read changes. An app has nothing to ask for: it is so in a browser and in a window.

![Three cards: Orders with 12, one that says « This part can't be shown. », and Clients with 48.](images/errors-part-dark.png)

```cesia
use deps/www-celestial/ceres/src/headless
use deps/www-celestial/ceres/src/web
use std/math
use std/text

says(words, page) = text.Contains("\"$words\"", headless.Tree(page))
```

## What a part is

A part is a *live part*: a function given where a widget goes, which runs again when a signal it read changes. The page of
a route is one, so is each function inside it. The error is kept to the innermost.

```cesia
seconds = web.Signal(120)
top = () -> web.Text("$(math.Div(web.Get(seconds), 60)) min ago")
app = web.App([web.Route("/", _ -> web.Stack([top, web.Text("The text of the page")]))])
page = headless.Open(app, guard = true)
says("2 min ago", page) --> true
```

`math.Div` takes whole numbers. When the clock gives a fraction, the top line fails, alone:

```cesia
web.Set(seconds, 61.5)
page = web.Update(page)
says("This part can't be shown.", page) --> true
says("The text of the page", page) --> true
```

The part read `seconds` before it failed, so it still follows it, and the next change brings it back:

```cesia
web.Set(seconds, 180)
page = web.Update(page)
says("3 min ago", page) --> true
says("This part can't be shown.", page) --> false
```

To keep the parts of a page apart, make each a function: `web.Row([() -> column(p), () -> body(p)])`, not
`web.Row([column(p), body(p)])`, where both are made by the function around them.

What `web.App`'s `frame` puts around the pages is in no function of its own. There each function text and each `web.Each`
is a part by itself, so that an error in the frame leaves the page and the rest of the frame:

```cesia
people = web.Signal(6)
top = web.Text(() -> "$(math.Div(web.Get(people), 2)) teams")
app = web.App([web.Route("/", _ -> web.Text("The page"))], frame = (_, page) -> web.Stack([top, page]))
page = headless.Open(app, guard = true)
web.Set(people, 7.5)
page = web.Update(page)
says("This part can't be shown.", page) --> true
says("The page", page) --> true
```

## Choosing what shows

`broken`, a function that gives a widget, is the replacement: the app's for every part, a part's own with `web.Part`. It
is given `e.Message`, the error's words, for a developer more than for a person, and `e.Again`, a function that tries the
part again.

```cesia
total = web.Signal(12.5)
card = web.Part(() -> web.Text("Total $(math.Div(web.Get(total), 2))"),
  broken = e -> web.Row([web.Text("The total can't be shown."), web.Button("Try again", e.Again)]))
app = web.App([web.Route("/", _ -> web.Stack([card, () -> web.Text("$(math.Div(web.Get(total), 5))")]))],
  broken = e -> web.Text("Not available"))
page = headless.Open(app, guard = true)
says("The total can't be shown.", page) --> true
says("Not available", page) --> true
```

A replacement that fails too leaves its part empty.

## What is kept, and how

| Where the error is raised | What happens |
|---|---|
| making a part, or making it again | the part is replaced |
| measuring or laying out what is in it (a function text, a fill) | the part is replaced |
| drawing it (a color or a radius that is none) | the part is replaced in the same frame, in a browser and in a window |
| a `web.Memo` | the parts that read it are replaced, until it is made again: its old value never shows |
| a row of a `web.Each` | the part around the list is replaced; in the frame or a dialog, the list |
| a function text or a `web.Each` of the frame, a widget of it given a wrong value | it alone is replaced |
| the frame's function itself, as the app opens | the pages show without their frame, until the app opens again |
| a handler: a button's, a key's, a field's | the handler stops there, the page stays as it is |
| a timer: the search of a `web.SearchBox`, a tip | it stops there, the page and its dialogs stay as they are |
| a function text or a `web.Each` of a dialog's body | it alone is replaced, the dialog stays |
| the title of a dialog | its words alone are replaced, the dialog stays |
| the label of a menu's item | its words alone are replaced, the menu stays and the item can be chosen |
| an item's `disabled` or `checked` | the item can't be chosen, or shows no mark; the menu stays |
| the words of a tip | they alone are replaced |
| the title of a row of a `web.Chat`, or its place | the part around the chat is replaced |
| the machine's store or the voice of a screen reader | that work stops there: a look that can't be kept is taken all the same |
| parts that set each other's signals without end | one of them is replaced: see below |

A part that fails every time is run once for each change of what it reads, never in a loop. When another part puts right
what it read in the same update, it is tried again at once, three times at most.

A part must not set what it reads, nor two parts each other's signals: they would run for ever. When an update passes
100,000 runs, Ceres stops the parts that keep running, each replaced and written as any error, with the first words that
it shows, so that it is found; the other parts of the update still run:

```cesia
a = web.Signal(0)
b = web.Signal(0)
ping = defn ()
  web.Set(b, web.Get(a) + 1)
  web.Text("ping")
end
pong = defn ()
  web.Set(a, web.Get(b) + 1)
  web.Text("pong")
end
app = web.App([web.Route("/", _ -> web.Stack([ping, pong, web.Text("The rest")]))])
page = web.Update(headless.Open(app, guard = true))
says("This part can't be shown.", page) --> true
says("The rest", page) --> true
```

A long chain that ends, a part that counts down from 40,000 or thousands of memos that read one another, goes to its end.

After an error the update is done again, so a part beside the one that failed may run twice: a part shows what is, and a
request that must be sent once is sent by a handler. One error stops the whole program all the same: a function that calls
itself without end.

The error is written once each time it happens, with its place in the code and its calls, in the browser's console and
in the page's [telemetry](backends.md#what-a-page-tells-its-app); on a desktop, in the program's errors.
That holds too for an error of the drawing and for a widget given a value it can't show, as `gap = "big"`.

## In a test

A test stops at an error, as it always did: a bug must not hide behind its replacement. `guard = true` on `headless.Open`
keeps errors to their parts, to test what shows then, as above.

## What it costs

A page that works runs each update in a fiber of its own, a few microseconds, and notes where it is as it makes or lays
out a part, about a microsecond for each. Only after an error is the update done again with each part apart.

## Sources

The idea is that of the [error boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
of React and of [SolidJS's ErrorBoundary](https://docs.solidjs.com/reference/components/error-boundary); here every live
part is one, and handlers are covered too.
