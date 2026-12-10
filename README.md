# Ceres

Ceres draws the user interface of a [Cesia](https://github.com/www-celestial/cesia-lang) app. You write a page once, as
a function that gives widgets, and it runs in a browser (compiled to WebAssembly), in a desktop window (SDL3), or
headless in your tests. Data that changes lives in signals, and only the parts that read a signal are drawn again.

**Documentation: https://www-celestial.github.io/ceres/**

## Install

In a project made with `cesia new`:

```bash
cesia pkg add github.com/www-celestial/ceres@v0.1.0 src/web src/form src/browser src/sdl src/headless web
```

It needs Cesia 1.3 or later. `web` holds the JavaScript that paints a page in a browser. A desktop window also needs
SDL3 and SDL3_ttf on the machine; a page in a browser and the tests need nothing more.

## A first page

A button that counts and a field that greets, from [`examples/hello`](https://github.com/www-celestial/ceres/tree/main/examples/hello):

```cesia
use src/browser
use src/web

n = web.Signal(0)
name = web.Signal("")
defn greeter(p)
  (** A button that counts, a field, and a greeting that follows both. *)
  web.Stack([
    web.Title("Hello"),
    web.Row([web.Button("Add one", () -> web.Set(n, web.Get(n) + 1), key = "C-a"), () -> web.Text("Clicked $(web.Get(n)) times")]),
    web.Row([web.Text("Your name"), web.Input(name, label = "Your name", width = 200)]),
    () -> web.Text(if web.Get(name) == "" "Type your name." else "Hello, $(web.Get(name))!" end),
  ])
end
browser.Run(web.App([web.Route("/", greeter)], title = "Hello — Ceres"))
```

From a clone of this repository, compile it to WebAssembly and serve it:

```bash
cesia build --target wasm examples/hello/hello.ce
cesia do hello
```

Then open http://127.0.0.1:8080/. Each click on **Add one** counts, and the greeting follows what you type. In your
own project, the two `use` lines are `use deps/www-celestial/ceres/src/browser` and `use deps/www-celestial/ceres/src/web`.

![The page Hello in a browser after two clicks on Add one and Ana typed: Clicked 2 times beside the button, the field Your name holds Ana, and the line under it says Hello, Ana!](docs/book/images/web-hello.png)

Ceres's look is plain on purpose: ink on paper, edges of one pixel, dense tables, labels beside their fields, every
action a button or a key in sight. `web.Dark` and `web.Light` give the look of a pro tool instead.

## How it fits

Ceres is one piece of a small family that works together. [Cesia](https://www-celestial.github.io/cesia-lang/) is the
language; [Cepheus](https://www-celestial.github.io/cepheus/) is the database; [Centauri](https://www-celestial.github.io/centauri/)
is the web framework, whose admin pages are made with Ceres. A page of Ceres talks to its app through live screens:
the app pushes what changed in Cepheus, and the page shows it. You can write it all in
[Cemacs](https://www-celestial.github.io/cemacs/), and test the pages in Firefox with
[Ceti](https://www-celestial.github.io/ceti/).

## Learn more

- [Basics](docs/book/basics.md): the simplest things one at a time, a page, a button, a field, a list, rows and
  columns, a second page, the browser and the desktop, a test.
- [The tutorial](docs/book/guide.md): a client list with a form, live from Cepheus, from the project to its test.
- [Widgets](docs/book/widgets.md), [elements of a web app](docs/book/elements.md), [forms](docs/book/forms.md) and
  [live data](docs/book/live.md).
- [Ceres in a web page](docs/book/web.md), [a desktop tool's layout](docs/book/desk.md) and
  [the pages of a web app](docs/book/pages.md).

Not yet there: animations, text right to left, a screen reader on the desktop. Ceres is young: below 1.0, its API may
still change with what real apps teach. MIT licence.
