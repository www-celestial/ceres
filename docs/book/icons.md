# Icons in two tones

An app that lets people give an icon to a page, a client or a folder needs hundreds of them, and a page that carried them all would open
later for it. A *pack* is those icons as data: files that the app serves beside its page, read when an icon is first drawn. The page draws at
once, each icon's room held, and the drawings come in it a moment later.

```cesia norun
use deps/www-celestial/ceres/src/web

pack = web.IconPack("two-tone.js")

web.Row([web.TwoTone("calendar", pack), web.Text("Meetings")], align = "center")
```

![A page with a field, the calendar that its title gave beside it, and under it three icons found, a chart, a calendar and a box.](images/twotone-light.png)

`examples/twotone` is this page: `cesia build --target wasm examples/twotone/twotone.ce`, then `cesia do twotone`.

## The pack

`web.IconPack(file = "two-tone.js", themes = missing)` names the pack. Make one for the whole app, as a value of its module. `themes` is a list of
the ids of the themes wanted, for an app that needs only some; the others are then neither drawn nor found.

The icons are cut in *themes* so that a page reads only what it shows:

- `two-tone.js` says what the icons are: their names, their words, their theme and their tint;
- `two-tone-office.js`, `two-tone-home.js`… hold the drawings, a file a theme.

`cesia build --target wasm` doesn't copy them: put them in the folder of the page, which the server gives. A test reads them from `web/` (add `read=web`
to its `allow`), or from what it puts in `page.Disk`.

## An icon

`web.TwoTone(id, pack, size = 20, tint = missing, colors = missing, label = "")` draws one, `size` pixels square, sharp at any size:

- `tint` is a name of the pack's tints or of `web.TwoTints` (`orange`, `violet`, `sand`, `green`, `blue`, `rose`, `navy`, `teal`, `gray`); without it, the
  icon's own;
- `colors = [dark, light]` gives two colours of your own, as `[0x111111, 0xcccccc]`;
- `label` is what a screen reader says of it; without one it is an adornment, which it leaves out.

`web.TwoToneShapes(id, pack, tint, colors)` gives its shapes alone, for a `web.Vector` whose `view` is `[0, 0, 20, 20]`: for the icon of an option in a menu, for
instance. An icon that the pack doesn't have, or that didn't come yet, is empty.

`web.PackIcon(id, pack, lang)` says what one is, `{Id, Name, Tint, Theme}`, or `missing`; `web.PackThemes(pack, lang)` gives the themes, `{Id, Name}`; `web.PackCame(pack)`
says whether the pack is there. They read its signal: a live part that calls them runs again when it comes.

## Found by a word

`web.FindIcons(query, pack, lang = "en")` gives the icons that have the words of `query`, in every language of the pack at once: `marteau` and `hammer` find the same
one. The names that start so come first, then the words, then what only holds them. An empty query gives them all, to show them by theme.

## Given by a title

`web.TitleIcon(title, pack)` gives the id of the icon that a title calls for by itself, or `missing`:

- whole words, singular or plural, whatever the case and the accents: `Travaux`, `travail`. An accent counts where it makes another word: `Dé` is a die, `de` is nothing;
  `Thé` is tea, `The` is nothing;
- a small word gives no icon: articles, prepositions, pronouns, months, days (`Fin de mois`, `The end of May`);
- the word that carries the title wins: the first in French (`Contrat de travail` is a contract), the last of its group in English (`Team meeting` is a meeting, and so is
  `Meeting with the team`);
- a word that only says what kind of page it is, a list, a file, a report, gives way to the others: `Liste des ventes` is about sales, `Liste` alone is a list;
- words that an icon has together win over each of them: with `clé de voiture` among the words of a car, `Clé de voiture` is a car, and not a key;
- the words of an icon come before the name of another, and an icon without a word is given by no title;
- the language of a title is the one it has the most words of, the pack's first when two are even; the other is looked at next. These rules are known for `fr` and `en`; in
  another language every word counts, the first wins.

It depends on the title alone, never on who reads: two people see the same icon.

`web.TitleCame(title, pack)` says whether that is known, that a title gives none too: ask it first where a planet shown for a moment, before the icon,
would catch the eye.

## Said by your server

An app whose server knows the titles that its first screen shows can say their icons with them. The page then draws them in its first picture, and reads no
pack until a title is typed or icons are looked for.

On the server, `doc` reads the same files and finds the same icons, without any UI:

```cesia norun
use deps/www-celestial/ceres/src/doc
use std/sys

known = doc.ReadIcons(sys.Read("icons/two-tone.txt")!)                (* the text of Data of two-tone.js, kept in a file, read once *)
office = doc.ReadDrawings(sys.Read("icons/two-tone-office.txt")!)
ids = doc.IconsOf(["Meeting on Monday", "Untitled"], known)   (* ["calendar", missing] *)
drawn = doc.DrawingOf("calendar", known, office)              (* one text, to send *)
```

On the page, `web.GiveIcons(pack, titles = {}, icons = [])` takes what came: the icon of each title (`""` for none) and the drawings.

```cesia norun
web.GiveIcons(pack, titles = {"Meeting on Monday": "calendar", "Untitled": ""}, icons = [drawn])
```

A server that starts often reads an index instead of the pack, in a fifth of the time: write `doc.WriteIndex(known)` to a file when you make the pack, and read it with
`doc.ReadIndex(text)`, an Ok of the same `known` for `doc.IconOf`, `doc.IconsOf` and `doc.DrawingOf`.

What isn't given is read of the pack as before. Send each drawing once: a row that shows an icon already sent needs its id alone.

## A planet for the rest

`web.Planet(id, size = 20, tint = missing, colors = missing, label = "")` draws the planet of an id, a number or a text: its form, its colour and its tilt come from the
id, always the same, on every machine and in every version. It needs no pack. `web.PlanetOf(id)` says it, `{Form, Tint, Tilt}`, `Form` one of `web.PlanetForms`; `web.Planet` takes such
a planet too, so that one can be chosen.

```cesia norun
use std/value

defn mark(row)
  icon = web.TitleIcon(row.Title, pack)
  if value.IsSome(icon) web.TwoTone(icon, pack) else web.Planet(row.Id) end
end
```

## Your own pack

A file of a pack is a JavaScript module whose `Data` is a text, a line each, its fields between tabs:

```text
lang	en	fr
tint	orange	c2541a	f8c9a8
theme	office	Office	Bureau
i	calendar	blue	Calendar	meeting|calendar	Agenda	réunion|agenda
```

An `i` line is an icon of the theme before it: its id, its tint, then in each language its name and its words. The drawings are lines of an id and its parts, each a tone, `a` the dark one or `b` the
light one, then the data of an SVG path in a square of 20 units, painted in order:

```text
calendar	bM4 4H16V18H4Z	aM4 4H16V8H4Z
```

A file whose name isn't plain (letters, digits, `.`, `-` and `_`) or that can't be had leaves its icons empty, and nothing else stops.
