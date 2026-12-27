# Tree

A tree shows things that hold others: folders and their files, the pages of a space and those under them. Rows open and
close, one is chosen, and a drag or the keys may move them, from one tree to another too.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 400)
```

`web.Tree(items, label = "Pages")` draws `web.Item(label, icon, kids, on, count, key, to)`: `on()` runs when the row is
chosen, `to` makes it a link to a route, `kids` are the rows under it.

```cesia
chosen = web.Signal("")
page = one(web.Tree([web.Item("Clients", kids = [web.Item("Atelier Brun", on = () -> web.Set(chosen, "Brun"))]), web.Item("Invoices")], label = "Pages"))
page = headless.ClickOn("Atelier Brun", page)
web.Get(chosen) --> "Brun"
```

`tail`, on a `web.Item`, is a small widget at the right of its row, as a lock or a face; it gives its place to the row's
actions while they show.

## Rows that move

`move(key, parent, index)` makes the rows movable: it runs when a row is dropped, with the row's `key`, the key of the
row it goes under (`missing` at the top) and its place there. The app changes its own list; the tree shows the new one.

`group`, a name, lets the rows of several trees go from one to another: `move` then has a fourth argument, the `key` of
the tree the row goes to. `hint(key, parent, index, tree)` says what a place means before the drop, as
`{Words, Refused}`: the words follow the pointer, and a place refused takes no drop.

```cesia
heard = web.Signal("")
place = (key, parent, index, tree) -> web.Set(heard, "$key goes to $tree at $index")
say = (key, parent, index, tree) -> {Words: if tree == "team" "Everybody will see it" else "Only you will see it" end, Refused: key == "pay" and tree == "team"}
page = one(web.Stack([
  web.Tree([web.Item("Notes", key = "notes"), web.Item("Pay", key = "pay")], label = "Private", key = "mine", group = "pages", move = place, hint = say),
  web.Tree([web.Item("Quotes", key = "quotes")], label = "Team", key = "team", group = "pages", move = place, hint = say)]))
text.Contains("tree \"Team\"", headless.Tree(page)) --> true
```

![The row Notes held over the tree Team: a small card of the row under the pointer, a line that starts at a circle where it would go, and the words Everybody will see it.](images/elements-tree-move-dark.png)

## Keys

As the [ARIA Authoring Practices' tree](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/) says:

| Key | What it does |
|---|---|
| Up, Down | the row before, after, which is chosen |
| Right | opens the row, or goes to the first row under it |
| Left | closes the row, or goes to the row over it |
| Home, End | the first, the last row |
| Enter | chooses the row |
| Space, on a row that moves | lifts it: the arrows then choose its place, from a tree to the next of its group, Space or Enter drops it, Escape puts it back |

With `walk = true` the arrows, Home and End choose nothing: a ring goes from row to row, and Enter alone chooses the one it is
at. It is for rows that each open a page, which one goes through without opening them all. The focus comes on the row
chosen, or on the first.

```cesia
opened = web.Signal("")
page = headless.Press("tab", one(web.Tree([web.Item("Clients", on = () -> web.Set(opened, "Clients")), web.Item("Quotes", on = () -> web.Set(opened, "Quotes"))], label = "Pages", walk = true)))
page = headless.Press("down", page)
web.Get(opened) --> ""
page = headless.Press("enter", page)
web.Get(opened) --> "Quotes"
```

Each place is said to a screen reader as the row goes, with the words of `hint`.

## What a screen reader hears

A `tree` named by its label, its rows `treeitem` with their level, whether they are open and chosen.
