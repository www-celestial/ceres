# SearchBox

A search box finds as one types: invoices, clients, pages of the app. The hits come in a list under the field, the
words found in bold, and the keyboard goes through them without leaving the field.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 400)
```

`web.SearchBox(search)` is a field with a magnifier. `search(q)` gives the hits of the text `q`: a list, a page
`{Rows, Total}`, a result of one, a signal of one that comes later, as `web.Act` gives, or a function of one, run again
as a signal it read changes. A hit is a dictionary
`{Title, Snippet, Label}`: its title, a line of its text and what it is; the title and the line are each a text, whose
words of `q` are found and drawn in bold, or `{Text, Marks}`, the marks that the search gave (the byte ranges of the
words found, as Centauri's `data.Highlight` gives them). `choose(hit)` runs when a hit is chosen, with Enter or a click.
The text is asked once typing rests a quarter of a second (`wait`), not at each letter; the list shows the hits that fit
in the window under the field, at most `most` (8), and how many there are when it shows the first only.

```cesia
invoices = [{Title: "Invoice 1017", Snippet: "Atelier Brun, due on 13 December", Label: "Invoice"},
  {Title: "Atelier Brun", Snippet: "Client since 2019", Label: "Client"}]
find = q -> [x for x in invoices if text.Contains(text.Lower(q), text.Lower("$(x.Title) $(x.Snippet)"))]
opened = web.Signal("")
page = headless.Press("tab", one(web.SearchBox(find, choose = hit -> web.Set(opened, hit.Title))))
page = headless.Pass(0.3, headless.Type("brun", page))
text.Contains("status \"2 results\"", headless.Tree(page)) --> true
page = headless.Press("enter", headless.Press("down", headless.Press("down", page)))
web.Get(opened) --> "Atelier Brun"
```

Tab brought the focus into the field, "brun" was typed and asked once typing rested; two hits came, which the status
told. Down went to the first, Down again to the second, and Enter chose it: the list closed, the text stayed.

![The field holding brun, and under it the list of hits: Invoice F-1, Invoice F-7 lit, Invoice F-13 and Invoice F-19, each with what it is at its right, Invoice, and a line of its text under it whose word Brun is in bold; under them, 4 of 11.](images/elements-searchbox-dark.png)

## Hits that come after the letters

When the list searched is still on its way, or changes while the box is open, `search` gives a function of the hits: they
show as they come, without a letter more.

```cesia
clients = web.Signal([])
later = q -> () -> [{Title: x} for x in web.Get(clients) if text.Contains(q, x)]
page = headless.Pass(0.3, headless.Type("Bo", headless.Press("tab", one(web.SearchBox(later)))))
text.Contains("option", headless.Tree(page)) --> false
web.Set(clients, ["Bob Lee", "Ana Roux"])
text.Contains("option \"Bob Lee\"", headless.Tree(headless.Settle(page))) --> true
```

## What an empty field shows

`start` gives the hits of the field while nothing is typed, as the pages opened last: a list, a signal or a function of
one. They show as soon as the field has the focus, the same keys go through them, and they come back when the field is
emptied. Without `start`, the list stays closed until something is typed. A hit may have an `Icon`, the name of an icon
or any widget, as a `web.IconTile` or a person's `web.Avatar`; a `Note`, a short text at its right; and a `Key`, the keys
of a command. A screen reader reads the line, the note and the key as the description of the hit.

```cesia
last = [{Title: "Quotes", Icon: web.IconTile("folder", size = 20), Note: "Opened today"}, {Title: "Ana Roux", Icon: web.Avatar("Ana Roux", size = 20), Note: "Client"}]
page = headless.Settle(headless.Press("tab", one(web.SearchBox(find, start = last, choose = hit -> web.Set(opened, hit.Title)))))
text.Contains("option \"Quotes\"", headless.Tree(page)) --> true
page = headless.Press("enter", headless.Press("down", headless.Press("down", page)))
web.Get(opened) --> "Ana Roux"
```

![The field empty and in focus, and under it the hits it starts with: Quotes with a small folder on its tile and Opened today at its right, then Ana Roux with her initials on a circle and Client.](images/elements-searchbox-start-dark.png)

## The search of a Centauri app

A Centauri app that declares `app.Search` serves `GET /search`, which finds the things of the person's tenant that
their role may read, ranks them and marks the words found. One line wires a search box to it:

```cesia norun hide=code
(* For the check of this page: the page of the example, unknown here. *)
use std/json
p = json.Parse("{}")!
```

```cesia norun
web.SearchBox(web.Searching(p))
```

`web.Searching(p, action, kinds)` asks the app with `web.Act`, one text at a time once typing rests, and a hit chosen
goes to its `Path`, a route of the page (`web.Go`). `kinds` keeps the search to some kinds, as `["invoice", "client"]`;
`action = "GET /admin/search"` is the admin's search, across the app. The app checks every text asked and every right:
the page is never trusted. While the reply hasn't come, the list says *Searching…*; a search refused (too many in a
minute) or failed says so, in the list and to a screen reader.

## Keys

As the [ARIA Authoring Practices' combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) says of an editable
combobox whose list autocompletes:

| Key | What it does |
|---|---|
| a letter | types in the field; the text is asked once typing rests |
| Down | opens the list on its first hit, or goes to the next, around |
| Up | opens the list on its last hit, or goes to the one before, around |
| Alt+Down | opens the list as it is |
| Enter | opens the hit active, or the first |
| Escape | closes the list; a second Escape clears the field; in a dialog (`inline = true`), an empty field leaves it to the dialog, which closes |
| Tab | closes the list and goes on |
| `/` | brings the focus to the field from anywhere in the page, with `hint = "/"` |

The focus stays in the field while Down and Up move among the hits, so one can go on typing. The mouse over a hit makes
it active, a click opens it, and a press out of the list closes it.

## Hits that say more

A hit may take more than its title and its line: `Icon`, `Note`, a few words at its right, `Near`, a few faint ones just
after its title, as the folder it is in, and `Skip`: the page one is on already is listed, but Enter opens the next one.

`search` may answer `{Rows, Says}`, `Says` a sentence over the hits: nothing was found, and the one hit offers to make it.

```cesia
use std/value

defn findPage(q)
  found = [x for x in ["Kitchen", "Meeting of Monday"] if text.Contains(text.Lower(q), text.Lower(x))]
  if value.IsEmpty(found) {Rows: [{Title: "Make the page « $q »", Icon: "plus"}], Says: "No page has these words."} else found end
end

page = headless.Press("tab", one(web.SearchBox(findPage, inline = true, wait = 0)))
page = headless.Settle(headless.Type("oven", page))
text.Contains("No page has these words.", headless.Draw(page)) --> true
```

When `search` gives a signal, the hits before stay in sight until the reply comes. If the signal changes later, the hit one
went to stays the active one, wherever it goes in the list: it is found by its `Path`, else by its title and its kind, so
give a `Path` to hits that may have one title. When it is gone, the hit at its number is active. Enter pressed meanwhile opens the
first hit of that reply once it came, never one of the text before.

In a small dialog where one picks a place or a person, `inline = "menu"` draws the box as a menu: the field in its frame,
34 high, and the hits under it as the rows of a menu, with the same keys. The dialog gives the room around it:

```cesia
places = [{Title: "Clients", Label: "Under a page"}, {Title: "The team", Label: "Elsewhere"}]
box = web.SearchBox(q -> places, start = places, inline = "menu", label = "Move to", width = 344)
box.Kids[1].Tall --> 34
```

## The hit seen before it is opened

In the palette of a desk, `aside` is a widget at the right of the hits, for what one wants to see of the active hit before opening it. `lit`, a signal,
holds that hit, or `missing`; the hits scroll in `high` pixels, so the dialog keeps its height whatever is found:

```cesia
lit = web.Signal(missing)
about = () -> web.Text(if value.IsSome(web.Get(lit)) "About $(web.Get(lit).Title)" else "Nothing yet" end)
beside = web.Signal("")
rooms = q -> [{Title: "Kitchen", Path: "/1"}, {Title: "Cellar", Path: "/2"}]
box = web.SearchBox(rooms, inline = true, wait = 0, aside = about, lit = lit, also = hit -> web.Set(beside, hit.Title))
desk = headless.Open(web.App([web.Route("/", _ -> box)], theme = web.PageLight), width = 1000, height = 600)
page = headless.Settle(headless.Type("e", headless.Press("tab", desk)))
text.Contains("About Kitchen", headless.Draw(page)) --> true
page = headless.Settle(headless.Press("down", page))
text.Contains("About Cellar", headless.Draw(page)) --> true
page = headless.Settle(headless.Press("enter", page, ctrl = true))
web.Get(beside) --> "Cellar"
```

Enter opens the hit, Ctrl Enter does `also(hit)`: here, open it elsewhere. Tab takes the keys into `aside`, where buttons may act on the hit, and the list
stays meanwhile.

## What a screen reader hears

The field is a real `<input>` with the role `combobox`, `aria-autocomplete="list"`, `aria-expanded` while the list shows,
and `aria-controls` naming the list, a `listbox`. Each hit is an `option`, named by its title and what it is, its line
of text as its description, with its place in the list (`aria-posinset`, `aria-setsize`); the hit active is
`aria-selected` and the field's `aria-activedescendant`, which a screen reader reads as the focus moves. A `status`,
polite, says how many hits came, *2 results*, *No results*, or *Search failed* and why: a screen reader hears the count
without leaving the field.

## Sources

Its keys and its roles are those of the ARIA Authoring Practices'
[Editable Combobox With List Autocomplete](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/).
It behaves as Algolia's [DocSearch](https://github.com/algolia/docsearch) (MIT) does: the text asked once typing rests,
the last hits kept while the next come, the words found in bold as the search's highlight gives them; and as the
comboboxes of [Radix UI](https://www.radix-ui.com/primitives) and [Headless UI](https://headlessui.com) (MIT): the mouse
makes the hit under it active.
