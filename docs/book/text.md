# Text of runs

A text in several faces, as the body of a message: a day in bold, a file in italics, an old price struck, a reference
in the face of code, a name in a color of its own. `web.Text` takes a list of runs and lays them out as one text.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/dict

(* The plain theme without its band of keys, and a page of one widget in a column of width pixels. *)
quiet = dict.Put("Keys", false, web.Theme)
one(w, width) = headless.Open(web.App([web.Route("/", _ -> web.Stack([w], width = width))], theme = quiet),
  width = 400, height = 120)
```

## Runs

Each run is a text, or `{Text, Font, Strike, Color}`: `Font` one of the four faces, `"body"`, `"strong"` (bold),
`"italic"` and `"code"`; `Strike = true` draws a line through its words; `Color` is its own, `0xRRGGBB` or a role of
the theme, as `"Accent"`. What a run doesn't say is the text's own: the `font` and the `color` given to `web.Text`, at
its `size`. A signal or a function may give the list, as they give a plain text, and the text is drawn again as it
changes.

```cesia
message = ["Rendez-vous ", {Text: "jeudi", Font: "strong"}, " à 10 h avec le ", {Text: "dossier", Font: "italic"}, " — ",
  {Text: "ancien prix", Strike: true}, " ", {Text: "D-104", Font: "code"}, " ", {Text: "@Marc", Color: 0x4f8cff}]
page = one(web.Text(message), 120)
headless.Draw(page) -->
```

On the headless back-end a character is 7 pixels wide and a line 21 high, so the places can be checked by hand: the
first line holds 17 characters, "Rendez-vous " in the body's face and "jeudi" in bold after it.

## Broken between words

The text breaks between words at the width it is given, across its runs: a line holds the parts of several runs, and a
run breaks where its words do, each part drawn in its run's face. A struck run has a line through its part on each
line. A word is what lies between two spaces, whatever runs it spans: "gro" in bold then "s" is one word, which goes to
the next line whole, never "un gro" there and "s" on the next one.

```cesia
headless.Draw(one(web.Text(["un ", {Text: "gro", Font: "strong"}, "s mot"]), 42)) -->
```

Each word is measured once to break the lines, and each part of a run on a line once to place it: a text of many runs,
as a long message, costs what its characters do. A plain text, one given a value rather than a list, is laid out and
drawn as before.

A plain text's word wider than its width, as a long address, is broken at the width between two of its letters (an
emoji, a flag, a letter and its accent stay whole), as CSS's `overflow-wrap: anywhere` does: it never passes its box
nor the window. A width that holds not even one letter (a column that closes) breaks no word.

```cesia
headless.Draw(one(web.Text("https://exemple.fr/agenda"), 84)) -->
```

## Written right to left

A paragraph whose first strong letter is of a script written right to left (Hebrew, Arabic, Syriac, Thaana, N'Ko...)
is laid out and drawn from the right: each of its lines at the right of its box, and its box at the right of its stack
where a paragraph written left to right sits at the left. Digits, spaces and signs before that letter don't count:
"123 שלום" is right to left, "Bonjour שלום" left to right. This is the Unicode Bidirectional Algorithm's way of finding
a paragraph's direction (its rules P2 and P3); the browser draws each line with its own engine, which orders the
letters and joins those of Arabic. A text of runs puts its first run at the right, and `web.TextArea` writes from the
right too, its caret, its selection and the mouse mirrored. The hidden DOM's texts and fields say `dir="auto"`, so a
screen reader reads each in its own direction.

```cesia
headless.Draw(one(web.Text("مرحبا بكم"), 120)) -->
```

![Arabic and Hebrew paragraphs at the right of their column, a Latin one at its left, a text area holding Arabic written from its right, and a long address broken at its column's edge.](images/text-bidi.png)

## Heard by a screen reader

A text of runs is one node of the semantics tree, its runs' texts joined, over the whole text, as a plain text is.

```cesia
headless.Tree(page) -->
```

## The italic face

`"italic"` is a face of every back-end, for a plain text too, as `web.Text("dossier", font = "italic")`: in a browser,
the italic of the system's font (`italic system-ui`); in a window of SDL3, Adwaita Sans Italic, the italic of the
body's Adwaita Sans, under the SIL Open Font License as it is; on the headless back-end, a character as wide as in the
other faces, and `italic` after the size of its text in the draw list.
