# Menu and ContextMenu

A menu holds the actions of a part of the page that don't each deserve a button in sight: the File menu of an editor,
the actions of a row. A context menu is the same menu, opened where the right button is pressed.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

`web.Menu(label, items)` is a button that opens its items under it: `web.MenuItem(label, onPick)`, `web.Submenu(label,
items)` and `web.Divider()`. An item's `key`, as "C-o" for a `web.Button`, shows at its right and chooses it from
anywhere in the page; `icon` stands before its label; `disabled` greys it out; `checked`, a signal or a function of true
or false, shows a mark before it, and `onPick` then turns what it stands for. `web.ContextMenu(item, items)` gives the
region `item` a menu that opens where the right button is pressed in it, or under the widget in focus with the key Menu
or Shift+F10.

```cesia
bold = web.Signal(false)
picked = web.Signal("")
page = one(web.Menu("File", [web.MenuItem("Open", () -> web.Set(picked, "open"), key = "C-o"), web.MenuItem("Bold", () -> web.Set(bold, not web.Get(bold)), checked = bold),
  web.Submenu("Export", [web.MenuItem("PDF", () -> web.Set(picked, "pdf"))])]))
page = headless.Press("enter", headless.Press("down", headless.ClickOn("File", page)))
web.Get(bold) --> true
page = headless.Press("enter", headless.Press("right", headless.Press("end", headless.ClickOn("File", page))))
web.Get(picked) --> "pdf"
```

The press on File opened the menu with the focus on Open; Down went to Bold, Enter chose it and closed the menu. End
went to Export, the last item, Right opened its submenu at PDF.

![The menu File open under its button: Open with its icon and its key Ctrl O, Bold checked, Export with an arrow, its submenu open at its right with PDF and CSV, a line, then Delete greyed out.](images/elements-menu-dark.png)

## A menu drawn as any widget

`web.Menu(label, items, face = widget)` draws the button as that widget alone, in place of its label, its icon and its
chevron: the account menu of an app drawn as the person's round face. `label` stays the button's name for a screen
reader; the button is one stop of Tab, a press, Enter, Space or Down opens the menu, and Escape gives the focus back to
the button, as any menu's. When the keyboard brings the focus there, a ring goes round the face, at its radius.
`web.Button(label, onClick, face = widget)` takes a face the same way ([Button](widgets.md#button)); here the face is a
`web.Avatar`, the person's initials on a circle of one of the theme's colors.

```cesia
use std/text

face = web.Avatar("Ana Dubois", size = 32)
page = one(web.Menu("Ana · Atelier Dubois", [web.MenuItem("Display", () -> missing), web.MenuItem("Sign out", () -> missing)], face = face))
text.Contains("button \"Ana · Atelier Dubois\"", headless.Tree(page)) --> true
page = headless.Press("enter", headless.Press("tab", page))
text.Contains("menuitem \"Display\" focused", headless.Tree(page)) --> true
```

## An item that throws away, a width, a foot

`web.MenuItem(…, tone = "Danger")` draws the label and the icon of an item in a role of the theme: the color warns the
eye, the words must say it to everyone. `web.MenuItem(…, note = "4.2 MB")` puts a short
text, a signal or a function of one, at the right of an item, muted: the size of what it downloads. `web.Menu(…, width = 272)` gives the menu a width of its own, as a
column of menus that must line up, where a label too long is cut; `foot` says something about the thing under the items,
muted, under a line, on as many lines as it needs. It is a text, a signal or a function of one, the keys pass it by, and
a screen reader reads it as the menu's description. `web.ContextMenu` takes the same `width` and `foot`.

The items of a `web.Menu` may be a function that gives them, read each time it opens: `web.Menu("Actions", () ->
actionsOf(page))` shows what can be done then, and makes nothing while it is closed (the keys of such items work only
while the menu is open). `open`, a signal, is true while the menu shows: the page draws the row it belongs to as held.

```cesia
thrown = web.Signal(false)
row = web.Menu("Actions", [web.MenuItem("Rename", () -> missing, icon = "pencil"), web.Divider(),
  web.MenuItem("Move to the trash", () -> web.Set(thrown, true), icon = "trash", tone = "Danger")], width = 272, foot = "Last changed by Ana, today at 10:12")
page = headless.ClickOn("Actions", one(row))
text.Contains("Last changed by Ana", headless.Draw(page)) --> true
page = headless.Press("enter", headless.Press("end", page))
web.Get(thrown) --> true
```

![The menu Actions open: Rename with a pencil, a line, Move to the trash with its icon, both in red, then a line and under it, in small muted letters, Last changed by Ana, today at 10:12.](images/elements-menu-foot-dark.png)

## A setting turned on and off

`web.MenuItem(…, checked = on, switch = true)` draws `checked` as a switch at the right of the item, in place of the
mark before it: for a setting that takes effect at once, as the width of a page.

```cesia
wide = web.Signal(false)
page = one(web.Menu("Page", [web.MenuItem("Full width", () -> web.Set(wide, not web.Get(wide)), checked = wide, switch = true)]))
page = headless.Press("enter", headless.ClickOn("Page", page))
web.Get(wide) --> true
```

![The menu Page open: Rename, then a line, then Full width with its switch on at the right.](images/elements-menu-switch-light.png)

A list of people, a form, anything that isn't a list of actions goes in a [popover](popover.md) instead.

## Keys

As the [ARIA Authoring Practices' menu button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) says:

| Key | What it does |
|---|---|
| Enter, Space, Down on the button | opens the menu, the focus on its first item |
| Down, Up | the next, the last item, around, past the lines and the greyed ones |
| Home, End | the first, the last item |
| Right | opens a submenu, the focus on its first item |
| Left | closes a submenu, back to its item |
| Enter, Space | chooses the item, or opens its submenu |
| a letter | the next item that starts with the letters typed |
| Escape | closes the menu, the focus back on its button |
| Tab | closes the menu and goes on |

The mouse opens a submenu by resting on its item, and the menu stays open while it travels to it.

## What a screen reader hears

The button is a `button` with `aria-haspopup` and `aria-expanded`; the menu a `menu`, its items `menuitem`,
`menuitemcheckbox` with `aria-checked` for a checked one, a submenu's item with `aria-haspopup`.

## Sources

Its keys and its roles are those of the ARIA Authoring Practices' [Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) and
[Menu and Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) patterns, and it behaves as the DropdownMenu and the ContextMenu of [Radix UI](https://www.radix-ui.com/primitives) (MIT):
letters typed find an item, Right opens a submenu and Left closes it, Tab closes the menu.
