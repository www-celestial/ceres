# TextArea

A field of many lines: a note, an address, the text of a message. Its text breaks between words at its width, scrolls
inside its rows, and is edited as a field of a desktop's.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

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

## In a browser

A real `<textarea>` of the hidden DOM, under the canvas, holds the text and the selection: the browser types in it, an
IME composes Chinese or Japanese there with its own window of candidates, the browser's spelling, autofill and
dictation work, and a screen reader reads it as any field. The page draws what the element holds, and the element
follows what the page changes.

## What a screen reader hears

A node `textbox` with `aria-multiline`, named by `label`, its value the text, its selection the element's own.

## Beside HTML and Flutter

`<textarea>` is the same field, with the browser's own look; its height doesn't follow its text without a script.
Flutter's `TextField` with `maxLines` is the same, its IME through the browser's input as here.

It is edited over its own drawing as the editor of VS Code, [Monaco](https://github.com/microsoft/monaco-editor)
(MIT), is: a hidden `<textarea>` takes the typing and the composition of an IME; its edits are undone in groups as the
history of [CodeMirror 6](https://codemirror.net) (MIT) groups them, the typing of a row in one.
