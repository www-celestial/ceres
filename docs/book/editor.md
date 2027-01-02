# Editor

The editor holds a document of blocks: paragraphs, headings, lists, boxes to check, toggles, quotes, code, tables,
columns. Several people can write in it at once. `web.Editor`'s text in the [reference](ref/index.html) has all its
keys and parameters; this page starts with a first editor, then the others on the page.

```cesia
use deps/www-celestial/ceres/src/doc
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/dict
use std/text

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 800, height = 500)
```

## A first editor

`web.Editor(d, label, client)` edits the document in the signal `d`, made with `doc.New`; `label` names it for a screen
reader, and `client` begins the ids of the blocks it makes, one of its own for each window. `onSteps(steps)` gives what
changed, to send to the server.

```cesia
d = web.Signal(doc.New([doc.Block("a", "paragraph", [doc.Run("Call Ana")])]))
page = headless.Press("end", headless.Settle(headless.Press("tab", one(web.Editor(d, "Notes", "me")))))
page = headless.Type(" today", page)
doc.TextOf(web.Get(d).Blocks[1]) --> "Call Ana today"
```

## The caret where one goes on

`focus`, a signal, gives the editor the focus each time it changes, the caret at the start of the text: a page's title does so on Enter. Set it to a place, `{Block, Offset}`, and
the caret goes there, for a text that the app has just put in the page:

```cesia norun
asked = web.Signal(missing)   (* given to the editor as its focus *)
web.Change(d, [doc.Insert([doc.Block("b2", "paragraph", [doc.Run("For: ")])], after = "b1")])
web.Set(asked, {Block: "b2", Offset: 5})
```

## The others on the page

`peers`, a signal of `[{Name, Color, Selection, Id}]`, shows where the others write: a caret in each one's color, his
selection tinted, his name for two seconds after he moved. `Flag: true` keeps the name in view, as for the person one
follows.

`onSelection(sel)` gives where the person himself is, to send to the others as his `Selection`: `{Anchor, Head}`, each a
place `{Block, Offset}`, or `missing` once the focus leaves the editor. It runs when the place changes, by his keys or by
the steps of others, so at each letter typed: send it at most once or twice a second.

```cesia
mine = web.Signal(missing)
ed = web.Editor(d, "Notes", "me", onSelection = sel -> web.Set(mine, sel),
  peers = web.Signal([{Name: "Nina", Color: 0x7a4fd0, Selection: {Block: "a", Offset: 4}, Flag: true}]))
page = headless.Settle(headless.Press("right", headless.Settle(headless.Press("tab", one(ed)))))
web.Get(mine).Head --> {Block: "a", Offset: 1}
text.Contains("\"Nina\"", headless.Draw(page)) --> true
```

![A document of notes, and in its first line the violet caret of Nina, her name in a small flag over it.](images/elements-editor-peers-light.png)

## Comments

`comment`, a function of the passage chosen, puts Comment in the format bar: the app draws an id, marks the passage with
`doc.Mark("comment", {Id: id})` and keeps what is said elsewhere. `comments`, a signal of ids, says which marks are drawn, as
those not resolved; `onComment(ids)` runs when a click puts the caret in one of them.

## A place to show

`show`, a signal of `{Block, Offset}`, brings a place in sight: where a colleague writes, a comment, the block of a
link. The page scrolls to it and tints its block for two seconds; the focus and the caret stay where they are, so that a
letter typed goes where one was writing. To show the same place again, put something new in the value.

```cesia
long = web.Signal(doc.New([doc.Block("b$i", "paragraph", [doc.Run("Line $i")]) for i in 1..60]))
show = web.Signal(missing)
page = headless.Settle(one(web.Editor(long, "Notes", "me", show = show)))
web.Set(show, {Block: "b50", Offset: 0, At: 1})
headless.Settle(page).ScrollY > 500 --> true
```

A block hidden in a toggle that is shut is shown as the toggle; one that is not in the document yet is
waited for (a link to a block of a page still being loaded), until the person moves his caret or scrolls.

`Top: true` brings the block near the top instead, as a press on a heading of the page's contents does.

## Notes in the margin

`web.Notes(d, keys, place, item)` stands its widgets beside the text, each at the height of the words it is about: `keys()` gives their keys,
`place(key)` the place, `{Block, Offset}`, and `item(key)` the widget. Lay it over the page with `web.At`, and it moves nothing of the text:

```cesia
text2 = web.Signal(doc.New([doc.Block("a", "paragraph", [doc.Run("First")]), doc.Block("b", "paragraph", [doc.Run("Second")])]))
about = {one: {Block: "b", Offset: 0}}
notes = web.Notes(text2, () -> ["one"], k -> about[k], k -> web.Text("To check"))
page = headless.Settle(one(web.Over(web.Editor(text2, "Page", "me", width = 300), [web.At(notes, left = 340, top = 0, width = 160)])))
text.Contains("To check", headless.Draw(page)) --> true
```

A note follows its line as the text over it is written. Two that would touch stand one under the other; with `at`, a signal of a key, the note one looks at
keeps its line and those before it go up. `from()` keeps the top of the column free, and `low`, a signal, says how far the notes go under a short text.

The contents of the page go well with them: `web.Hold()`, given to the `hold` of the `web.Scroll` around the text, has `Seen`, a signal of the first block in
sight. The heading at it or before it is the part one reads.

## A page linked by its name of now

An atom, a page linked in the text or a person named, is one letter that keeps what it names: `doc.Atom("page", {Page: 7})`.
`atom(a)` says its words: `{Label, Icon, Color}`, or `missing` for what the atom keeps itself (its `Label`). A page renamed
then has its new name in every text that links to it, with nothing written there, and one who may not see that page never
has its title in his document.

```cesia
titles = web.Signal({p7: "Budget"})
says = a -> if a.Atom == "page" {Label: dict.GetOr("p$(a.Attrs.Page)", "A page you can't open", web.Get(titles)), Icon: "file-text"} else missing end
linked = web.Signal(doc.New([doc.Block("a", "paragraph", [doc.Run("See "), doc.Atom("page", {Page: 7}), doc.Run(" and "), doc.Atom("page", {Page: 8})])]))
page = headless.Settle(one(web.Editor(linked, "Notes", "me", atom = says)))
text.Contains("\"Budget\"", headless.Draw(page)) --> true
text.Contains("\"A page you can't open\"", headless.Draw(page)) --> true

web.Set(titles, {p7: "Budget 2027"})
text.Contains("\"Budget 2027\"", headless.Draw(headless.Settle(page))) --> true
```

`Icon` is a name of `web.Icons`, a drawing (`web.Vector`), an emoji, or `""` for none; a name that isn't there gives the
icon of the atom's kind. `Color` is a colour or a role of the theme. An empty `Label` leaves the atom its own words. A screen
reader and what is copied as text have the same words, in the block being written too, where they are the description of the
field; the document and `onSteps` never do. `atom` is asked again only for an atom that is new, or when a signal that it read
for that atom changes: typing asks nothing. A name longer
than its line, in a paragraph or in a cell, goes over the next ones as the text does; it is one letter for the caret all the same.

An atom that leads somewhere says it with `To`, a route of the app or an address of the web:

```cesia
opens = a -> {Label: "Budget", To: "/page/$(a.Attrs.Page)"}
d2 = web.Signal(doc.New([doc.Block("a", "paragraph", [doc.Atom("page", {Page: 7})])]))
app = web.App([web.Route("/", _ -> web.Editor(d2, "Notes", "me", atom = opens)), web.Route("/page/:id", p -> web.Text("Page $(p.Params.id)"))])
page = headless.ClickOn("Budget", headless.Open(app, width = 800, height = 500))
web.Path(page) --> "/page/7"
```

A click or a tap opens it in place once the button comes up; a drag selects, as over text. Ctrl or the middle button opens
it in a new tab, Alt+Enter beside it opens it from the keyboard, and Enter alone where the editor is read only. A screen reader
has a link for each. Without `To`, or with an address that a link may not follow (`javascript:`), the atom is only
words.

`atomCard(atom)` gives a widget for a card, shown when the mouse rests on an atom: the first lines of the page it names,
who a person is. It gives missing where there is nothing to show.

```cesia
card = a -> web.Stack([web.Text("Budget"), web.Text("Page $(a.Attrs.Page), changed today")])
page = one(web.Editor(d2, "Notes", "me", atom = opens, atomCard = card))
page = headless.Pass(1, headless.Move(70, 24, page))
text.Contains("changed today", headless.Draw(page)) --> true
```

The card is 320 pixels wide, under the atom, or over it when there is no room under. It stays while the mouse is on the atom
or on it, so that its buttons can be pressed; Escape, typing, a press elsewhere or the page scrolled closes it. From the
keyboard, Alt+Down beside the atom opens it with the focus in it, and Escape gives the focus back to the text. A
finger has no card: a tap opens what `To` gives. A signal that `atomCard` reads changes the card, and an error in it stays in
the card.

A page may have no title here: thrown away, not loaded yet, or not this person's to read. `atom` then says what to show
instead, as `dict.GetOr` does above. Each atom is asked apart: one for which `atom` raises an error, or gives a colour
that the theme doesn't have, keeps its own words, and the error is written once to the console; the others, the text, the
caret and the undo are as they were.

An atom is a chip on a soft ground. `Fill: ""` draws it as a link in the text instead: no ground, `Line` the color of the
line under it, `Font` its face, `IconSize` its icon's pixels.

## Blocks of the app

`render(block)` gives the widget of a block of a kind of the app's own: a picture, a chart. It is made again each time the block
changes. With `live = true` it is made once and gets a signal of the block, so that a picture being sized stays the one under
the mouse.

```cesia
d4 = web.Signal(doc.New([doc.Block("p", "picture", [], {Name: "Wall"})]))
shows = now -> web.Text(() -> "Picture: $(web.Get(now).Attrs.Name)")
page = one(web.Editor(d4, "Notes", "me", render = shows, live = true))
web.Change(d4, [doc.Set("p", attrs = {Name: "Garden"})])
page = headless.Settle(page)
text.Contains("Picture: Garden", headless.Draw(page)) --> true
```

`called = block -> name` names such a block, which has no text of its own: a screen reader hears its name as it moves, and it is
under the pointer as it is dragged. Any block goes beside another: dropped at its side, or by "Beside the block above" of its menu.

```cesia
d6 = web.Signal(doc.New([doc.Block("t", "paragraph", [doc.Run("This month")]), doc.Block("c", "chart", [], {Name: "Sales"})]))
page = headless.Settle(headless.Press("tab", one(web.Editor(d6, "Notes", "me", render = b -> web.Text("A chart"), called = b -> b.Attrs.Name))))
page = headless.Settle(headless.Press("down", headless.Press("escape", page)))   (* Escape chooses the block, Down the next one *)
page = headless.Settle(headless.Press("up", page, ctrl = true, shift = true))
[b.Id for b in web.Get(d6).Blocks] --> ["c", "t"]
text.Contains("Sales moved", text.Join("\n", [x.Words for x in headless.Said(page)])) --> true
```

`web.Change(d, steps)` does the steps of a button of the app as the person's own: `onSteps` is told and Ctrl+Z undoes them.
With a name, `web.Change(d, steps, group = "back")`, `web.Undo(d, "back")` undoes that change alone, whatever was written since: the
« Undo » of a message that says what was done.
Changes of one `group` less than a second apart are undone together. `web.WriteAfter(d, block)` puts the caret in the text after a
block, as Enter does at the end of a caption.

What isn't in the document yet, as a file on its way, shows between two blocks with `between`, a signal of a list: a widget,
a key that names it, and where it stands. The others don't see it, and nothing of it is saved.

```cesia
going = web.Signal([{Key: "file 1", At: {After: "p"}, Item: web.Text("Garden.jpg, 36 %")}])
page = one(web.Editor(d4, "Notes", "me", render = shows, live = true, between = going))
text.Contains("Garden.jpg, 36 %", headless.Draw(page)) --> true
```

## What /, @ and [[ offer

`suggest(trigger, query, at)` gives the options of the popup that opens after `/`, `@` or `[[`, and the pages that Ctrl+K
offers for a link (`trigger` is then `"link"`). Each is a `web.Command`; `insert` is what it puts in the text: a text,
runs, blocks.

```cesia
offers = (trigger, query, at) -> [web.Command("Budget", insert = [doc.Atom("page", {Page: 7})], note = "in Projects", icon = "file-text")]
d3 = web.Signal(doc.New([doc.Block("a", "paragraph", [doc.Run("See ")])]))
page = headless.Press("end", headless.Settle(headless.Press("tab", one(web.Editor(d3, "Notes", "me", suggest = offers, atom = says)))))
page = headless.Settle(headless.Type("[[bud", page))
text.Contains("option \"Budget", headless.Tree(page)) --> true
page = headless.Settle(headless.Press("enter", page))
doc.TextOf(web.Get(d3).Blocks[1]) == "See $(doc.AtomSign)" --> true
```

`under` puts a few words under an option's label, and its icon in a box, as in a list of what a page may hold; `Foot`, beside
`Options`, is a word at the foot of the popup.

```cesia
kinds = [web.Command("Image", insert = [doc.Run("[image]")], icon = "file-text", under = "From this computer")]
offers = (trigger, query, at) -> {Options: kinds, Foot: "Or drop it in the page"}
page = headless.Press("end", headless.Settle(headless.Press("tab", one(web.Editor(d3, "Notes", "me", suggest = offers)))))
page = headless.Settle(headless.Type(" /", page))
text.Contains("option \"Image, From this computer\"", headless.Tree(page)) --> true
```

![A line that holds [[bu, and under it the popup of its options: Budget, in Projects at its right, Building, then under a line Make the page bu.](images/elements-editor-links-light.png)

`icon` is a name of `web.Icons`, a drawing, an emoji or a face; `note` stands faint at the right, as where a page is;
`apart = true` draws a line over the option, for the one that makes a thing under those there are. `suggest` may give
`{Options, Width}`, the popup's width in pixels.

`suggest` is asked once each time the letters change, and not again for a signal that it read: it may start a request. For a
popup that follows what changes while it is open, as a page renamed or gone, give a function that gives the options: it runs
again as a signal it read (`web.Get`) changes, and the option chosen stays the same, found by its `to` or its `insert`. Start no
request in that function.

```cesia
names = web.Signal(["Budget", "Building"])
follows = (trigger, query, at) -> () -> [web.Command(x, insert = x) for x in web.Get(names)]
page = headless.Press("end", headless.Settle(headless.Press("tab", one(web.Editor(web.Signal(doc.New([doc.Block("a", "paragraph", [doc.Run("See ")])])), "Notes", "me", suggest = follows)))))
page = headless.Settle(headless.Type("[[bu", page))
web.Set(names, ["Budget 2027"])
text.Contains("option \"Budget 2027\"", headless.Tree(headless.Settle(page))) --> true
```

The `suggest(text, caret)` of a `web.TextArea` may give a function of its `{From, To, Options}` in the same way: when the names
arrive after `@Bo` was typed, the popup opens by itself.

What takes time, as a page to make, is an `insert` that is a function: it gets `put`, and calls it with the runs once they
are known. What was typed stays in the text until then; if it changed meanwhile, nothing is put.

```cesia
use std/fiber

make = put -> fiber.Spawn(() -> put([doc.Atom("page", {Page: 8})]))
web.Command("Make the page", insert = make, apart = true).Apart --> true
```

With `addresses = true`, an address of the web pasted alone is a link in the text, and `suggest` is asked what else it may
become: `trigger` is `"address"` and `query` the address. The popup closes as one goes on writing, and the link stays.

```cesia
becomes = (trigger, query, at) -> if trigger == "address" [web.Command("A plain link", insert = [doc.Run(query, [doc.Mark("link", {Href: query})])]),
  web.Command("A line under it", insert = {Blocks: [doc.Block("x", "divider")]})] else [] end
d5 = web.Signal(doc.New([doc.Block("a", "paragraph")]))
page = headless.Settle(headless.Press("tab", one(web.Editor(d5, "Notes", "me", suggest = becomes, addresses = true))))
page = headless.Settle(headless.Tell(["paste", page.Focus, "https://shop.example/hinges", "", "", []], page))
text.Contains("option \"A plain link\"", headless.Tree(page)) --> true
```

Ctrl+K on chosen words makes them a link. When a button of the page has Ctrl+K for its key, the button gets it, unless the
editor has `linkKey = true`: chosen words then take the key, and the button has it when no word is chosen.

### Emojis by their name

With `emoji = true`, `:` and the start of a word ask `suggest(":", q)` too, as `:hea` for ❤️. A `:` after a letter or before a space asks nothing, so that `10:30` and `Note: ok` stay as they are. `web.FindEmojis(q)` finds
among all of them by their names, once their list came; here the page offers one of its own.

```cesia
named = (trigger, q, at) -> if trigger == ":" and text.StartsWith(q, "rocket") [web.Command("Rocket", insert = "🚀", icon = "🚀")] else [] end
d6 = web.Signal(doc.New([doc.Block("a", "paragraph", [doc.Run("Go")])], 1))
page = headless.Press("end", headless.Press("tab", one(web.Editor(d6, "Notes", "me", suggest = named, emoji = true))))
page = headless.Press("enter", headless.Type(" :roc", page))
text.Contains("Go 🚀", headless.Tree(page)) --> true
```

## What changed in a text

To show a page as it was with what a change did to it, give the words it put the mark `"added"`, those it took the mark
`"removed"`, in a document made for the eye alone: the first are on green, the second struck on red, and a screen reader
says "(removed: Monday)" and "(added: Tuesday)".

```cesia
past = web.Signal(doc.New([doc.Block("p", "paragraph", [doc.Run("Come on "), doc.Run("Monday", [doc.Mark("removed")]), doc.Run("Tuesday", [doc.Mark("added")])])]))
page = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Editor(past, "Page", "me", readOnly = true))]), width = 700, height = 300))
text.Contains("(removed: Monday)", headless.Tree(page)) --> true
```

`aside(block)` gives what stands at the right end of a line, or `missing` for none, as a button that puts back a line taken
away. It shows while the mouse is on the line or the focus in it, and always where there is no mouse.

```cesia
puts = web.Signal(0)
back = b -> web.Button("Put back", () -> web.Set(puts, web.Get(puts) + 1))
page = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Editor(past, "Page", "me", readOnly = true, aside = back))]), width = 700, height = 300))
_ = headless.Settle(headless.ClickOn("Put back", headless.Settle(headless.Move(200, 12, page))))
web.Get(puts) --> 1
```

## A click under the text

With `below = true`, a click in the empty space under the text writes there, as on a sheet of paper: in the last line when it
is empty, else in a new line after it. A drag from there selects.

```cesia
page = web.Signal(doc.New([doc.Block("a", "paragraph", [doc.Run("Bonjour")])]))
shown = headless.Open(web.App([web.Route("/", _ -> web.Editor(page, "Page", "me", below = true))]), width = 700, height = 300)
_ = headless.Type("Merci", headless.Click(300, 200, shown))
[doc.TextOf(b) for b in web.Get(page).Blocks] --> ["Bonjour", "Merci"]
```

## In a table

Enter goes to the cell below and, from the last row, to a line under the table; Shift+Enter makes a second line in the cell. Tab and
Shift+Tab go from cell to cell, and Tab in the last cell adds a row:

```cesia
cell(id, s) = doc.Block(id, "cell", [doc.Run(s)])
prices = web.Signal(doc.New([doc.Block("t", "table", kids = [doc.Block("r", "row", kids = [cell("c1", "Tea"), cell("c2", "3")])])]))
page = headless.Press("tab", headless.Settle(headless.Press("tab", one(web.Editor(prices, "Prices", "me")))))
page = headless.Type("Milk", headless.Press("tab", page))
doc.TextOf(web.Get(prices).Blocks[1].Kids[2].Kids[1]) --> "Milk"
```
