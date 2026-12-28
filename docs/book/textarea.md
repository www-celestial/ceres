# TextArea

A field of many lines: a note, an address, the text of a message. Its text breaks between words at its width, scrolls
inside its rows, and is edited as a field of a desktop's.

```cesia
use deps/www-celestial/ceres/src/doc
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/list
use std/math
use std/text
use std/value

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

`web.TextArea(v, label = "", rows = 4)` is bound to `v`, a signal of a text: typing changes it, and a change of it
shows. `label` names it for a screen reader, `placeholder` shows muted while it is empty, `rows` is its height in lines
and `width` its width; `most` is the most letters it takes; `readOnly = true` lets its text be chosen and copied, not
changed; `disabled` greys it out.

```cesia
notes = web.Signal("")
page = headless.Type("one", headless.ClickOn("Notes", one(web.TextArea(notes, label = "Notes", rows = 3))))
page = headless.Type("two", headless.Press("enter", page))
web.Get(notes) --> "one\ntwo"
page = headless.Press("z", page, ctrl = true)
web.Get(notes) --> "one\n"
```

Typing in a row is undone at once: Ctrl+Z took "two" away, and leaves the line that Enter began.

![The text area Notes of two lines, Call Ana about invoice 1017. and Send the reminder on Monday., in focus, its caret at the end.](images/elements-textarea-dark.png)

## Growing

`grows` lets the field grow with its text, as a message's does: it is as high as its text has lines, a long line
counting as the lines it breaks into, from `rows` (the least: a `grows` smaller than `rows` is `rows`) up to `grows`
lines, and past them its text scrolls as it does past `rows`. Without `grows` it is `rows` high, as before. What is
under the field moves with it.

```cesia
message = web.Signal("")
page = headless.Type("one", headless.ClickOn("Message", one(web.TextArea(message, label = "Message", rows = 1, grows = 8))))
page = headless.Type("two", headless.Press("enter", page, shift = true))
web.Get(message) --> "one\ntwo"
```

The field was one line high, and is two now.

## Keys

| Key | What it does |
|---|---|
| Left, Right | the caret a letter back, on; with Ctrl, a word |
| Up, Down | a line up, down, at the same place across |
| Home, End | the start, the end of the line; with Ctrl, of the text |
| Page Up, Page Down | what the field shows, up, down |
| Shift with any of these | stretches the selection |
| Ctrl+A | selects all of it |
| Ctrl+Z; Ctrl+Y or Ctrl+Shift+Z | undoes; does again |
| Ctrl+C, Ctrl+X, Ctrl+V | copies, cuts, pastes, by the system's clipboard |
| Tab | leaves the field (a tab is not typed in it, so that the keyboard never gets stuck) |

The mouse places the caret, drags a selection, chooses a word with a double click and a line with three.

A letter is what one sees as one: an emoji of several code points (❤️, 👍🏽, 👨‍👩‍👧, a flag) or a letter with its combining
accents is crossed, selected and deleted whole, and neither a click, nor the page's `selection`, nor a line too narrow
for a long run of emoji ever puts the caret inside it.

## Keys for the page

`keys` gives keys to the page, for a field that sends what it holds, as a message's: a dictionary of keys named as a
button's (`enter`, `up`, `down`, `escape`, `tab`, `"C-enter"`) to functions of the area's text. A function took its key
unless it gives `false`, and the area then does nothing more with it; a key that no function took does what the area
does. Shift+Enter always makes a new line, and each key with Shift is the area's. A page that takes Tab gives it back
(`false`) as soon as it needs it no more, so that the keyboard never gets stuck.

```cesia
draft = web.Signal("")
last = web.Signal("")
defn send(t)
  web.Set(last, t)
  web.Set(draft, "")
end
defn editLast()
  web.Set(draft, web.Get(last))
  true
end
page = one(web.TextArea(draft, label = "Message", keys = {enter: send, up: t -> t == "" and editLast()}))
page = headless.Type("See you", headless.ClickOn("Message", page))
page = headless.Type("Friday", headless.Press("enter", page, shift = true))
page = headless.Press("enter", page)
web.Get(last) --> "See you\nFriday"
web.Get(draft) --> ""
page = headless.Type("!", headless.Press("up", page))
web.Get(draft) --> "See you\nFriday!"
```

Enter sent the message, whatever `send` gave; Up, in the empty area, put it back to be edited, and with a text in the
area it gives `false` and the caret goes a line up. When the page sets the text, the caret stays before what changed,
follows its text after it, and goes after what was put where it was: at the end of a text emptied once sent, after a
word replaced by a mention, after a message put back to be edited.

## The selection and the focus, for the page

`selection` is a signal of `[from, to]`, the letters before each end of the selection: `to` at the caret, `from` at the
other end (`from == to`, the caret alone). The area sets it as its caret moves, and the page sets it to put the caret
or select, as a button that puts a pair of signs around the selection or an emoji at the caret does. Set with the
text, the selection given wins over where the caret would go with the text, and that change is one step that Ctrl+Z
undoes. A change of the text that the page makes without it (the area emptied once sent) is undone as before.

```cesia
draft = web.Signal("")
chosen = web.Signal([0, 0])
page = one(web.TextArea(draft, label = "Message", selection = chosen))
page = headless.Type("Call Ana", headless.ClickOn("Message", page))
page = headless.Press("left", page, shift = true, ctrl = true)
web.Get(chosen) --> [8, 5]
web.Set(draft, "Call *Ana*")
web.Set(chosen, [6, 9])
page = headless.Type("Bo", page)
web.Get(draft) --> "Call *Bo*"
page = headless.Press("z", headless.Press("z", page, ctrl = true), ctrl = true)
web.Get(draft) --> "Call Ana"
```

Ctrl+Shift+Left selected "Ana", from its end to its start; the page put a star at each end and kept "Ana" selected,
where "Bo" went. Ctrl+Z took "Bo" away, then the stars.

`focus` is a signal of anything: each change of it gives the area the focus, its caret at the end of its text, or at
the selection that the page set with it, as a Reply or an Edit button does. The value it has when the area first shows
gives none.

```cesia
note = web.Signal("See you")
wake = web.Signal(0)
page = one(web.Stack([web.TextArea(note, label = "Note", focus = wake), web.Button("Edit", () -> web.Set(wake, web.Get(wake) + 1))]))
page = headless.Type(" soon", headless.ClickOn("Edit", page))
web.Get(note) --> "See you soon"
```

A bar of buttons over the area, as Bold and Italic over a message, has to leave the focus in the area, where the
caret and the selection are: `keepFocus = true` on a `web.Button` or a `web.IconButton` makes its press run its function
and nothing else. The area keeps the focus, its caret and its selection, and in a browser the keyboard of a phone
stays open. Tab still reaches such a button, and Enter or Space then presses it.

```cesia
bolds = web.Signal(0)
note = web.Signal("See you")
page = one(web.Stack([web.TextArea(note, label = "Note"), web.IconButton("save", "Bold", () -> web.Set(bolds, web.Get(bolds) + 1), keepFocus = true)]))
page = headless.Type(" soon", headless.ClickOn("Bold", headless.Type("!", headless.ClickOn("Note", page))))
web.Get(note) --> "See you! soon"
web.Get(bolds) --> 1
```

Ctrl+I, as Ctrl+Z, goes to `keys` (`"C-i"`) before the browser's own action for it.

## Completions

`suggest(text, caret)` offers words as one types: it gives `missing`, or `{From, To, Options}`, a popup of
[`web.Command`](menu.md) under the line. Down and Up move in it, Enter or Tab puts the `insert` of the option in the place of the
letters from `From` to `To`, Escape closes it. When the words are still on their way from a server, give a function of
the completions: it runs again as a signal it read changes, and the popup opens by itself.

```cesia
people = web.Signal([])
to = web.Signal("")
named = (t, caret) -> () -> {From: 0, To: caret, Options: [web.Command(x, insert = x) for x in web.Get(people) if text.StartsWith(t, x)]}
page = headless.Settle(headless.Type("Bo", headless.ClickOn("To", one(web.TextArea(to, label = "To", rows = 1, suggest = named)))))
text.Contains("option", headless.Tree(page)) --> false
web.Set(people, ["Ana", "Bob", "Boris"])
page = headless.Settle(page)
text.Contains("option \"Boris\"", headless.Tree(page)) --> true
page = headless.Press("enter", headless.Press("down", page))
web.Get(to) --> "Boris"
```

"Bo" was typed before any name was there; the names came, the popup opened, Down went to Boris and Enter wrote it.

## Drawn in runs

`runs` is a function of the area's text that gives its runs, as a [text of runs](text.md) takes them: each a text or
`{Text, Font, Strike, Color}`, `Color` 0xRRGGBB or a role of the theme. The area draws each run in its face and its
color, and breaks its lines, places its caret and its selection, goes up and down and follows the mouse with the face
of each; its text stays the one typed. So a message's field shows `*bold*` in bold as one types, its stars pale:

```cesia
defn stars(s)
  parts = text.Split("*", s)
  k = value.Len(parts)
  out = []
  for i in 1..k
    if math.Mod(i, 2) == 1
      out = list.Append(parts[i], out)
    else if i < k
      out = list.Concat(out, [{Text: "*", Color: "Muted"}, {Text: parts[i], Font: "strong"}, {Text: "*", Color: "Muted"}])
    else
      out = list.Append("*$(parts[i])", out)
    end
  end
  out
end
draft = web.Signal("")
page = one(web.TextArea(draft, label = "Message", runs = stars))
page = headless.Type("Call *Ana* now", headless.ClickOn("Message", page))
web.Get(draft) --> "Call *Ana* now"
text.Contains("\"Ana\" 14 strong", headless.Draw(page)) --> true
```

The text between two stars is bold, the stars in the theme's Muted, a star without its pair as it is; the area holds
"Call *Ana* now", stars and all, which is what is sent, copied, undone and read by a screen reader. The function is
asked once for each text, never for a frame where the text stays: a long draft costs what its words do. Runs whose
texts put end to end are not the area's text are a mistake of the page, and the area draws its text plain.

## A title: no frame

`bare = true` draws the text alone: no edge, no fill, no ring around it, no room, the text from the box's own corner to
its whole width. The caret, whole even at the end of a full line, shows the focus. It is the title of a page, written
where it is read. With `runs`, the area's letters are those of the first run that `runs(" ")` gives, its `Size` and its `Font`: the placeholder is drawn in
them, and an empty line is as high as a full one, `lineHeight` times that size. On a phone too: a run with a `Size`
keeps it, where another field goes to 16 pixels.

```cesia
name = web.Signal("")
title = web.TextArea(name, label = "Title", placeholder = "Untitled", rows = 1, grows = 9, bare = true, lineHeight = 1.2,
  runs = s -> [{Text: s, Size: 40, Font: "strong"}])
page = one(title)
text.Contains("\"Untitled\" 40 strong", headless.Draw(page)) --> true
page = headless.Type("Visit at Atelier Brun", headless.ClickOn("Title", page))
web.Get(name) --> "Visit at Atelier Brun"
```

![The title Visit at Atelier Brun in letters of 40 bold, without a frame, its caret at its end, over a line of text.](images/elements-textarea-bare-dark.png)

### Enter goes to the text

Under a title, `web.Editor` holds the text of the page, a document of blocks. Its `focus` is a signal, as the area's:
each change of it gives the editor the focus, its caret at the start of its first text, scrolled into sight. Set by the
title's `enter`, it makes Enter go from the title to the text. The editor takes no focus as it first shows.

```cesia
name = web.Signal("")
into = web.Signal(0)
text1 = web.Signal(doc.New())
title = web.TextArea(name, label = "Title", rows = 1, bare = true, keys = {enter: t -> web.Set(into, web.Get(into) + 1)})
page = one(web.Stack([title, web.Editor(text1, "Page", "me", focus = into)]))
page = headless.Type("Visit", headless.ClickOn("Title", page))
page = headless.Type("At nine", headless.Press("enter", page))
[web.Get(name), doc.TextOf(web.Get(text1).Blocks[1])] --> ["Visit", "At nine"]
```

## Made again

The part of a page that holds a field may run again: a column folds, the window's width changes. The new widget on the
same signal takes the place of the old one: a `web.TextArea` and a `web.Editor` keep the caret, the selection and what
Ctrl+Z undoes, a `web.Input` its caret, and the one that had the focus keeps it. A field on another signal is another
field, and starts anew.

## In a browser

A real `<textarea>` of the hidden DOM, under the canvas, holds the text and the selection: the browser types in it, an
IME composes Chinese or Japanese there with its own window of candidates, the browser's spelling, autofill and
dictation work, and a screen reader reads it as any field. The page draws what the element holds, and the element
follows what the page changes; when it takes the focus, from a click or from `focus`, it takes the page's selection
with it. An area drawn in runs doesn't show the element's own selection, in one face: the page draws its own, under the
letters in theirs.

## What a screen reader hears

A node `textbox` with `aria-multiline`, named by `label`, its value the text, its selection the element's own.

## Sources

It is edited over its own drawing as the editor of VS Code, [Monaco](https://github.com/microsoft/monaco-editor)
(MIT), is: a hidden `<textarea>` takes the typing and the composition of an IME; its edits are undone in groups as the
history of [CodeMirror 6](https://codemirror.net) (MIT) groups them, the typing of a row in one.
