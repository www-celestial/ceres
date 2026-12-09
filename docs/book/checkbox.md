# Checkbox and Switch

A box to check says yes or no to one thing, a choice that a button or a form will act on later; a switch turns a
setting that takes effect at once, as the dark mode. Both are bound to a signal, which a click, Space or (for a switch)
Enter turns.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

(* A page of one widget, opened in a window of 600 by 300 pixels. *)
one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

## Checkbox

`web.Checkbox(v, label)` is bound to `v`, a signal of `true`, `false` or `"mixed"`: mixed when some of what it stands
for are checked and others not, as the box over the rows of a list. A click checks it or clears it; a mixed box
becomes checked. `note` puts a line under its label, muted, which a screen reader reads as its description;
`disabled`, true or a signal of it, greys it out, and it takes neither the mouse nor the focus.

```cesia
remember = web.Signal(false)
page = one(web.Checkbox(remember, "Remember me", note = "On this computer only"))
page = headless.ClickOn("Remember me", page)
web.Get(remember) --> true
page = headless.Press("space", page)
web.Get(remember) --> false
```

The whole row takes the mouse and a finger, the box and its label, 24 pixels high at least (WCAG 2.2, 2.5.8), though
the box is drawn 16 pixels wide.

![Three boxes to check on a dark page: Remember me checked, with the note On this computer only under it; All rows mixed, a dash in its box; Locked greyed out.](images/elements-checkbox-dark.png)

## Switch

`web.Switch(v, label)` is bound to a signal of `true` or `false`; a click, Space or Enter turns it. The rest is as for
a box to check.

```cesia
dark = web.Signal(true)
page = headless.Press("enter", headless.ClickOn("Dark mode", one(web.Switch(dark, "Dark mode"))))
web.Get(dark) --> true
```

The click turned it off, and Enter on again.

![Two switches on a light page: Dark mode on, its thumb at the right on the accent's color; Send a weekly summary off, with its note Mondays, 8:00.](images/elements-switch-light.png)

## Keys

| Key | Checkbox | Switch |
|---|---|---|
| Tab, Shift+Tab | takes the focus, leaves it | takes the focus, leaves it |
| Space | checks or clears | turns |
| Enter | (the form's own action) | turns |

## What a screen reader hears

A checkbox is a node of the role `checkbox`, its `aria-checked` `true`, `false` or `mixed`; a switch is of the role
`switch`, its `aria-checked` `true` or `false`. Its name is its label, its description its note, and `aria-disabled`
says that it is greyed out. In a browser, each is an element of the hidden DOM that the screen reader can click.

```cesia
headless.Tree(one(web.Checkbox(web.Signal("mixed"), "All rows"))) -->
```

## Beside HTML and Flutter

`<input type=checkbox>` is the same element, and `indeterminate` its mixed state, which only a script can set; a
switch is `<input type=checkbox switch>` in Safari alone, a styled checkbox with `role=switch` elsewhere. Flutter's
Material `Checkbox` and `Switch` are the same widgets, with `tristate` for the mixed state.

Its keys and its roles are those of the ARIA Authoring Practices' [Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) and
[Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) patterns, and it behaves as the Checkbox and the Switch of [Radix UI](https://www.radix-ui.com/primitives) (MIT): Enter never checks a
box, as ARIA asks, and a switch, a button, turns with Space or Enter.
