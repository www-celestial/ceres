# RadioGroup

One choice among a few, each in sight with its round mark: the size of a shirt, the way an invoice is sent. Among
more than five or six, a [Select](widgets.md#select) takes less room.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

`web.RadioGroup(v, options, key, label)` is bound to `v`, a signal that holds the key of the chosen option, or
`missing`: `options` is a list or a signal of one, `key(o)` gives the key of an option and `label(o)` its text, as for
`web.Select`. `name` names the group for a screen reader; `row = true` puts the options side by side, on the next line
when they don't fit; `note(o)` puts a muted line under an option's text.

```cesia
size = web.Signal("M")
page = one(web.RadioGroup(size, ["S", "M", "L"], o -> o, o -> "Size $o", name = "Size"))
page = headless.ClickOn("Size S", page)
web.Get(size) --> "S"
page = headless.Press("down", page)
web.Get(size) --> "M"
page = headless.Press("up", headless.Press("up", page))
web.Get(size) --> "L"
```

The arrows go around: Up from the first option chooses the last.

![The group Size: S, M and L, L chosen, its round mark filled with the accent's color, the focus ring around it.](images/elements-radio-dark.png)

## Keys

The group takes the focus once, at its chosen option (at its first when none is): Tab goes past the others, as the
[ARIA Authoring Practices' radio group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) says.

| Key | What it does |
|---|---|
| Tab, Shift+Tab | into the group, at its choice; out of it |
| Down, Right | chooses the next option, the first after the last |
| Up, Left | chooses the option before, the last before the first |
| Space | chooses the option in focus |

## What a screen reader hears

A node `radiogroup` named by `name`, and in it a node `radio` for each option, `aria-checked` on the chosen one: the
screen reader says "Size M, radio button, checked, 2 of 3".

```cesia
headless.Tree(one(web.RadioGroup(web.Signal("M"), ["S", "M", "L"], o -> o, o -> "Size $o", name = "Size"))) -->
```

## Beside HTML and Flutter

`<input type=radio name=size>` in a `<fieldset>` does the same, and the browser moves the choice with the arrows.
Flutter's Material `Radio` and `RadioListTile`, in a `RadioGroup` that holds the value as `v` does here, are the same.

Its keys and its roles are those of the ARIA Authoring Practices' [Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) pattern, and it
behaves as the RadioGroup of [Radix UI](https://www.radix-ui.com/primitives) (MIT): the arrows move the choice and go around the ends, and Tab enters the group
at its choice.
