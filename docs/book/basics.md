# Basics

The simplest things first, one at a time: a page, a button, a field, a list, rows and columns, a page that fills the
window, a second page, the same page in a browser and in a window, and a test. Each example is a whole page, opened
without a window on the headless back-end, as a test opens it; what it prints under it is what the page holds, each
widget with its place in pixels.

Every example uses these two packages. `web` makes the widgets, `headless` opens a page without a window:

```cesia
use deps/www-celestial/ceres/src/headless
use deps/www-celestial/ceres/src/web
```

## A page with a text

An app is a list of routes. A route gives a path its page, and a page is a function that gives widgets: here one text.
`headless.Open` opens the app at `/`, and `headless.Tree` shows what the page holds.

```cesia
app = web.App([web.Route("/", p -> web.Text("Hello, world"))])
page = headless.Open(app, width = 400, height = 100)
headless.Tree(page) -->
```

## A button and a click

Data that changes lives in a *signal*: `web.Signal(0)` makes one, `web.Get` reads it, `web.Set` changes it. A click
on a button runs its function. A function given where a widget goes is drawn again each time a signal it read changes,
so the text follows the count.

```cesia
n = web.Signal(0)
counter = p -> web.Stack([
  web.Button("Add one", () -> web.Set(n, web.Get(n) + 1)),
  () -> web.Text("Clicked $(web.Get(n)) times"),
])
page = headless.Open(web.App([web.Route("/", counter)]), width = 400, height = 100)
page = headless.ClickOn("Add one", headless.ClickOn("Add one", page))
web.Get(n) --> 2
headless.Tree(page) -->
```

## A text field and its value

`web.Input` is a field bound to a signal of a text: what you type goes into the signal, and the signal's value is what
the field holds. `label` names the field, for a screen reader and for a test.

```cesia
name = web.Signal("")
greet = p -> web.Stack([
  web.Input(name, label = "Name"),
  () -> web.Text(if web.Get(name) == "" "Type your name." else "Hello, $(web.Get(name))!" end),
])
page = headless.Open(web.App([web.Route("/", greet)]), width = 400, height = 100)
page = headless.Type("Ana", headless.ClickOn("Name", page))
web.Get(name) --> "Ana"
headless.Tree(page) -->
```

## A list from data

A list of widgets is a list like any other, one widget for each row:

```cesia
clients = [{Id: 1, Name: "Atelier Brun", City: "Lyon"}, {Id: 2, Name: "Cave Lemoine", City: "Nice"}]
names = p -> web.Stack([web.Text("$(c.Name), $(c.City)") for c in clients])
headless.Tree(headless.Open(web.App([web.Route("/", names)]), width = 400, height = 100)) -->
```

When the rows change, keep them in a signal and give them to `web.Each`, with the key of a row and its widget: the
list follows the signal.

```cesia
rows = web.Signal(clients)
page = headless.Open(web.App([web.Route("/", p -> web.Each(rows, c -> c.Id, c -> web.Text(c.Name)))]), width = 400, height = 100)
web.Set(rows, [{Id: 3, Name: "Ferme Roux", City: "Brest"}, clients[1]])
headless.Tree(web.Update(page)) -->
```

## Rows and columns

`web.Stack` puts widgets one under the other, `web.Row` side by side. `gap` is the space between them, `pad` the space
inside, and `web.Spacer()` takes the room left in a row, which pushes what follows it to the right.

```cesia
form = p -> web.Stack([
  web.Title("New client"),
  web.Row([web.Text("Name"), web.Input(web.Signal(""), label = "Name", width = 200)], gap = 8),
  web.Row([web.Spacer(), web.Button("Save", () -> missing)]),
], gap = 12, pad = 8)
headless.Tree(headless.Open(web.App([web.Route("/", form)]), width = 400, height = 200)) -->
```

## A page that fills the window

A page is as tall as what it holds, and the window scrolls it as a document. A conversation wants the opposite: each
column as high as the window, its field at the foot, and only the messages scrolling. `web.Fill` makes the page fill
the window edge to edge, and it never scrolls as a whole: its widget gets the window's height. A row given a height
gives it to its children that fill: a stack with a part that `web.Grow` marks, which takes what the others leave, a
`web.Scroll` or a `web.Chat`. A column that holds none of them keeps its own height. `web.Wide(item, phone = x)` shows
`item` on a window of 760 pixels and more and `x` instead on a phone; without `phone`, nothing there.

```cesia
messages = web.Signal([{Id: 1, Text: "Hello"}, {Id: 2, Text: "The invoice is paid"}])
talk = web.Stack([web.Title("Atelier Brun"), web.Grow(web.Chat(messages, m -> m.Id, m -> web.Text(m.Text))), web.Input(web.Signal(""), label = "Message")])
page = p -> web.Fill(web.Row([web.Wide(web.Text("Spaces"), phone = web.Text("Back")), web.Grow(talk)], align = "start"))
headless.Tree(headless.Open(web.App([web.Route("/", page)]), width = 800, height = 300)) -->
```

In an app of several pages, the frame that stands around them fills the window, and each page takes the height left:
`web.App(routes, frame = (p, page) -> web.Fill(web.Row([web.Wide(rail), list, web.Grow(page)])))`.

## A second page and a link

Each page of an app is a route. A part of the path written `:id` comes to the page in `p.Params`. `web.Link` goes to
another route, as `web.Go(path, p)` does from code.

```cesia
home = p -> web.Stack([web.Title("Clients"), web.Link("Atelier Brun", "/clients/1")])
client = p -> web.Title("Client $(p.Params.id)")
app = web.App([web.Route("/", home), web.Route("/clients/:id", client)])
page = headless.ClickOn("Atelier Brun", headless.Open(app, width = 400, height = 100))
web.Path(page) --> "/clients/1"
headless.Tree(page) -->
```

## In a browser and in a window

The same app runs in a browser, compiled to WebAssembly, and in a window of the desktop. Only the line that runs it
changes. In a browser, `browser.Run`, in a file `web/hello.ce` of your project:

```cesia norun
use deps/www-celestial/ceres/src/browser
use deps/www-celestial/ceres/src/web

browser.Run(web.App([web.Route("/", p -> web.Text("Hello, world"))], title = "Hello"))
```

`cesia build --target wasm web/hello.ce` writes `hello.wasm` beside it, with `hello.js`, its loader, and the scripts of
Ceres that it calls. A page that holds a canvas and the loader shows it, `web/index.html`:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Hello</title>
<style>html, body { margin: 0; height: 100%; } #page { width: 100%; height: 100%; }</style>
<div id="page"><canvas></canvas></div>
<script type="module" src="hello.js"></script>
```

A browser runs a module only from a server, as this one, `serve.ce`, which serves the folder `web` on port 8080:

```cesia norun
use std/http

http.Serve(http.App() then http.Get("/", r -> http.FileResponse("web/index.html", request = r)) then http.Static("", "web"))!
```

```bash
cesia build --target wasm web/hello.ce
cesia run --allow net=:8080,read=web serve.ce
```

Then open http://127.0.0.1:8080/. In a window, `sdl.Run` takes the same app, in a file `window.ce`:

```cesia norun
use deps/www-celestial/ceres/src/sdl
use deps/www-celestial/ceres/src/web

sdl.Run(web.App([web.Route("/", p -> web.Text("Hello, world"))], title = "Hello"))
```

```bash
cesia run --allow ffi=SDL3,ffi=SDL3_ttf,read=deps/www-celestial/ceres/src/sdl/fonts window.ce
```

The window needs SDL3 and SDL3_ttf on the machine, and the fonts of Ceres, which `read=` allows. It stays open until
you close it. [Ceres in a web page](web.md) and [Under the hood](backends.md) say more of both.

## A test

A test is a function whose name starts with `is`, in a file whose name ends with `.test.ce`; it gives `true` when the
page does what it should. `tests/hello.test.ce`:

```cesia
use deps/www-celestial/ceres/src/headless
use deps/www-celestial/ceres/src/web
use std/text

defn isGreetedByName()
  name = web.Signal("")
  greet = p -> web.Stack([web.Input(name, label = "Name"), () -> web.Text("Hello, $(web.Get(name))!")])
  page = headless.Type("Ana", headless.ClickOn("Name", headless.Open(web.App([web.Route("/", greet)]))))
  text.Contains("Hello, Ana!", headless.Tree(page))
end
```

`cesia test` runs it, with no window and no browser:

```bash
cesia test tests
```

```text
1 passed, 0 failed
```

The [tutorial](guide.md) puts these together: a list of clients with a form, live from the app's server, and its test.
