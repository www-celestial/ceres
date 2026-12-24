# What a page reads and keeps on the device

A page of Ceres lives in memory: when it is loaded again, everything it held is gone, unless it was put somewhere that
stays. This chapter says exactly what a page can read on the device it runs on, and what it can keep there. It comes
down to two things, and they never mix: **Disk reads, Store keeps.** A *device* is the machine the page runs on: a
phone, a laptop, a browser tab.

## Disk reads

`page.Disk(name)` gives the text of one of Ceres's own files, the ones that sit in its `web/` folder, such as
`"emoji-en.js"`, the names and keywords of the emoji that `web.Emojis` and `web.EmojiButton` show. It gives `missing`
when there is no such file. It reads and nothing else: it writes nothing, and a page cannot ask it for a file of its
own.

Who sets `page.Disk`:

- `headless.Open` does, so that a test finds the emoji, and so does the SDL3 back-end, in its window and in the picture
  it draws without a screen (`src/sdl/sdl.ce`);
- an app that mounts its page with `web.Start` itself sets `page.Disk` itself, the same way;
- in a browser it is `missing`: the glue `ceres.js` fetches these files over the network instead, the first time a page
  asks for them, so a page that never asks fetches nothing.

A test or a program that reads the files needs the right to do it: `read=web` in the `[test]` table of its
`cesia.toml` (or `read=deps/www-celestial/ceres/web` where it takes Ceres as a dependency).

## Store keeps

`page.Store` is where a page keeps texts on this device, as `{Get, Put, Names}`:

- `Get(name)` is the text kept under `name`, or `missing`;
- `Put(name, words)` keeps `words` under `name`; an empty text forgets the name;
- `Names(start)` lists the names that begin with `start`, in order.

A page doesn't often call it itself. It goes through `web.Keep(page, name, words)`, `web.Kept(page, name)` and
`web.KeptNames(page, start)`, and through what keeps by itself: `web.SetLook` keeps the theme and the density a person
chose (under `look theme` and `look density`), and a `web.Dock` keeps its layout (under `dock` and its key). Choose
the names of your own so that they don't begin as these do; a draft, for example, can be kept under `draft 12`.

Where it is:

| Back-end | `page.Store` |
|---|---|
| a browser | the browser's `localStorage`, each name under the prefix `ceres ` |
| a test | `headless.Store()`, a store in memory, which you give to `headless.Open(app, store = ...)` |
| a window of SDL3 | none: `web.Keep` keeps nothing, `web.Kept` finds `missing`, `web.KeptNames` gives `[]` |

A page keeps there only what belongs to this device: where the caret of a draft was, the theme, the size of a panel.
What belongs to a person or to the company goes to the app's server, never here.

## An example

The same store given to two pages is the device that stays when a page is loaded again. The first page chooses the
light theme and keeps a text; the second, opened later on the same store, finds both.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/list
use std/value

routes = [web.Route("/", p -> web.Stack([web.Button("Light", () -> web.SetLook(p, theme = "light")),
  web.Button("Keep", () -> web.Keep(p, "note", "buy bread"))], pad = 12))]
app = web.App(routes, theme = web.PageDark, look = "page")

defn isSecondPageFindingWhatTheFirstKept()
  kept = headless.Store()
  first = headless.Open(app, store = kept)
  first = headless.ClickOn("Light", first)
  first = headless.ClickOn("Keep", first)
  second = headless.Open(app, store = kept)
  list.All([first.Theme.Name == "light", second.Theme.Name == "light", web.Kept(second, "note") == "buy bread",
    value.Equal(web.KeptNames(second, "no"), ["note"])])
end
```

A third page opened on another `headless.Store()` finds nothing, and keeps the dark theme the app began with:

```cesia
defn isAnotherStoreFindingNothing()
  kept = headless.Store()
  first = headless.ClickOn("Keep", headless.Open(app, store = kept))
  other = headless.Open(app, store = headless.Store())
  list.All([web.Kept(first, "note") == "buy bread", value.IsMissing(web.Kept(other, "note")), other.Theme.Name == "dark"])
end
```

`tests/device-chapter.test.ce` runs both as they are written here.
