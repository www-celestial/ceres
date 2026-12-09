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

## Beside HTML and Flutter

HTML has no menu: `<select>` chooses a value, and the `popover` attribute shows a box but leaves the keys to a script.
Each app writes its menus, or takes a library's. Flutter's Material `MenuAnchor` with `MenuItemButton` and
`SubmenuButton` is this menu.

Its keys and its roles are those of the ARIA Authoring Practices' [Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) and
[Menu and Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) patterns, and it behaves as the DropdownMenu and the ContextMenu of [Radix UI](https://www.radix-ui.com/primitives) (MIT):
letters typed find an item, Right opens a submenu and Left closes it, Tab closes the menu.
