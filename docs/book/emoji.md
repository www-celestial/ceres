# EmojiButton and Emojis

A button that opens a panel of emoji, for a message's composer: a search field, the ones picked lately, a tab for each
group and a grid. The page gets the emoji picked and puts them where it wants.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/value

picked = web.Signal("")
recent = web.Signal([])
button = web.EmojiButton(e -> web.Set(picked, e), recent = recent, lang = "fr")
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([button], pad = 10))]), width = 600, height = 400)
page = headless.ClickOn("Emoji", page)
page = headless.Press("enter", headless.Type("pouce", page))
web.Get(picked) --> "👍"
web.Get(recent) --> ["👍"]
```

A click on the button opened the panel under it, the focus in its search field. "pouce" was typed, and Enter picked
the first emoji found, 👍: `onPick` got it, the panel closed, the focus came back to the button, and `recent` holds it.

![The panel under its button: the field holding coeur, the nine tabs of the groups, and the hearts found, the second
lit, its name under the grid, cœur avec ruban.](images/emoji-picker-dark.png)

![The same panel in the light theme.](images/emoji-picker-light.png)

## The button

`web.EmojiButton(onPick, label = "Emoji", recent = missing, lang = "en")`:

- `onPick(emoji)` runs with the emoji picked, a text (`❤️`, whole, with its selector); the panel is closed by then and
  the focus is on the button. The page puts the emoji in its text and the focus where it wants: a composer puts it in
  its `web.TextArea` at the caret (`selection` and `focus` of the area say where).
- `label` is what a screen reader says of the button and what its tip says; the panel is a dialog of that name.
- `recent` is a signal of a list of emoji that the page keeps where it wants (in the browser's storage, on its
  server). Each emoji picked goes first in it, once, 16 at most, and shows as a row *Recent* over the groups. Without
  `recent`, there is no such row.
- `lang` is the language of the names that the search finds, `"en"` or `"fr"` (any other is `"en"`).

The button is an icon button, a smile. The panel opens under it, or over it when there is no room under; Enter, Space
or Down open it from the keyboard. Its texts (*Search emoji*, *Recent*, the names of the groups, *No emoji found*) are
English and go through the app's `say`, as the other texts of Ceres do.

## The keys

| Key | What it does |
|---|---|
| a letter | types in the search; typed while the grid has the focus, it goes to the search |
| Enter, in the search | picks the first emoji found |
| Down, in the search | goes into the grid, on its first emoji |
| the arrows, in the grid | move the emoji active; Up from the first row goes back to the search; Home, End, Page Up and Page Down go further |
| Enter or Space, in the grid | picks the emoji active |
| Left, Right, on the tabs | choose the group before or after; Home and End the first and the last |
| Tab, Shift+Tab | go around the field, the tabs and the grid |
| Escape, or a press outside | closes the panel and picks nothing |

A click on an emoji picks it, and a screen reader hears the grid as a list of options named by the emoji's name (*grinning face*). The
emoji are drawn in their colors on every back-end. Only the rows in sight are drawn, so a panel opens as fast with all
the emoji as with a few.

## The search

It finds by the names and the keywords of the language `lang`, whatever the case and the accents: in French, `coeur`
and `COEUR` find the *cœur rouge* and its relatives. The names that start with what was typed come first, then those
where a word does, then the keywords; among equals, the emoji Unicode has had longest, in Unicode's order. Several
words must all be found.

## Emojis

`web.Emojis(lang = "en")` is the list that the panel reads, a signal of `{Emoji, Name, Words, Group}` (`Group` one of
`"smileys"`, `"people"`, `"nature"`, `"food"`, `"travel"`, `"activities"`, `"objects"`, `"symbols"`, `"flags"`), in
Unicode's order, without the tones of skin. It is `[]` until the file of its language came; the first call asks for it.
A page uses it for a suggestion of emoji as one types `:coeur`, for instance.

```cesia
use std/list
use std/value

list.FindFirst(r -> r.Emoji == "❤️", web.Get(web.Emojis("fr"))).Name --> "cœur rouge"
```

## How a page gets the data

The names and keywords are in a file for each language, `web/emoji-en.js` and `web/emoji-fr.js` (about 100 and 120 kB,
a third of that over the wire once compressed). A page that never asks for emoji, that is that has no `web.EmojiButton`
and calls no `web.Emojis`, never fetches them, and draws and behaves as it did.

- In a browser, `web/plus.js` imports the file of the language the first time it is asked: on the first press of the
  button, which opens the panel when the file came. `cesia build --target wasm` puts both files beside the page, as it
  puts `icons.js`; serve them from the same folder.
- With the headless back-end (`headless.Open`) and in a window of SDL3 (`sdl.Run`, `sdl.Shot`), the same file is read
  from disk, from `web/` or from `deps/www-celestial/ceres/web/` in a project that takes Ceres. A program may read
  only what `cesia.toml` allows it: add `read=web`, or `read=deps/www-celestial/ceres/web`, to the `allow` of the
  `[test]` or of the task. When it can't read the file, the list stays empty and the panel doesn't open, the reason
  printed.

## The licence of the data

The emoji, their names and their keywords come from [emojibase-data](https://github.com/milesj/emojibase) 18.0.0
(MIT, © Miles Johnson), whose names and keywords are those of [Unicode CLDR](https://cldr.unicode.org) (Unicode
License v3). `tools/emoji.sh` makes the two files again from that package, fetched with `npm pack` at a pinned version
and checked against its sum: it keeps the nine groups, drops the tones of skin, the components and the emoji after
Emoji 15.1 (a system's fonts that don't know a newer one draw a box), and writes the MIT notice at the head of each
file. To take another version, change the version and the sum in the script and run it.
