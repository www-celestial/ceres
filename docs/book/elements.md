# Elements of a web app

The elements that a web app takes from HTML, each drawn by Ceres and complete on every platform: from the mouse, the
keyboard, a finger and a screen reader, in the dark and the light theme, on a phone and on a desktop. Each has its own
page, with a page that uses it, the keys it takes and what a screen reader hears.

| Element | Ceres | Page |
|---|---|---|
| a box to check | `web.Checkbox` | [Checkbox and Switch](checkbox.md) |
| a switch | `web.Switch` | [Checkbox and Switch](checkbox.md) |
| one choice among a few | `web.RadioGroup` | [RadioGroup](radio.md) |
| a value, a range | `web.Slider`, `web.Range` | [Slider and Range](slider.md) |
| how far a task is | `web.Progress`, `web.Spinner` | [Progress and Spinner](progress.md) |
| text of many lines | `web.TextArea` | [TextArea](textarea.md) |
| a dialog | `web.Dialog` | [Dialog](dialog.md) |
| a menu, a context menu | `web.Menu`, `web.ContextMenu` | [Menu and ContextMenu](menu.md) |
| widgets on a card under a button | `web.Popover` | [Popover](popover.md) |
| small things to choose among | `web.Cells` | [Cells](cells.md) |
| a word of what just happened | `web.Toast`, `web.Toasts` | [Toast](toast.md) |
| a tip | `web.Tooltip` | [Tooltip](tooltip.md) |
| a data grid | `web.Grid` | [Grid](grid.md) |
| files sent | `web.Upload` | [Upload](upload.md) |
| a picture | `web.Image` | [Image](image.md) |
| a picture in a page, sized, cut, captioned | `web.Figure`, `web.Lightbox` | [Figure](figure.md) |
| files on cards, dropped, sent | `web.FileCard`, `web.Files`, `web.Send` | [Files](files.md) |
| the picture across the top of a page | `web.Cover` | [Cover](cover.md) |
| a video, a sound | `web.Video`, `web.Audio` | [Video and Audio](player.md) |
| a PDF | `web.Pdf` | [Pdf](pdf.md) |
| another site, a link on a card | `web.Embed`, `web.Bookmark` | [Embed and Bookmark](embed.md) |
| text to copy | `web.Selectable` | [Selectable](selectable.md) |
| a search as one types | `web.SearchBox` | [SearchBox](searchbox.md) |
| a panel of emoji to pick from | `web.EmojiButton`, `web.Emojis` | [EmojiButton](emoji.md) |
| hundreds of icons in two tones, brought as data | `web.IconPack`, `web.TwoTone` | [IconPack](icons.md) |
| things that hold others | `web.Tree`, `web.Item` | [Tree](tree.md) |
| a document of blocks | `web.Editor` | [Editor](editor.md) |
| messages, a conversation live | `web.Chat`, `web.Screen` | [Chat](chat.md) |

## What each one does

- **The keyboard**: each takes the focus with Tab (a group of radios once, at its choice) and works from the keys that
  the [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) give its role; the focus shows as a ring of 2
  pixels in the accent's color when the keyboard moved it, and not after a click, as a browser's `:focus-visible`.
- **A screen reader**: each is a node of the semantics tree with its ARIA role, name, value and state, which the
  hidden DOM of the browser gives to the screen reader (NVDA, JAWS, VoiceOver, Orca) as real elements: `checkbox`
  with `aria-checked`, `radio` with its place in its group (`aria-posinset` and `aria-setsize`), `slider` with
  `aria-valuenow` and `aria-valuetext`, `dialog` with `aria-modal`, `grid` with `aria-rowcount` and the `aria-rowindex`
  of each row in sight. [Back-ends](backends.md) says how.
- **A finger**: a tap is a click, a drag scrolls, and the zone that takes a finger is 24 pixels at least (WCAG 2.2,
  2.5.8), even where the drawing is smaller, as a box to check of 16.
- **Dark and light**: each takes its colors from the theme, `web.Dark`, `web.Light` or the plain one, and
  `web.System()` follows the system's setting as it changes. Every pair of a text and its background is 4.5:1 at least
  and every edge that a person must see 3:1 (WCAG 2.2 AA, 1.4.3 and 1.4.11), which `headless.Contrasts` checks, on
  every surface of the look: the page of a web app (the ground of `web.Shell`), a panel, a card, a dialog, and the
  bare page of `web.Light` or `web.Dark`, its *desk*, the gap between the panels of a desktop tool.
- **Less motion**: with the system's setting of less motion (`prefers-reduced-motion`), nothing slides or turns: a
  spinner stands still, a progress without its value shows a still stripe.
- **Zero cost when unused**: the elements are the *kit* of `src/web/plus.ce`, loaded by the first of them that a page
  mounts. A page that has none pays nothing for them, in size or in time: its module holds none of their code, and
  no frame looks for them.

## Built on

Each element takes its keys and its roles from a pattern of the ARIA Authoring Practices Guide (W3C), and its behaviour
from a library of the web whose code is open; its page says more.

| Element | Keys and roles | Behaviour |
|---|---|---|
| Checkbox, Switch | [Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/), [Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) | Radix UI's Checkbox, Switch (MIT) |
| RadioGroup | [Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) | Radix UI's RadioGroup (MIT) |
| Slider, Range | [Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/), [Slider (Multi-Thumb)](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/) | Radix UI's Slider (MIT) |
| Progress, Spinner | WAI-ARIA's `progressbar` | Radix UI's Progress (MIT) |
| TextArea | WAI-ARIA's `textbox`, `aria-multiline` | Monaco's hidden `<textarea>`, CodeMirror 6's history (MIT) |
| Dialog | [Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | Radix UI's Dialog (MIT) |
| Menu, ContextMenu | [Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/), [Menu and Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) | Radix UI's DropdownMenu, ContextMenu (MIT) |
| Tooltip | [Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) | Radix UI's Tooltip (MIT) |
| Grid | [Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/), its data grid | Glide Data Grid (MIT) |
| Upload | WAI-ARIA's `button`, `progressbar` | react-dropzone, Uppy's Dashboard (MIT), tus |
| Image | WAI-ARIA's `img` | HTML's `<picture>`, BlurHash (MIT) |
| Selectable | the browser's choice of text | Flutter's `SelectionArea` (BSD-3-Clause) |
| SearchBox | [Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/), its list autocomplete | Algolia's DocSearch, Radix UI's and Headless UI's comboboxes (MIT) |

The look is the theme's, `web.Dark` or `web.Light`, dense as a web app's page is: a box to check of 16 pixels in a row
of 24.

## Heard by a screen reader

Orca 51.1 (AT-SPI 2.62) with Firefox 160 on GNOME's Wayland compositor (mutter 51.1), on the gallery's pages, the keys
typed one by one. Orca spoke French, the system's language; its words are given here in English. On every page it
first says the page's title, *Ceres — the elements*, that the page holds one landmark (and one table, on the grid's),
and *main content*.

| Element | Keys | What Orca says |
|---|---|---|
| Checkbox | Tab, Space, Tab, Space, Tab | *Remember me, check box, checked*, then its note *On this computer only*; *not checked*; *All rows, check box, partially checked*; *checked*; *Remember me, check box, not checked* |
| Slider, Range | Tab, Right, Right, Tab, Left | *Volume, horizontal slider, 40 %*; *41 %*; *42 %*; *Price, panel, Price minimum, horizontal slider, 20 €, 25 percent*; *15 €* |
| Menu | Tab, Enter, Down, Down, Right, Escape, Escape | *File, collapsed button, opens a menu*; *File menu, Open, Ctrl+O*; *Bold, check menu item, checked*; *Export, collapsed, opens a menu*; *expanded, File menu, PDF*; *File menu, Export, collapsed, opens a menu*; *File, collapsed button, opens a menu* |
| Grid | Tab, Down, Down, Right, End | *Invoices, Number column header, F-1*; *F-2, row 3*; *F-3, row 4*; *Client column header, Garage Roux, column 2*; *Total column header, 123,50 EUR, column 3* |

The grid's rows count its row of titles: F-2 is row 3 of the table as a screen reader reads it, its header being row 1.

## Checked by axe-core

Each page of the gallery is checked by [axe-core](https://github.com/dequelabs/axe-core) in Chrome, for the rules of
WCAG 2.2 A and AA and the good practices: its hidden DOM as a screen reader finds it, a menu open and a tip shown on
theirs. `tools/webshot.sh` runs it beside the other tests of the browser and fails on a single violation; it fetches
axe-core from npm, its sum checked.

## Gallery

Each element in Chrome, dark and light, as `tools/docshots.sh` takes them, on the page of a web app (the ground of
`web.Shell`).

| | Dark | Light |
|---|---|---|
| Checkbox | ![Three boxes to check on a dark page: Remember me checked, with the note On this computer only under it; All rows mixed, a dash in its box; Locked greyed out.](images/elements-checkbox-dark.png) | ![The same boxes in the light theme.](images/elements-checkbox-light.png) |
| Switch | ![Two switches on a dark page: Dark mode on, its thumb at the right on the accent's color; Send a weekly summary off, with its note Mondays, 8:00.](images/elements-switch-dark.png) | ![The same switches in the light theme.](images/elements-switch-light.png) |
| RadioGroup | ![The group Size: S, M and L, L chosen, its round mark filled with the accent's color, the focus ring around it.](images/elements-radio-dark.png) | ![The same group in the light theme.](images/elements-radio-light.png) |
| Slider, Range | ![A slider Volume at 41 %, its value at its right, the focus ring around its thumb; under it the range Price from 20 € to 80 €, the track between its two thumbs in the accent's color.](images/elements-slider-dark.png) | ![The same slider and range in the light theme.](images/elements-slider-light.png) |
| Progress, Spinner | ![A bar Upload at 45 %, a bar Sync whose stripe moves, and a spinner Loading.](images/elements-progress-dark.png) | ![The same bars and spinner in the light theme.](images/elements-progress-light.png) |
| TextArea | ![The text area Notes of two lines, Call Ana about invoice 1017. and Send the reminder on Monday., in focus, its caret at the end.](images/elements-textarea-dark.png) | ![The same text area in the light theme.](images/elements-textarea-light.png) |
| Dialog | ![The dialog Rename the file over the dimmed page: its title, a close button at its top right, the field New name holding invoice-1017.pdf in focus, and the buttons Cancel and Rename at its foot.](images/elements-dialog-dark.png) | ![The same dialog in the light theme.](images/elements-dialog-light.png) |
| Menu | ![The menu File open under its button: Open with its icon and its key Ctrl O, Bold checked, Export with an arrow, its submenu open at its right with PDF and CSV, a line, then Delete greyed out.](images/elements-menu-dark.png) | ![The same menu in the light theme.](images/elements-menu-light.png) |
| Popover | ![The button Filters, and under it a card with the box Unpaid only checked and the button Clear.](images/elements-popover-dark.png) | ![The same card in the light theme.](images/elements-popover-light.png) |
| Cells | ![Under Color, six squares of color, the third ringed; under Emoji, a row of eight emoji.](images/elements-cells-dark.png) | ![The same cells in the light theme.](images/elements-cells-light.png) |
| Toast | ![At the foot of the page, Quotes moved to the trash and the button Undo, bold.](images/elements-toast-dark.png) | ![The same toast in the light theme.](images/elements-toast-light.png) |
| Tree, a row that moves | ![The row Notes held over the tree Team, the line where it would go, and the words Everybody will see it.](images/elements-tree-move-dark.png) | ![The same move in the light theme.](images/elements-tree-move-light.png) |
| Tooltip | ![The button Save, and under it its tip Save the file (Ctrl+S) on the color of a menu.](images/elements-tooltip-dark.png) | ![The same tip in the light theme.](images/elements-tooltip-light.png) |
| Grid | ![The grid Invoices of 100,000 rows: Number, Client and Total, the rows F-2 to F-4 chosen in the accent's color after Shift and Down twice, the focus on a cell of F-4.](images/elements-grid-dark.png) | ![The same grid in the light theme.](images/elements-grid-light.png) |
| Upload | ![The zone of an upload, its dashed edge, its icon, Drop files here or, and the button Choose files.](images/elements-upload-dark.png) | ![The same zone in the light theme.](images/elements-upload-light.png) |
| Image | ![A picture of blurred colors, 240 pixels wide, beside the same picture cut to a square of 120 with rounded corners.](images/elements-image-dark.png) | ![The same pictures on the light theme.](images/elements-image-light.png) |
| Selectable | ![Invoice 1017, Atelier Brun, due on 13 December and Total 1,240.00 €, a part of them chosen by a drag, lit in the accent's color.](images/elements-selectable-dark.png) | ![The same texts in the light theme.](images/elements-selectable-light.png) |
| SearchBox | ![The field holding brun, and under it four invoices found, the second lit, each with a line of its text whose word Brun is in bold; under them, 4 of 11.](images/elements-searchbox-dark.png) | ![The same search in the light theme.](images/elements-searchbox-light.png) |
