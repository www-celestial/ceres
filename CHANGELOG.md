# Changelog

## 0.2.8 (2027-01-02)

- `web.Editor`: a letter typed in a long text costs its own block and no more. The blocks before it and after it are taken from the last layout a whole run at a time, and what a screen reader hears of them no longer copies its list at each block
  (`tests/know-editor.test.ce`, which changes a page 150 times and compares it each time with the same page opened anew).
- A widget lifted by the keys (`web.Draggable`, `web.Kanban`) stays lifted when the page draws its list again meanwhile, as when someone else changes a card: an arrow key stopped the page there (`tests/know-dnd.test.ce`).
- `web.Editor`: « … » of the tools of a finger opens the menu of the line, which went as soon as it came (`tests/holding.test.ce`).
- In a browser, a file dragged over a page that the browser scrolls shows where it goes and is taken when it is dropped; the browser opened it in place of the page. A finger that cuts a picture there is where it is, too (`web/plus.js`, `tests/web/dropped.html`).
- In a browser, the ink of a letter past the start or the end of its text, such as the tail of a j, is drawn whole: it was cut there, and showed as a speck beside another text (`web/ceres.js`, `tests/web/tails.html`).
- In a browser, a file of icons that can't come (`web.IconPack`), without a network or while the app starts again, is asked for again a little later and as soon as the network is back: its icons were missing for as long as the page lived (`web/plus.js`, `tests/web/late.html`).

## 0.2.7 (2027-01-02)

- `web.Editor(..., emoji = true)` asks `suggest(":", q)` for the word typed after « : », as it does for « @ »; `web.FindEmojis(q)` gives its emojis. `web.EmojiToned(e, tone)` gives an emoji its color of skin, and the emojis go up to Emoji 17.0; those that the
  system can't draw are left out (`tests/emoji-find.test.ce`, `tests/know-editor.test.ce`).
- `web.FocusAt(p)` says in which zone the focus is and what holds it, for a line that tells the keys of where one is (`tests/zone.test.ce`).
- `web.SearchBox(..., aside = widget, lit = signal, also = f)`: what one sees of the hit active before opening it, at the right of the hits; Tab goes there, and Ctrl Enter does `also(hit)` (`tests/searchbox.test.ce`).
- `web.Notes(d, keys, place, item)`: notes in the margin of a `web.Editor`, each at the height of the words it is about, none over another, following the text as it is written (`tests/notes.test.ce`).
- `web.Hold()` has `Seen`, the first block in sight of the text it holds, for contents that say where one is; the `show` of a `web.Editor` takes `Top: true`, which brings a block near the top. The wheel over a layer that lies on a `web.Scroll` scrolls it.
- `web.Hints(..., look, room, note, way)`: a panel on a ground of its own that leaves the page in sight, its acts in columns by their `Group`; `way` tells the page which letters to write on its buttons (`tests/hints.test.ce`).
- `web.Scroll(..., page = ground)`: what the window is for, the text or the table that one reads, is scrolled by the browser itself, as the page of a
  `web.Shell` is, and draws nothing again but what comes in sight, however much it holds; so is a `soft` one, whose fades the browser shows
  (`tests/native.test.ce`, `tests/notes.test.ce`).
- Faster where there is much: a letter typed in a long text lays out its block alone and says again only the nodes that changed
  (`tests/notes.test.ce`); what is under the mouse is looked up once for all the `web.Hovered` of a page; a row lit in a long page no longer
  copies the page's bytes at each box that holds it.
- A look may give the frame of the cells chosen of a `web.Worksheet` a color of its own: `CellEdge` (`tests/know-look.test.ce`).
- `web.Drawn(item, go)`: a finger drawn across a row does `go("left")` or `go("right")`; `web.Taller(p, 620)` says whether the window is that high, the keyboard of a phone taken off; `web.Sideways(..., bar = false)` draws no bar
  (`tests/drawn.test.ce`).
- Fixed: in a browser where the page scrolls by itself, a finger drawn across what is wider than the window (`web.Sideways`, a large table) slid nothing (`tests/web/glue.js`).
- Fixed: a button with a tip that `web.ToZone` gave the focus to showed its tip, which took the first Escape (`tests/zone.test.ce`).
- `web.Checkbox(..., onEnter = f)`: Enter runs it, and the arrows of a `web.Arrows` go from such a box to the next, as in a list of tasks (`tests/arrows.test.ce`).
- `web.Toasts(page, foot = 60)` lifts the words over a bar at the foot of the page (`tests/know-over.test.ce`).
- A look may draw the chosen row of a `web.Tree` its own way: `TreeRow`, `TreeOn`, `TreeOnInk`, `TreeEdge`, `TreeDot` (`tests/know-tree.test.ce`).

## 0.2.6 (2027-01-02)

- `sdl.Run(..., rest = f)`: `f()`, asked at each turn, gives the milliseconds that a still window sleeps, for a program whose own fibers change its signals (`src/sdl/rest.test.ce`).
- `web.Copy(p, words)` puts a text that the page chose in the clipboard, in a browser as in a window (`tests/copy.test.ce`).
- `web.Input`'s `focus`, a signal, gives the field the focus as it first shows when its value is `"now"`, as `web.TextArea`'s does (`tests/field.test.ce`).
- `web.Button(..., key = "escape")`: the button that goes back or gives up, pressed by Escape from anywhere in the page, when nothing open over it takes that key; the button shows it,
  in the app's language (`tests/field.test.ce`).
- `web.Button(..., showKey = true)`: a quiet button, as those of a `web.Toolbar`, shows its key beside its label (`tests/field.test.ce`).
- In a window, the shapes of a `web.Vector` have smooth edges, as in a browser, and are made faster: a curve of 60 points filled, 300 by 46, took 200 ms and takes 15, its line 88 and 6
  (`src/sdl/smooth.test.ce`).
- `web.Metric(..., tile = true)`: a small graph of one line of words, for a row of them; a value missing leaves a gap in its line (`tests/tile.test.ce`).
- `web.Pill(..., plain = true)`: in a table, its dot and its word alone; `web.Column(..., font = "code")`: a column in the code font (`tests/tile.test.ce`).
- `web.Table(..., follow = true)`: Up and Down open the row before or after the one shown (`tests/tile.test.ce`).
- `web.Browse(p, href)`: a button opens an address in the browser (`tests/tile.test.ce`).
- In a window, a line of 2 pixels or more has smooth edges.
- `web.RadioGroup(..., cards = true)`: each option in a frame as wide as its place, the chosen one in the accent's color (`tests/tile.test.ce`).
- Fixed: in a window (`src/sdl`), a field, a text area and an editor copy, cut and paste by the system's clipboard; only what
  was copied elsewhere in the page reached it (`tests/field.test.ce`, `tests/sdl`).
- Fixed: Ctrl+C copies the text chosen even where a button has it as its key (`tests/tile.test.ce`).
- Fixed: the actions of a `web.Dialog` stand at its right, as its page says; they had come to its left (`tests/tile.test.ce`).
- Fixed: a window given all its fonts looked for Ceres's own too, and stopped when it had no right to read their folder.

## 0.2.5 (2027-01-01)

- `web.Each(..., axis = "x")` puts its widgets one beside the other, `align` their place across it: the titles of the columns of a table, a menu open in one of which stays open while another
  comes, goes or moves (`tests/know-dnd.test.ce`).
- Fixed: a `web.Select` or a date field reached by Tab was drawn with the focus while the browser kept it on what was before: a screen reader said nothing of it. Its element takes the
  focus (`tests/web/glue.js`).
- Fixed: the open list of a `web.Select` was written in the code font under a theme whose fields are in another (`tests/field.test.ce`).

## 0.2.4 (2027-01-01)

- Fixed: a `web.Menu` or a `web.Popover` that fitted neither under its button nor over it went out of the window by its foot, its last rows out of reach. It stands beside its button, seen
  whole; a `web.Popover` taller than the window scrolls (`tests/know-menus.test.ce`).

## 0.2.3 (2027-01-01)

- Fixed: the wheel over a `web.Cells` that holds more than it shows moved nothing in a browser where the page scrolls by itself. Its `bar` keeps the room of its scroll bar, which the mouse
  then takes (`tests/know-cells.test.ce`).
- `web.Draggable(..., through = true)` holds a `web.Menu` or a `web.Popover` that is pressed as well, as the title of a column: a press that moves lifts the widget, one that stays opens
  the menu (`tests/know-dnd.test.ce`).

## 0.2.2 (2026-12-31)

- A drawing given as an icon (of a menu, a command, a cell of `web.Cells`, a line of text) keeps the colours that the app's own theme adds, by their name, and follows the theme shown;
  a role of web's own, as "Ink", is still drawn as the icon is (`tests/know-cells.test.ce`).

## 0.2.1 (2026-12-31)

- `web.Arrows` over an item that holds nothing to drag: the arrows go among its buttons, up, down and to the column beside, as the cards of a grid (`tests/arrows.test.ce`).
- Fixed: in `web.Tracks`, a button drawn as a stack or a row (`face`) is as high as its row, as a stack is: the cards of a row have the same height.

## 0.2.0 (2026-12-30)

Ceres now needs Cesia 1.4. Versions below v1.0.0 are experimental: the API may still change with what real apps teach.

- **An editor of rich text**: `web.Editor` and the package `doc`, for pages with titles, lists, tables, columns and links, written by several people at once.
- **Conversations**: `web.Chat`, a list anchored at its end, with emoji, files to send and fields that grow with their text.
- **Pictures, films, sounds and PDF** read in the page, files dropped or pasted on it.
- **A new look for pages**, light and dark, its colours and shapes yours to set with `web.PageLook`.
- **For everyone**: larger texts, stronger contrast, less motion, right-to-left paragraphs, and a screen reader told of what changes.
- **Drag and drop**, by the mouse, by a finger and by the keys.

### Changed

- Fixed: a finger drawn across a page made of texts, chips and tables alone, or of a desktop tool's parts, stopped on `This dictionary has no key: "Deepest"`: it moves nothing there, as
  before (`src/browser/browser.test.ce`).
- Fixed: with the keys, what had the focus in a `web.Dialog` went as the rest of it arrived, and nothing had the focus any more: the nearest widget of the dialog takes it
  (`tests/zone.test.ce`).
- Fixed: in a page held by `web.Toasts` a small target took a finger, or a pointer, on its drawing alone where nothing else took it, as a tool of a bar: it takes 44 pixels on a phone again,
  32 on a desk (`tests/look.test.ce`).
- `web.Zone(..., onLeave = f)`: Escape runs `f()` before it goes to the zone's `out`, for a panel to close; `web.ToZone(..., byKey = true)` moves the focus only when the act was one of the
  keys (`tests/zone.test.ce`).
- Fixed: in `web.Editor` a color behind the letters, a code or a callout hid the selection, of which an edge alone showed: it is drawn over them, under the letters
  (`tests/know-editor.test.ce`).
- Fixed: in Firefox on Linux a light cut crossed the letters made of several pieces, as u and n in a title: the browsers that aren't Chromium take Figtree's faces with each letter
  in one piece (`web/fonts-whole.js`, `tools/fonts.sh`).
- Fixed: on a page zoomed at 110, 125 or 150 %, bits of other letters showed under the texts and the icons, and a large title could stop the page: what the atlas holds is on whole pixels,
  and it is emptied when it starts again (`web/ceres.js`, `tests/web/ratio.html`).
- Fixed: a `web.TextArea` whose `runs` are larger than the page's text grew by a few pixels at its first letter (`tests/below.test.ce`).
- Fixed: a click was lost when the page moved between the press and its end, as when an answer of the app came in between: a button or a link that moved, or was made again, takes the
  click that began on it, as long as the pointer stayed. The pointer gone elsewhere still gives it up, and the button of another row never takes it (`tests/press.test.ce`).
- Fixed: a `web.Tooltip` whose text raises an error showed nothing, in place of the sentence that says so (`tests/guard.test.ce`).
- `web.SearchBox`: `search(q)` may give a function of the hits, as `start` may: it runs again as a signal it read changes (`tests/searchbox.test.ce`).
- `web.TextArea`: its `suggest` may give a function of its completions, as `web.Editor`'s: it runs again as a signal it read changes, and the popup opens by itself when what is
  offered arrives after the letters (`tests/know-suggest.test.ce`).
- `web.Editor`: what is offered after `@`, `[[` or `/` stays up to 200 letters after it, 60 before: a long title was offered no more before its end (`tests/know-editor.test.ce`).
- Fixed: a picture as the icon of a hit of `web.SearchBox` was asked of the server again and again while a `start` given as a function showed, until the server refused it and a barred eye took its
  place. An icon that is the same as before keeps its picture (`tests/searchbox.test.ce`).
- `web.Editor`: any block goes beside another, a chart or a picture too: dropped at its side, or by "Beside the block above" of its menu (Ctrl+/). A block dropped in the empty room of a
  column, under its last block, goes in that column, no more under them all. `called = block -> name` names a block without text of its own as it is dragged and for a screen reader; without
  it its kind goes through the page's words (`say`) (`tests/know-editor.test.ce`).
- Fixed: a field that the page gives the caret (`focus`) in a `web.Sideways`, past its edge, slides in sight, as one that the keyboard reaches (`tests/worksheet.test.ce`).
- Fixed: over a `web.Sideways` in a page that the browser doesn't scroll itself, as a wide table, the wheel scrolls the page; and what lies under the bottom of the window no longer
  makes the document taller, which the wheel scrolled whole (`web/ceres.js`).
- `web.Scroll(…, hold = web.Hold())`: the first block in sight of the `web.Editor` it holds stays at its height when the text gets another width, as when a panel opens beside it (`tests/dock.test.ce`).
- `web.TextArea`: a `focus` signal whose value is "now" gives the caret as the area is first drawn, in the turn of the press that shows it, so that no key is lost between
  (`tests/textarea.test.ce`). Any other first value still gives none.
- Fixed: a letter typed in a field just before the page moved the focus to another and took that field away, or made its part again, was lost; it goes to the one in focus (`tests/textarea.test.ce`).
- An option of `web.Editor`'s suggest or of `web.TextArea`'s may have a picture for its icon, `web.Command(…, icon = {Src: "/small", Else: "/whole"})`; and in the editor another word has its first
  option active, unless a key or the mouse chose one (`tests/know-editor.test.ce`).
- Fixed: where the browser's scrollbars take room, a `web.TextArea` whose letters are a little taller than its line showed one, which narrowed its text too. It never does now;
  the page draws the thumb of a longer text, as before (`tests/web/glue.js`).
- A press on a field while a menu or a `web.Popover` is open closes it and gives the field the caret, in place of closing it alone: what one typed next went to the menu's button,
  whose keys opened it again and chose in it (`tests/know-menus.test.ce`). A press anywhere else still only closes.
- `web.Worksheet`, `web.WorkCell`, `web.Edge`: widgets drawn as a table whose cells one moves through, chooses, copies, fills and changes in place, and the edge that widens a column
  (`tests/worksheet.test.ce`).
- `web.TimeBar`: a bar moved and stretched along a scale, as that of a task on its days; `web.DropZone(…, axis = "flow")`, places line after line, as those of a `web.Gallery` (`tests/know-kanban.test.ce`).
- `web.Gallery`: widgets in as many equal columns as fit; `web.Peek`: a signal read without being followed.
- `web.Kanban`: columns of cards moved from one to another by the mouse, a finger or the keys; `web.Sideways`: what is wider than its place slides sideways in it; `web.Draggable(…, open)`,
  a click that lifted nothing; `web.DropZone(…, inner)`, a zone whose list is under a title (`tests/know-kanban.test.ce`).
- `web.Editor(…, comments, onComment)`: which of the marks `comment` are drawn, by their ids, as those not resolved, and what a click on one of them says (`docs/book/editor.md`, `tests/know-comments.test.ce`).
- `doc.FromMarkdown(text, prefix, link = …)`: an app says what stands for the links and the images whose addresses it knows, a run or a block of its own; and brackets in brackets,
  as a hostile text has them, cost one pass over it (`tests/doc.test.ce`).
- `web.Quiet(control)`: a button or a menu drawn as a widget has nothing around it at rest, and a touch of ink under the mouse whatever is behind it.
- The popup of `/`, of `@` and of a `suggest` keeps its height while its options scroll, whatever they are, and the wheel goes over as many of them as it turns; it grew and shrank with
  the options in view, and went one option a notch (`tests/know-suggest.test.ce`).
- `web.TextArea(…, most)`: a paste of more letters than it takes puts in what fits; the browser's field kept all of it, showed nothing and hid what was typed next (`tests/textarea.test.ce`).
- `web.IconPack`, `web.TwoTone`: an app's icons in two tones, hundreds of them, as files beside its page, each theme read when one of its icons is first drawn; found by their words
  (`web.FindIcons`), given by a title (`web.TitleIcon`), and `web.Planet`, a drawing for an id that has no word (`docs/book/icons.md`, `tests/twotone.test.ce`).
- `web.GiveIcons`: a server says with its titles the icons that they give (`doc.ReadIcons`, `doc.IconsOf`, `doc.DrawingOf`), and the page draws them at once without reading
  the pack; `web.TitleCame` says whether the icon of a title is known.
- A title gives the icon of the word that carries it: no longer that of an article, a preposition, a month or a day, nor of a word that only its accent tells apart (`de`, `dé`);
  the first word in French, the last of its group in English (`docs/book/icons.md`, `tests/twotone.test.ce`).
- `doc.WriteIndex`, `doc.ReadIndex`: the icons of a pack as a server reads them, in a fifth of the time of the pack.
- A page that opens waits up to 0.12 s, before its second frame, for the first rows of its live screens, unless the person acts: one frame instead of two, and all of it earlier
  (`web.Awaited`, `tests/live.test.ce`).
- `web.LiveCame`: has a show given its first answer? (`docs/book/live.md`, `tests/live.test.ce`).
- `web.Editor`: its signal `focus` may say where the caret goes, `{Block, Offset}`, for a text just put in the page (`docs/book/editor.md`, `tests/know-fields.test.ce`).
- A shadow isn't painted under the middle of its box, where nothing of it shows: large boxes with a shadow cost less to draw.
- In a page theme a menu, a dialog, a popover and the list of a field come in over 140 ms, clear to whole and up by 4 pixels; they take the keys and the mouse from the first moment, and
  come at once with less motion. `web.Motion(…, "open")` does the same for what a press unfolds (`tests/motion.test.ce`).
- `web.Editor`: each colour of the menu Colour shows itself before its name, an A in the ink, or on the background, that it gives (`tests/know-editor.test.ce`).
- `web.Cells`: `Draw`, a drawing in place of a `Face`, made for the cells in sight alone (`docs/book/cells.md`, `tests/know-cells.test.ce`).
- `web.Squared`: a picture cut to a small square in the browser before it is sent (`docs/book/files.md`, `tests/know-media.test.ce`).
- The key beside Delete in the menu of a block is said in the app's language, as Esc is: give "Del" its word in `say` (« Suppr »); a screen reader hears Delete.
- The wheel over the popup of `/`, of `@` and of a `suggest` scrolls its options in a browser, and the page under it stays still, at its ends too; a menu higher than the window
  scrolls by the wheel and follows the arrows, its last rows could not be reached (`tests/know-menus.test.ce`).
- `web.Editor`: a table or columns put in by an option of `/` takes the caret in its first text; it stayed in the line above (`tests/know-tables.test.ce`).
- `web.Editor` in columns: Backspace at the start of a column and Shift+Tab on its blocks do nothing, and a selection taken out that ends in another column leaves the columns whole; a
  server refused them, a block being left in no column (`tests/know-tables.test.ce`).
- `web.Editor`: Enter on an empty item under another goes out one level each time, to the margin, and so does an empty line under a text, what followed it still after it; they
  stayed inside for ever (`tests/know-tables.test.ce`).
- `web.Editor` in a table: Tab and Shift+Tab go from cell to cell and never leave it, Tab in the last cell adds a row. Tab no longer puts a block under a table, columns or a
  picture, which a server refused; an undo that takes away the block of the caret puts it in the text before, no longer at the top (`tests/know-tables.test.ce`).
- `web.Editor` in a table: Enter goes to the cell below, and from the last row to a line under the table; a cell is no longer cut, joined, turned nor taken alone by a
  key, a paste, a selection over several cells, a shortcut of Markdown or a choice of `/`, whose block goes under the table; Escape selects the table. A server refused
  those changes, and what was typed after them. `doc.PasteSteps` in a cell gives lines of it, `doc.Rules` the shortcuts inside the text alone (`tests/know-tables.test.ce`).
- `web.Input(…, invalid, focus)`: `invalid` may give the text of what is wrong, which a screen reader says with the field; `focus`, a signal, gives the field the focus each time it
  changes (`tests/field.test.ce`).
- `web.Tree(…, walk = true)`: the arrows, Home and End go from row to row without choosing any, a ring around the row they are at, which a screen reader says; Enter alone
  chooses it. For rows that each open a page (`tests/know-tree.test.ce`).
- `web.Input`, and the fields made of it (a password's, `web.SearchBox`'s), and the field of a link of `web.Editor` (`Ctrl+K`): its text can be selected, by `Ctrl+A`, `Shift` or `Ctrl+Shift` with the arrows, `Home`, `End`, a double or a
  triple click, a drag; what is typed or pasted takes the place of what is selected, `Ctrl+C` and `Ctrl+X` copy and cut it (never a password's); `Ctrl` with an arrow,
  Backspace or Delete goes by words, an emoji is one letter. Before, `Ctrl+A` did nothing there and the new text went after the old one. On a Mac, Cmd and Option do so in fields
  and text areas as they do elsewhere (`tests/field.test.ce`).
- `web.Editor`: one shown again on the same document, after something else took its place, has its undo and its selection back (`tests/know-editor.test.ce`).
- The names of the media widgets are those of before again; an app that wants others asks for them: `web.Audio(…, play = "Listen")`, `web.Figure(…, places = {full: "Whole column"})`,
  `web.Sends(…, unitOnce = true)`; the kind and the size of a file describe its card, whose name is the file's alone, by `web.Button(…, about)` (`tests/know-media.test.ce`).
- `web.Toasts` in forced colors: the words in the color of the texts, with an edge; they were white on any ground (`tests/know-menus.test.ce`).
- `web.Undo(d, group)` and `doc.UndoOf(h, d, kind)`: one change of the app undone, whatever was written since (`tests/know-editor.test.ce`, `src/doc/history.test.ce`).
- `web.Editor(…, aside)`: a widget at the right end of a line, shown under the mouse or with the focus in it, as « Put back » (`tests/know-editor.test.ce`).
- `web.Switch(…, before = true)`: its label before it, muted, and the token `SwitchOn`, its track when it is on (`tests/controls.test.ce`).
- `web.Editor` draws the marks `"added"` and `"removed"`, the words that a change put and took, on `Added` and `Removed` of the theme's tokens, `RemovedInk` the ink of
  the second, struck; a screen reader says which is which (`tests/know-editor.test.ce`).
- `web.Cells(…, titleHeight)`: the room of the line of a title over its cells.
- `web.Cover(…, tools, onPlace)`: the app's own buttons over a cover, in place of Ceres's; `onPlace` hears of the place kept; its `src` may be a widget, a plain colour or a drawing; the picture on its way is seen already, pale, what was sent of it at the foot (`tests/know-media.test.ce`).
- The handles of a block of `web.Editor` show with the mouse over an app's widget in it too; a video without a poster shows its first picture; a sound has its waveform where the server gives no length; a video or a site no longer blanks a part of the page where the browser draws without a graphics card.
- `doc`: undo and redo by several people at once are rebuilt on facts (see `doc.History`). Changed by it: text typed in
  a line that a colleague turned to a divider or an image is a paragraph after it, no longer dropped, and the divider
  holds; a block put or moved just under a divider goes after it, one put just after a divider goes after the paragraph
  that has its text; a block can't be moved under the paragraph that has its own text; an attr or a mark that two
  people set has the last one still on; text typed in a line that a colleague moves stays in it, whichever of the two
  comes first at the server; `doc.Undo` and `doc.Redo` give one step at most, and `Dropped`; `doc.Rebase` and
  `doc.Received` may give a step that changes nothing on the page, to send with the others.
- `web.SearchBox`: when the reply is a signal that changes, the hit one went to by the arrows or the mouse stays active where it is now in the list, found by
  its `Path`, else by its title and its kind; before, the hit at its number was active, as it still is when that hit isn't in the reply any more
  (`tests/searchbox.test.ce`).
- The options after `/`, `@` and `[[` in `web.Editor`, and those of `web.TextArea`: as one goes on typing, the option chosen is found again by its `to` or its
  `insert` before its label, so that the second of two options of one label stays the second; it went back to the first (`tests/know-links.test.ce`).
- `web.Editor`: what is typed after « **bold** » or another shortcut of Markdown inside the text is plain; it carried the mark on (`tests/know-editor.test.ce`).

### Added

- `web.Below(item, body, shown)`: a card under a field while one writes in it, over the page, so that nothing under the field moves (`src/web/below.ce`, `tests/below.test.ce`,
  `docs/book/popover.md`).
- `web.Editor(…, below = true)`: a click in the empty space under the text writes there, in the last line when it is empty, else in a new one after it (`tests/know-editor.test.ce`).
- `web.Text(…, align = "center")`: each line in the middle of the widest (`tests/text.test.ce`).
- `web.Editor(…, live, between)` and `web.Change(d, steps, group, unseen)`, `web.WriteAfter(d, block)`: the widget of an app's block follows a signal of it instead of being made again, widgets of the app show
  between two blocks without being in the document, and steps of the app are done as the person's own, undone by Ctrl+Z, also from a button of such a widget; files dropped under or beside the one editor of a scroll go to it; the `insert` of an option that
  is a function may put blocks later (`put({Blocks})`); a text or cells pasted with their picture, as from a spreadsheet, give the text or the table alone (`tests/know-editor.test.ce`).
- `web.Sends(…, together)` sends so many files at a time, in their order; `Else` of a picture is asked when its own address gives nothing (`tests/know-media.test.ce`).
- `web.Command(…, under)`: words under the label of an option, its icon in a box, and `Foot`, a word at the foot of the popup (`tests/know-suggest.test.ce`).
- Files dragged over `web.Editor` show their number beside the mouse, `web.Dialog(…, first)` names the button that has the focus as it opens, and
  `web.SendPicture` is the picture only while it is sent, its card before (`tests/know-editor.test.ce`, `tests/guard.test.ce`).
- `web.FileTile(kind)` is the tile of a kind of file, and `FileTiles` in the tokens of a look gives its colours; the menu « … » of a card, a PDF, a sound and a
  bookmark ends where its button does (`tests/know-media.test.ce`).
- `web.Editor(…, addresses = true)` asks `suggest` what an address pasted alone may become (`tests/know-editor.test.ce`), and `web.Video(…, caption,
  readOnly, write, onEnter)` has a text under it, written there as that of `web.Figure` (`tests/know-media.test.ce`).
- `web.Unsaved(…, asks)`: an app asks in its own way before a view with changes is left; `onOther` of `web.SendCard` and `web.SendPicture` takes the file chosen
  in place of one refused (`tests/route.test.ce`).
- `web.Cells(groups, onPick, …)`: things to choose among in rows of cells, icons, colors, covers or emoji, one stop of Tab, the
  arrows from a cell to the next (`tests/know-cells.test.ce`).
- `web.Hovered(item, over)` sets a signal while the mouse or the focus is in a widget, and `opacity` of `web.Stack` and `web.Row`
  may be a function: the tools of a picture show as one comes to it (`tests/know-cells.test.ce`).
- `web.MenuItem(…, switch = true)` draws what it checks as a switch, and `web.Popover(…, align, first, gap)` puts its card at the end of the button
  or of its row (`tests/know-cells.test.ce`).
- The options of `web.Editor` after `/`, `@` and `[[`, and the pages of its Ctrl+K, are the rows of a menu in a look that gives
  their height: `web.Command` takes a drawing, an emoji or a face as its icon, a `note` at the right and `apart`, a line over
  it; `suggest` may give the popup's `Width`; what is typed after the trigger is on a soft fill; an `insert` that is a function
  puts its runs once they are known, as the link to a page being made, whatever page is shown by then; `suggest`, asked
  once for each query as before, may give a function of its options, which runs again as a signal it read changes, the popup open
  (`tests/know-links.test.ce`).
- The palette of `web.SearchBox` (inline) in a look that gives `MenuRow`: a head of 56, rows of 34, a hit with its text in two lines; a hit
  takes `Near`, a short text after its title, and `Skip`, not the first active; `search` may answer `{Rows, Says}`, a sentence over what
  is offered; Enter pressed while a reply waits opens the first hit of that reply, no longer one of the text before (`tests/searchbox.test.ce`).
- `web.Editor(…, linkKey = true)`: Ctrl+K on chosen words is for their link though a button of the page has it as its key, which it
  presses else, as before (`tests/know-links.test.ce`).
- `web.Dialog(…, top = 72)` puts a dialog at so many pixels of the top, and the tokens `Veil` and `VeilAt` of a look give the color under
  it and how much it covers (`tests/know-menus.test.ce`).
- `web.Shortcut(item, key, label, run)`: a key of the page for an act whose button isn't on it now, as the search of a column folded away
  (`tests/know-menus.test.ce`).
- `web.Button(…, expanded = open)` says that a button folds what is under it, and whether that is open (`tests/controls.test.ce`).
- An atom of `web.Editor` is drawn as a link in its text when `atom` gives it `Fill = ""`, with `Line`, `Font` and `IconSize`
  (`tests/know-links.test.ce`).
- The chip of an atom of `web.Editor` whose words are longer than a line goes over the next ones, within its text's width, its
  icon with its first word: it covered the next cell of a table; one letter still for the caret (`tests/know-atom.test.ce`).
- `web.Editor(…, atom)`: the app says the words of an atom, `{Label, Icon, Color}`, drawn, read and copied with them while the
  document keeps only what it names; a signal it reads that changes says them again, and an atom for which it fails keeps its
  own words, nothing else of the editor touched. The block being written is read with those words too, an empty name or an icon that isn't there is mended, and
  an atom is asked again only when it is new or a signal it read changes. With a `To`, an atom is a link: a click or a tap opens
  it, Ctrl a new tab, Alt+Enter beside it, one link each for a screen reader. `web.Editor(…, atomCard)`: a widget of
  the app on a card under the atom that the mouse rests on, or by Alt+Down beside it. The icon of a chip may be an emoji
  (`tests/know-atom.test.ce`).
- `web.MenuItem(…, tone)` draws an item in a role of the theme, as `"Danger"`; `web.Menu` and `web.ContextMenu` take a
  `width` and a `foot`, a text under the items (`tests/know-over.test.ce`).
- `web.Popover(label, body)`: a button that opens a card of widgets under it, the focus in it, closed by Escape, which
  gives the focus back, or by a press outside (`tests/know-over.test.ce`).
- `web.Toasts(page)` shows the words of `web.Toast` in a page without a `web.Shell`, and `web.Toast(…, action =
  web.Button("Undo", …))` a button that takes back what was done, for ten seconds and as long as the focus or the mouse
  is on it (`tests/know-over.test.ce`).
- Trees of a group: a row goes to the tree seen under the pointer, side by side or in scrolls, and the wheel or a change by
  somebody else during a drag moves what is drawn with it; a drag that ends in any way leaves nothing drawn; a page shown
  in two trees goes under itself in neither. A toast with a button lasts its ten seconds whatever view comes. An editor
  that goes with the caret in it says so (`onSelection(missing)`), and `show` waits for a block that isn't there yet
  (`tests/know-marks.test.ce`). A row held still leaves the page at rest.
- `web.SearchBox(…, start)`: the hits of the empty field, a list, a signal or a function of one; and a hit's `Icon` may be
  any widget (`tests/searchbox.test.ce`).
- `web.Editor(…, onSelection, show)`: `onSelection` tells where the person is, `show` brings a place in sight, two lines around it when there is room, and tints it
  without moving the caret; a peer with `Flag: true` keeps his name in view (`tests/know-show.test.ce`).
- Seven tokens of a look of `web.PageLook` change how what stands over a page is drawn: `MenuRow`, `MenuIcon`, `MenuLit`,
  `MenuEdge`, `MenuGap`, `ToastMark`, `PeerFont`; a look without them draws as before (`tests/know-menus.test.ce`).
- `web.Menu(…, open)`, a signal true while the menu shows, and its `items` may be a function, read as it opens;
  `web.SearchBox(…, inline = "menu")` draws the field framed and the hits as a menu's rows (`tests/know-menus.test.ce`).
- `web.Tree(..., group = missing, hint = missing, key = missing)` and `web.Item(..., tail = missing)`: the rows of the
  trees of one `group` go from one to another, as a page from Private to the team, by the mouse and by the keys, `move`
  then given a fourth argument, the `key` of the tree a row goes to (its `label` by default). `hint(key, parent, index,
  tree)` gives `{Words, Refused}`: the words follow the pointer, a place refused is shown so and takes no drop. Such a
  tree draws a move as a small card of the row under the pointer, a line that starts at a circle, the row it would go
  into framed on a soft fill, and a row goes into another at once. `tail` is a widget at a row's right that gives its
  place to the row's actions. The actions of a row stay while a menu that one of them opened is open: the menu no longer
  closes as the mouse goes to it (`tests/know-drag.test.ce`). With `alone = true` the row shows that action and no other
  while its menu is open.
- `web.Dialog(…, radius)` rounds a dialog's corners, instead of the look's (`tests/know-menus.test.ce`).
- As a dialog, a menu or a popover closes while the widget that had the focus is gone, the focus goes to the nearest one around
  it, no longer to none, and never behind a modal layer still open; for a button of a row of a `web.Tree`, to that row, in the tree of its group where it is now
  (`tests/know-back.test.ce`).
- In a browser, what a tree hides or fades of its rows is so on the screen as in the draw list: the actions of a `web.TreeHead` while
  they don't show (a finger shows them, as those of the rows), a row's tail under its actions, the actions beside the one whose menu is open, the mark of a row lifted
  (`tests/encode.test.ce`).
- `web.Editor(…, focus = signal)`: each change of the signal gives the editor the focus, its caret at the start of its
  first text, so that Enter in a page's title goes to its text (`tests/know-fields.test.ce`).
- The Err of an action that waited while somebody else signed in, which is never sent, has the Code `"account"`: a page that
  sends again what had no answer can tell the two apart (`tests/drop.test.ce`).
- `web.Unsaved(…, closing = true)`: asks only as the tab closes or another address is loaded, not on the way to another
  route, for an app that goes on saving once the view is left (`tests/route.test.ce`). Without it, nothing changes.
- `web.TextArea(…, bare = true)`: a field without edge, fill, ring or room, for the title of a page; its placeholder and
  its empty lines in the size and the face of its first run, on a phone too (`tests/textarea.test.ce`).
- An error stays in its part of the page. In a browser and in a window, a live part (a function given where a widget
  goes) that raises an error as it is made, changed, laid out or drawn shows a quiet line in its place; the rest of the
  page lives, and the part is tried again at the next change of what it read. The title of a dialog, a menu's label, a
  tip that fails is replaced alone, the dialog or the menu stays open. Two parts that keep setting each other's signals
  are stopped, with words that say so. `web.App(…, broken = e -> widget)` and `web.Part(f, broken = e -> widget)` choose
  the replacement, `e.Again()` tries again. In `web.App`'s `frame` and in a dialog's body each function text and each
  `web.Each` is such a part. A handler or a timer that raises one stops alone. The error goes once to the console and to
  the telemetry, when the whole page used to stop. A test keeps stopping at an error; `headless.Open(app, guard = true)`
  tests the replacement. A back-end asks for it with `web.Start(…, guard = true)` and draws with `web.Shown`
  (`tests/guard.test.ce`, [docs](docs/book/errors.md)).

### Fixed

- `web.Editor` and `web.TextArea`: Tab or Enter while an input method composes (an accent, a Japanese word) puts what is composed in the text, then does its work; in Chrome, Tab lost it and what
  was typed next (`tests/web/glue.js`).
- `web.Editor`: `Ctrl+B` and the like in a page left without a line do nothing; they were an inner fault (`tests/know-editor.test.ce`).
- `doc.Received`: lines that one person takes away and puts back, while another takes away and puts back one of them, were there twice under one name, on that person's page alone
  (`src/doc/history.test.ce`).
- The option active in the popup of `web.Editor` and `web.TextArea` is read on the full color of a desktop's look: its name was in the link's color,
  1.7 to 1 (`tests/know-links.test.ce`).
- In a browser, keys, letters, pastes and clicks act in the order they were made, in `web.Input`, `web.TextArea` and
  `web.Editor`, however long a frame takes. The browser's own field learned where the page's caret and focus were only
  at the next frame: letters typed before it landed where the caret had been (a click, Ctrl+End, then letters), and
  those typed just after a click that gave the focus were lost, as was a paste. What a key or a press changed is now
  given to the browser at once (`web.Answered(page)`), and what is typed says which caret it was typed at, so that the
  page puts it at its caret of now (`tests/know-fields.test.ce`, `tests/web/order.html`).
- `web.Editor` in a `web.Scroll`: a document taller than the scroll stopped its part of the page when its height was no
  whole number of pixels (`tests/know-editor.test.ce`).
- The wheel over an editor, or another widget of the kit that doesn't take it, moves the `web.Scroll` around it.
- `web.Editor`: what a browser types, pastes or composes in a document without a block makes its first paragraph; the
  letters were lost, and a paste stopped the page.
- A live part made again (a column folded, a window resized) keeps the caret, the selection, the history and the focus
  of its `web.Editor`, `web.TextArea` and `web.Input` that are still on the same signals.
- A letter that a browser still types in an editor just after the page moved the focus to another field, before its
  next frame, goes to that field, no longer to the text left; so does one typed in a text area. The end of an
  IME's composition stays in the field where it was written: `web/plus.js` now says which one it is, and a page still on
  the older file works as it did.
- A letter typed in an editor just before the same letter leaves the caret after it, not one further: a word typed before
  itself no longer comes out mixed.
- A page scrolled to a fraction of a pixel, as a browser's may be, no longer stops at a change of route.
- An update whose parts set signals for a long time no longer slows down as it goes; one that never ends still stops
  after 100,000 runs, with a message that names the part that keeps running (`tests/guard.test.ce`).
- A word wider than its box (a long address) is broken at the box's edge, between two of its letters, in every theme:
  it no longer passes the window.

### Accessibility

- A paragraph written right to left (its first strong letter Hebrew, Arabic...: UAX #9's rules P2 and P3) is laid out
  and drawn from the right, in `web.Text`, a text of runs and `web.TextArea` (its caret, selection and mouse mirrored);
  the browser draws its lines in that direction, and the hidden DOM's texts and fields say `dir="auto"`.
- Less motion: `web.SetLook(p, motion = "less" | "full" | "system")`, kept on the machine; with less, the person's or
  the system's (`prefers-reduced-motion`, followed live), nothing moves and the spinners stand; `"full"` moves even
  when the system asks for less. `web.LookOf(p).Motion`; `headless.Prefs({Motion: "reduce"}, p)` in a test.
- A larger text: `web.SetLook(p, textSize = 200)` (50 to 400 percent) or the browser's own size of text grows every
  text, row, field and gap; a text of its own size too, and a box's height becomes the least it takes, so a grown text
  is never cut; a phone's 44 pixels stay the least. `web.LookOf(p).Text`; `headless.Prefs({Text: 125}, p)`.
- A stronger contrast: `web.PageDarkMore` and `web.PageLightMore` put every text at 7:1 (WCAG 1.4.6) and the edges of
  fields at 3:1; a page of the page look takes them when the system asks (`prefers-contrast: more`) or by
  `web.SetLook(p, contrast = "more" | "normal" | "system")`, kept on the machine; `web.LookOf(p).Contrast`.
- The system's forced colors (`forced-colors: active`, Windows' contrast themes) are painted on the canvas: each role
  takes the system color meant for it, the focus in `Highlight`, a widget turned off in `GrayText`. The browser sends
  them as the event `prefs`, which `headless.Prefs(prefs, page)` plays in a test.
- `web.Roving(item)` makes the rows of a list one stop of Tab: Up, Down, Home and End go from row to row, the stop is
  the row last focused (else the one of the route shown, else the first), and the focus on a row that goes moves to
  the row at its place; the other stops leave the browser's order of Tab (`tabindex="-1"`). F6 lands on that stop.
- A button given `key = "?"` is pressed by ? anywhere but in a field (Shift+/ on QWERTY, Shift+, on AZERTY).
  `web.SetLook(p, singleKeys = false)` turns off ? and / (WCAG 2.1.4), kept on the machine; `web.LookOf(p).SingleKeys`.
- `web.Menu(…, face = widget)` draws a menu's button as any widget (a round face), its label still its name. A menu
  opened by a click gives the focus back to its button on Escape, as one opened by the keyboard does.
- `web.Zone(item, label, role = "region")` names a part of a page, a region or a navigation (`<section>`, `<nav>`), and F6
  and Shift+F6 go from zone to zone after a dock's own areas, the focus landing where it was last in the zone, else on
  its current item, else on its first widget; an empty zone is skipped. A `web.TabBar`'s navigation is now a `<nav>`
  in the hidden DOM (`tests/zone.test.ce`, `tests/patch.test.ce`, `tests/web/zone.ce`).
- A feed for a screen reader: `web.Feed(rows, key, item, label, title, place, count, more, height, gap)`, a list of rows
  anchored at its start (comments, a page's history, search hits), and `web.Chat(…, label, title, place, count)`, a chat
  that is a feed. A feed of `article`s, each named by who and when then its text, with `aria-posinset` and
  `aria-setsize`; `aria-busy` from the ask of older rows or more until they come, or until the call returns having found
  nothing (one that waits for a server returns `true`); PgDn and PgUp go from article to article, Ctrl+End and Ctrl+Home
  leave it; when the row in focus goes, the focus goes to the row that takes its place. Rows that come below
  a feed show no « new » button. Without a label a chat is a list as before (`tests/chat.test.ce`, `tests/feed.test.ce`,
  `tests/patch.test.ce`, `tests/web/feed.ce`).
- `web.Announce(p, words, urgent = false)` says a change to a screen reader without moving the focus: in a browser
  by `document.ariaNotify` (priority `"high"` when urgent), else by a polite region or an alert placed beside the
  page, emptied then filled 100 ms later (the words said meanwhile joining them, none lost); headless keeps what was
  said, `headless.Said(page)`, through the back-end's new `page.Notify` and `page.Said`; a window of SDL3 drops it
  (`tests/announce.test.ce`, `tests/web/announce.ce`).
  `tests/web/check.js` follows the glue as merged (the layer beside the canvas, native scrollers, `aria-pressed` and
  the other attributes, links' addresses, a text area) and checks a page of `tests/web` against its own glue.

### Notices and the device

- `THIRD-PARTY-NOTICES.md` is the one list of every third-party work in Ceres: the ported code, and a section Data and
  fonts that names each work with its version, its licence and the file that holds the licence's full text (emojibase-data
  18.0.0 and the Unicode CLDR annotations under UNICODE LICENSE V3, Figtree, IBM Plex Mono, Lucide, Adwaita Sans, JetBrains
  Mono and Noto Sans) (`tests/notices.test.ce`, which also checks that the Unicode licence is the same, word for word, in
  `web/emoji-en.js`, `web/emoji-fr.js` and the two emoji chapters). The `[test]` table of `cesia.toml` may read `docs` and
  `THIRD-PARTY-NOTICES.md`.
- A chapter, in English and in French, on what a page reads and keeps on the device: `page.Disk` reads Ceres's own `web/`
  files, `page.Store` keeps texts (`web.Keep`, `web.Kept`, `web.KeptNames`, the look, a dock), where each is in a browser,
  a test and a window of SDL3, and an example of one `headless.Store()` given to two pages (`tests/device-chapter.test.ce`).

### Emoji

- `web.EmojiButton(…, onClose)`: `onClose()` runs when the panel was closed by Escape or by a press outside it, after
  the focus went back to the button; a pick doesn't call it. `web.FindEmojis(query, lang)` is the panel's search made
  public: the rows of `web.Emojis(lang)` it finds, in the panel's order, `[]` for an empty query or before the data came
  (`tests/emoji.test.ce`, `tests/emoji-find.test.ce`).

### Layout

- In a stack as wide as its widest part (a stack in a `web.Row`), a part that is a `web.Stack` of nothing with a
  `fill` and no `width` (a rule, as a key cap's foot) is as wide as the stack, as a box of CSS in a column; it had no
  width and showed nothing (`tests/stretch.test.ce`).
- This fix and the parts of a `web.Row` that grow shared to the pixel (in the Look below) hold in every theme: a
  desktop app in `web.Dark` or `web.Light` gets both too (`tests/stretch.test.ce`, `tests/press.test.ce`).
- `web.Fill(item)`: a page that fills the window edge to edge and never scrolls as a whole, its item given the
  window's height, laid out again for a new one in the same frame; as in a `web.Shell`, the band of keys doesn't show.
  A `web.Row` given a height gives it to its children that fill (a stack with a `web.Grow` part, a scroll, a chat), so
  that each column of `web.App(routes, frame = (p, page) -> web.Fill(web.Row([web.Wide(rail), list, web.Grow(page)])))`
  takes the whole height and a chat what its head and composer leave. `web.Wide(item, phone = x)` shows `x` instead of
  `item` on a phone. A `web.Dock` and a `web.Shell` follow a window that changes only its height. In the Basics
  chapter, in English and French.
- `web.Late(item, seconds, late)`: `item` until `seconds` have passed since it first showed, then `late` in its place,
  at the page's clock whatever the setting of motion: the skeleton of a list that gives way, after 10 seconds without
  its answer, to a band that says so with a button to try again.
- `web.Keep(page, name, words)` and `web.Kept(page, name)`: a text kept on this device under a name, as the look a
  person chose is (a browser's `localStorage`, the store given to `headless.Open` in a test), found again after the
  page loads again; `""` forgets it, its name removed from the device (`headless.Store()` the same).
- `web.KeptNames(page, start)`: the names kept on this device that start with `start`, in order (`[]` where the
  back-end keeps nothing), to find again what a page kept under names it can't list itself, as the drafts of every
  conversation, and forget them.
- `web.Wider(page, w)`: whether the window is at least `w` pixels wide, read as `web.LookOf(page).Phone` is: a live
  part that reads it is made again only as the window crosses `w` (a list that stays beside a conversation's details
  on a desk wide enough for the four columns). `web.Stack` and `web.Row` take `pad` as a function too, as `fill`,
  `border` and `radius`: a conversation on a card 8 pixels in on a desk fills a phone's window, mounted once.
- `web.PageLook(tokens, name, link, shape =, lifts =)` makes a page theme of an app's own, as `web.PageDark` and
  `web.PageLight` are made: its colors from tokens named as `web.Tokens.Web`'s, its radii (`shape`, over
  `web.Tokens.Web.Shape`, with `RDialog`, `RRow` and `RTag` for a dialog, a row of a list or a menu, and a tag), its
  lifts, the colors of a chart (`ChartGrid`, `ChartBase`, `ChartLabel`) and the five fills of the faces of people
  (`Avatars`). `web.App(look = {Light, Dark})` takes such a look and follows the system between the two. In forced
  colors the chart takes CanvasText and GrayText, the faces ButtonFace. Two faces of code more, `"codeMedium"` (IBM
  Plex Mono 500) and `"codeStrong"` (600), which a browser loads the first time it draws one (`web/fonts-code.js`,
  after the first frame). `examples/notes/look` is the look of a notes app made this way
  (`tests/know-look.test.ce`; its palette and faces in `tests/web/know.ce`, route `/look`).
- A stack's or a row's `pad` takes CSS's shorthand too: `[top and bottom, left and right]`, `[top, sides, bottom]` or
  `[top, right, bottom, left]`. `web.Margin(item, top, right, bottom, left)` puts room around a widget, negative
  margins too: a page's icon over its banner at `top = -42`. `web.Over(base, layers)` lays out base as alone and
  places each `web.At(item, left, top, right, bottom, width, height, anchor)` against its box, as CSS's absolute
  position: an edge from each side, both of a pair stretching it, `anchor = [0.5, 0.5]` centering it on its point;
  the layers are drawn over the base in their order, the mouse reaches the top one first, out of the boxes that hold
  it too (a badge over a card's corner, unless a box that cuts its children cuts it), and for a screen reader the
  base comes first. A stack's or a row's `opacity` (0 to 1) multiplies the alphas of all it draws, its children's
  too, as `web.Motion` fades. The headless draw list gives a text's alpha (` a140`). A box that clips holds its
  children in one group, round when it is (op 18), whatever their number. The Main board's icon over its banner and
  the Formules dialog over its table match Chrome's CSS within the pixel tool's exact zones
  (`tests/know-layout.test.ce`; `tests/web/know.ce`, route `/placement`).
- `web.Tracks(items, columns, gap, rowGap, align)` lays items in columns as CSS's grid, row by row: each column pixels
  or `web.Fr(n)`, a share of what the pixels and the gaps leave (`minmax(0, 1fr)`: never wider for what it holds,
  which is cut or broken to it), the shares' edges at whole pixels; each row as high as its tallest item, the others
  stretched (a stack or a row of no height of its own), at its top or in its middle (`align`); `rowGap` is `gap`'s by
  default. `web.Span(item, n)` lays an item over n columns and the gaps between them. Tableau's four figures and its
  rows of bars, and OntologiePro's two columns, match Chrome's grid within the pixel tool's exact zones
  (`tests/know-layout.test.ce`; `tests/web/know.ce`, route `/tracks`).
- Four small marks of a page of notes. `web.Avatar(name, color, size = 20, image)`: a circle, the initials of the
  first two words in the strong face, in the theme's `FaceInk` (9.5 at 20, 12 at 32), its color one of the theme's
  `Avatars` picked by the name's code points, the same each time, or a picture in the circle; a screen reader reads an
  image of the name. `web.IconTile(icon, size = 20, back, ink, radius)`: an icon of `web.Icons` (or an emoji) on a
  square tile, the icon 13 on 20, 40 on 78, round at 3, 4 or 6 by size, Soft and Accent by default.
  `web.Keycap(keys, inverted = false)`: the code face at 11 on a card, edged 1, 1, 2, 1 at the radius of a key cap;
  inverted, white for a dark button. `web.Segmented(v, options, key, label, wide = false, dot, name)`: a radio group
  named `name` drawn as segments of a track, the chosen one raised on the card in the strong face; Left and Right,
  Home and End choose (a radio group takes Home and End too); `wide` fills its place, the segments sharing it, and
  `dot(o)` draws a dot of a color before an option, as OntologiePro's « Écrite | Déduite ». At a larger text the
  letters of a face, a key cap and the segments grow and their boxes with them; in forced colors the initials, an inverted key and the chosen
  segment take the system's colors. The side bar's faces, tiles and key cap, the views' segments and OntologiePro's
  sit where Chrome draws them, their letters a shade lighter (`tests/know-widgets.test.ce`; `tests/web/know.ce`, route
  `/marks`).
- `web.Button(..., face = widget)` draws a button as any widget, as `web.Menu`'s `face` does: a search of a head drawn as a
  drawing, a text and a key cap, still a button named by its label for a screen reader and `headless.ClickOn`, reached
  by Tab, pressed by Enter, Space and its key, the ring of the focus round the face (over it now, a menu's too). Every
  `icon` of a control (`web.Button`, `web.IconButton`, `web.Input`, `web.Item`, `web.Panel`, `web.Empty`,
  `web.MenuItem`, `web.Submenu`, `web.Menu`, `web.Command`, `web.Icon`) takes a drawing too, a `web.Vector` fit to the
  icon's square, its shapes in a role of the theme (`"Ink"`) drawn in the icon's color. Without a face and with an
  icon's name, nothing moves (`tests/know-widgets.test.ce`; `tests/web/know.ce`, route `/faces`).

### Conversations

- `web.EmojiButton(onPick, label = "Emoji", recent = missing, lang = "en")` and `web.Emojis(lang = "en")`: a button that
  opens a panel of emoji under it (over it when there is no room): a search field with the focus, a row of the `recent`
  ones (a signal the page keeps, the emoji picked put first, 16 at most), a tab for each group and a grid of 8 columns,
  with the arrows, Enter and Escape. The search finds by name and keywords in English or French, without regard to
  accents or case (`coeur` finds `cœur`). `Emojis(lang)` is the list, a signal of `{Emoji, Name, Words, Group}`, `[]`
  until its file came. The data, from emojibase-data 18.0.0 (MIT, Unicode CLDR names), is a file for each language,
  `web/emoji-en.js` and `web/emoji-fr.js`, made by `tools/emoji.sh`: a browser fetches it at the first press of the
  button or the first call of `web.Emojis` (a page with neither fetches nothing), the headless and SDL back-ends read it
  from disk (`read=web` in `cesia.toml`). In the Emoji chapter, in English and French.
- `web.Text` of runs, for a message's body: a list, each run a text or `{Text, Font, Strike, Color}`, its words in bold,
  italics, struck, in code or in a color of their own. It breaks between words across its runs, never inside a word
  that spans two, each part in its run's face, and a screen reader reads it as one text. `"italic"`, a new face on every
  back-end: the browser's, Adwaita Sans Italic in a window of SDL3 (SIL Open Font License), the headless measure's. A
  plain text is drawn as before. Its page in the book, in English and French.
- `web.Chat(rows, key, item)`: a list anchored at its end, for a conversation's messages. It opens at the first row not
  read (`start`) or at its end, stays at its end as rows come, and keeps the row at its top where it is when rows come
  below or older ones are added above; a button tells how many came below (`say`). `older()` is called at its top to
  load the rows before, `seen(key)` with the last row wholly in sight. Its page in the book, in English and French.
- `web.Chat(..., tools = row -> [...])`: the buttons of a row (`web.IconButton`, `web.Menu`) on a small raised strip at
  the top right of the row under the pointer, over the rows, which don't move; a tap on a row shows them on a touch
  screen. Tab gives the chat the focus, on the last row wholly in sight; Up, Down, Home and End walk its rows, each lit
  and read by a screen reader; Tab goes into the row's tools, Escape back to the row. `tools` is called for the row
  shown only. Without `tools`, a chat is as it was. Tab from a plain widget in a page that has a `web.Menu` no longer
  stops the page.
- `web.Screen(p, slot, shows)`: a screen of the app for a part of the page, its shows asked with their arguments, beside
  the page's own; `web.Live` and `web.Act` take it as they take a page. The slot holds one screen: the same shows keep
  it, others replace it.
- `web.TextArea(v, keys = {enter: send, up: t -> t == "" and editLast()})`: keys given to the page, named as a
  button's (`"enter"`, `"up"`, `"escape"`, `"tab"`, `"C-enter"`), each to a function of the area's text that took its
  key unless it gives false; a key not taken does what the area does, and Shift+Enter always makes a new line. When the
  page sets the area's text (emptied once sent, a word replaced by a mention), the caret stays before what changed,
  follows its text after it, and goes after what was put where it was. Without keys, the area as before.
- `web.TextArea(v, rows = 1, grows = 8)`: a field that grows with its text, a line for each line it holds (a long line
  counting as the lines it breaks into), from `rows` (the least) up to `grows` lines, where it scrolls as it does past
  `rows`; what is under it moves with it. Without `grows`, the area as before. In the TextArea chapter, in English and
  French.
- `web.TextArea(v, selection = s, focus = f)`: `s`, a signal of `[from, to]` (the letters before each end of the
  selection, `to` at the caret), set by the area as its caret moves and by the page to put the caret or select; set
  with `v`, it wins over where the caret would go, and that change is one step of Ctrl+Z. Each change of `f` gives the
  area the focus, its caret at the end of its text or at the selection set with it; the value `f` has when the area
  first shows gives none. In a browser, the `<textarea>` takes the page's selection when it takes the focus, from a
  click as from `focus`. Without them, the area as before. In the TextArea chapter, in English and French.
- `web.TextArea(v, runs = stars)`: a function of the area's text that gives its runs, as `web.Text` takes them (a text
  or `{Text, Font, Strike, Color}`, a color `0xRRGGBB` or a role of the theme), so that `*bold*` shows in bold as one
  types, its stars pale. The area draws each run in its face and color, and breaks its lines, places its caret and its
  selection, goes up and down and follows the mouse with the face of each; its text stays the one typed, for the
  browser's `<textarea>`, its IME, copy and paste, Ctrl+Z and a screen reader. The function is asked once for each
  text, never for a frame where the text stays; runs whose texts put end to end are not the text are drawn as the
  plain text. In a browser, the `<textarea>` of an area drawn in runs no longer shows its own selection, in one face,
  over the page's. Without `runs`, the area as before. In the TextArea chapter, in English and French.
- `web.Button(label, onClick, keepFocus = true)` and `web.IconButton(icon, label, onClick, keepFocus = true)`: a press
  runs the button's function and leaves the focus where it was, as the buttons of a formatting bar over a text: a
  `web.TextArea` keeps its caret and its selection, and in a browser its `<textarea>` keeps the focus, so the keyboard
  of a phone stays open. Tab still reaches the button, Enter and Space press it. Without it, a button as before. In a
  browser, Ctrl+I in a text area goes to its `keys` (`"C-i"`), and the browser's own action for it doesn't happen. In
  the TextArea chapter, in English and French.
- Fixed: in a browser, the caret and the selection of a `web.TextArea` after an emoji or any letter of two UTF-16 units
  were off by one for each between the page and the `<textarea>` (Cesia counts letters as code points, the browser
  as UTF-16 units); both ways now convert. The whole-tree mirror of a page of a text area drawn in runs keeps its flag.
- Fixed: a `web.TextArea` moves its caret, selects and deletes an emoji or an accented letter of several code points
  whole (❤️, 👍🏽, 👨‍👩‍👧, 🇫🇷, the keycaps #️⃣ and *️⃣, an e and its combining accent): Left, Right, Backspace, Delete,
  by a letter or with Ctrl by a word, Up, Down, Home, End, a click, a double click, a drag, a selection that the page
  or the browser sets, and a text that the page changes never leave the caret inside one, and a word too long for its
  line breaks between them. What is one letter is a subset of Unicode's grapheme clusters (UAX #29), enough for emoji and
  accents. A text without them is as before. In the TextArea chapter, in English and French.
- `web.Act(name, args, p, andThen = r -> web.Go("/c/$(r.Id)", p))`: `andThen` is called once with the Ok value of the
  reply when it comes Ok, after the reply's signal holds it, also when the action waited for the page to be back with
  its app; it may set signals and go to another route. An Err never calls it, and stays in the signal. Without
  `andThen`, as before.
- In a stack given a height (web.Fill, a dock's panel), a part that grows takes its whole share even when what it
  holds is shorter: `web.Spacer()` or an empty `web.Grow(...)` pushes what follows it to the foot.
- A text area in a browser: a letter typed right after the page changed its text (Enter that sends a message and
  empties it, a mention put in) goes in at the caret, and no longer brings back the text the page had replaced.
- Three icons more in `web.Icons`, from Lucide: `reply`, `smile-plus` and `forward`, for the tools of a message.
- Five icons more in `web.Icons`, from Lucide: `bold`, `italic`, `strikethrough`, `text-quote` and `smile`, for a
  formatting bar over a text area.
- Emoji keep their own colors in a browser: 👍 ❤️ 😂 in a message, a reaction or a button are drawn as the browser
  draws them, on the page and in its scrollers, no longer as flat shapes in the text's ink, which a light theme made
  dark blobs. The letters around them, and every text without any, are drawn as before. tools/webshot.sh checks them,
  dark and light (tests/web/emoji.html).

### Look

- `web.Motion(item, kind)`, the one way to move a widget, driven by the frame clock: `"fade"` (from clear over 120 ms,
  as a message sent that shows before the server answers), `"panel"` (the same over 180 ms, a panel that opens beside
  the page), `"pop"` (from 0.8 of its size over 160 ms, as a new
  reaction) and `"shimmer"` (a light across it every 1.2 s, as the rows of a list that is coming). In a page theme the
  colors of every widget change in 120 ms, easing out, with no call: a row or a button under the mouse, a chip chosen,
  « Send » turned on. A move belongs to a box (`ui.Moves`); the page asks for a frame only while one moves, so a page
  at rest or starting costs nothing more. With the system's setting of less motion (the browser's
  `prefers-reduced-motion`, `web.Start(still = true)`, the event `{Kind: "motion", Still}`) nothing moves; a new theme
  or new fonts are drawn at once. `headless.Open` draws a page still unless given `motion = true`
  (`tests/motion.test.ce`). SDL draws each step through `web.Frame`; it does not yet hear the system's setting.
- The desk of the page look, to its boards: the light bar of modules deep petrol (`Chrome` `#0e3a3a`, `ChromeRaised`
  `#1a5654`, `ChromeInk` `#b9d3d1`), the light tokens of the boards (paper `#f2f4f5`, selection `#dcefed`, line
  `#e7eaec`, border `#cdd3d7`, ink `#14181c`, muted `#545b61`, mention `#fff4dc`), and roles of their own: `Notice` (a
  band, as the pinned message's), `SoftInk` (the ink on the selection), `SoftHover` (the selection under the mouse),
  `ChromeMark` and `ChromeMarkInk` (the mark of the module shown, the button of the space), `Count` (the fill of a
  count's badge, white on it). Each text reaches WCAG 2.2 AA on what it is drawn on (`tests/contrast.test.ce`).
- The page look's fonts in the browser: Figtree's variable font (every weight from 300 to 900 in one file, as Google
  Fonts serves it and its boards were drawn in, 22,316 bytes of WOFF2 where five faces of one weight each weigh
  62,852), its italic and IBM Plex Mono, four faces in `web/fonts.js`, 90,388 bytes; SDL draws the static TTFs. The
  variable font keeps its hinting, a prep of 6 instructions (116 bytes), and the page look's text is measured and
  drawn as the browser lays out text: on Linux each letter's advance is a whole pixel, rounded as for the face Google
  Fonts serves, the one its boards were drawn in (« Maj Entrée » at 11 is 70 pixels, « nouvelle ligne » at 12 is 77, a
  chip « Non lus 3 » 80). Where a text sits in its line is measured from the font's exact box.
- The icons of the page look at the strokes of its boards: a theme's `IconStroke`, 1.5 on a desk and 1.75 on a phone's
  width (a theme without one draws Lucide's own 2, as before). `tools/icons.sh` draws Ceres's icons again from Lucide's
  SVGs at those strokes, their strokes made outlines, as `src/sdl/fonts/Lucide-15.ttf` and `Lucide-175.ttf` for SDL and
  `web/icons-15.js` (19.8 kB) and `web/icons-175.js` (18.7 kB) for the browser, beside `web/icons.js`; a back-end
  loads only the set its page's theme draws, the first time it draws one of its icons. In the bytes of a frame an icon
  of those sets is the font 8 or 9 (`web.Encoded`, and `web.Encode(items, theme)` given a theme). In the desk's set
  (1.5), the icons that the desk's boards draw at another size than Lucide's are sized to theirs, each axis of the box
  of their lines made the board's, their strokes still 1.5 and their shapes Lucide's: `search` and `send` 12 by 12 in
  16, `bold` 8 by 10, `italic`, `strikethrough`, `code`, `list`, `text-quote`, `smile`, `smile-plus` (12 by 12, the
  board's 14 in a tool's 16), `message-square` and `moon`.
- More tokens of the page look to its boards, each by its name (`web.Tokens.Web`):
  - light `Title` `#0e3a3a`, the bar of modules' petrol;
  - light `Hover`, `RowHover` and `GhostHover` `#e6ecee`, the boards' hover, 8 % under white, and `GhostPress`
    `#d7e0e3`, 13 %: held down, a row or a quiet button is one step past the mouse's, as the boards' states say; light
    `PhoneHover` `#e6ecee`, `PhonePress` `#d7e0e3`. On the press `Faint` is 4.03:1, `Ok` 4.39 and `PhoneDanger` 4.19,
    under AA for the moment a press lasts, as the dark phone's `PhoneFaint` on its `PhonePress` (4.36);
    `tests/contrast.test.ce` holds them to those, every other text to 4.5;
  - light `Faint` and `PhoneFaint` `#646b71`;
  - light `PrimaryHover` `#0e6565`, 8 % darker than the accent, and `PrimaryPress` `#0d5f5f`, 14 %: held down deeper
    than under the mouse; light `PhoneBrandHover` `#0e6565`;
  - dark `PrimaryHover` `#117570` and `PrimaryPress` `#116e6a`, 8 % and 14 % darker than the accent;
  - `Count`: dark `#d93a3a` (white on it 4.55:1; the dark `Danger`, a text's, stays `#f2706a`), light `#c62828`.
  On a phone's width a `web.TabBar`'s count is a badge of `Count`.
- On a desk's page theme a chosen row, a chosen chip and a pressed toggle turn `SoftHover` under the mouse; a field's
  text and placeholder are 2 pixels further in, as a browser's `<input>` holds them; a tip shows after 0.5 s of rest.
- A page theme's chips (`web.Chips`) are one line of pills that never wraps, fading over its last 32 pixels (40 on a
  phone): 28 high on a desk, each edged in the border, its label 13 regular (medium on a phone); the chosen one on the
  selection, edged in the accent, its label bold in `SoftInk`.
- More of the desk of the page look, to its boards, each asked by its option, none guessed from the boxes around:
  `web.IconButton(style = "rail")`, a button of the bar of modules, 40 square, rounded at 10, its icon 20, white on
  `ChromeRaised` (the module shown); `web.Button(style = "pill")`, a reaction in a framed, rounded stack that gives it
  its height, on a desk 12.5 and padded 9, `pressed` (one's own) bold in `Link` on `Soft`; `web.Button(height = 34)`, a
  button of its own height. A primary button is 13.5 bold, 8 between its icon and its label, 12 at its right; a button
  drawn as a field 13.5, its icon 11 in and 8 from its label. The page is dimmed under a dialog in the boards' near
  black (`#0a0c0e` at 45 %). A text set with letter spacing is measured in whole pixels, rounded up.
- A target smaller than 32 by 32 on a desk of a page theme (a chip, a reaction's pill) takes a click within 32 by 32
  around its middle, as 44 by 44 on a phone, its drawing as it was; on a phone the emoji button and the other controls
  drawn as a button (a menu's button, a switch, a check box) take one within 44 too. On a desk it is every small
  target that grows, a link of a line of text and those controls too: a click up to 8 pixels from a small link follows
  it, where nothing else is.
- The parts of a `web.Row` that grow (`web.Grow`, tiles) share what the others leave to the pixel, as a browser's flex
  does: each edge is at the nearest pixel of the shares before it (a half rounded up), so that they end at the row's
  end (four tiles in 282 pixels: 71, 70, 71 and 70, were 70 each and 2 pixels lost).
- A `web.Tile` on a page desk is as the boards' tiles of details: 52 high, its icon 16 and its label 11.5 (56, 20 and
  11 on a phone and in the other themes).
- A key cap of the page look is as the board's `.kbd` (`padding: 0 4px` inside a border of 1): its name 4 from a
  frame of 1 at each side, 10 wider than its name, the frame's foot 2 thick (« Maj Entrée » 80 pixels, as the board's).
- A move of colors whose box is laid out again at another size or shape is dropped (its pairs were the old items').
  The first hit of a palette's list on a desk is active as it is read, never written while the list is laid out, so
  Down goes to the second; the hit the mouse comes over is made active by the mouse's event (a box's hover may give
  `Then`, run once as the mouse comes over that part), so that laying a search box's list out writes nothing.
- `web.Title(size, lineHeight)`: a heading of its own size (16 for a conversation's head) and line height, in its
  level's face.
- `web.TextArea(lineHeight)`: each line that many times its size high, its letters and its caret in its middle (22 for
  14, a desk's composer). Without it, the area as before.
- `web.Dialog(bare = true)`: on a window wider than a phone's, its body alone from edge to edge inside its frame, no
  title drawn (it still names the dialog for a screen reader), no button to close (Escape and a press outside close
  it), rounded at 14 in a page theme: a palette whose field is its head. On a phone it keeps its title and its button.
  `top = true` stands it 96 pixels down in a page theme, the board's.
- `web.SearchBox(inline = true)` in a page theme on a desk is the palette board's: the field is the head, 52 high and a
  hairline, its icon 18, its text 16, the key Esc at its right; the hits 6 in, on lines of 1.5 times the text, their
  kind 12 bold in `Muted` (as both palette boards, #545b61 light and #9aa2a9 dark), the first active once hits came, on `Soft` with the key Enter. A hit may have an `Icon`, a
  `Note` (12, muted, at its right) and a `Key` (a command's keys, a key cap), in every theme (`tests/searchbox.test.ce`).
  The heading of a kind is 30 high, 8 over a line of 18 (1.5 times 12) and 4 under it, so the hits under it are where
  the board's are.
- The ring of the focus of a page theme is 2 pixels of `Link` 2 pixels outside a widget, at its radius, on the desk as on
  a phone, and only when the keyboard brought the focus.
- Options of type: `web.Text(lineHeight)`, each line that many times its size high, as CSS's line-height;
  `web.Text(spacing)` and `web.Title(spacing)`, letter spacing in em, as CSS's letter-spacing, drawn by the browser with
  its kerning (on SDL the text is measured with it, drawn without); `web.Text(figures = "tabular")`, every figure in
  one width; `web.Link(font)`, the face of a link (a name not read, bold), and `web.Link(size, color)`, the size and the
  color of its words (the initials of the space one is in, on its mark); `web.IconButton(ink)`, the ink of a quiet
  button's icon at rest.
- The icons of Lucide keep the room inside their square of 24: `tools/icons.sh` sets each glyph's left side bearing to
  where its outline starts (Lucide's font gives 0 to all, so every icon was drawn at the left of its square, the
  chevron 7 pixels off).
- `web.Wide`'s documentation says to choose between a phone and a desk with `web.LookOf(page).Phone`: `web.Wide` lays
  out both of its parts.
- A page theme on a phone's width (under 760 pixels) takes the phone's look: its roles come from new tokens of `web.Tokens.Web` (`PhoneField`, `PhoneLine`, `PhoneBorder`, `PhoneInk`, `PhoneMuted`, `PhoneFaint`, `PhoneBrand`, `PhoneOnBrand`, `PhoneLink`, `PhoneTint`, `PhoneTintInk`, `PhoneBand`, `PhoneMention`, `PhoneMentionBar`, `PhoneMentionInk`, `PhoneGuest`, `PhoneGuestInk`, `PhoneDanger`, `PhoneHover`, `PhonePress`, `PhoneBrandHover`, `PhoneBrandPress`, `PhoneTintHover`, with `ErrBand`, `ErrInk` and `Face1` to `Face6`), each falling back to the role's own value when a theme lacks it and set by an app like any token; chips on one line 36 high, edged, the chosen one on Soft edged in Link, cut at the edge with a fade; a bar of tabs 69 high with a pill on the current item; icon buttons 44 by 44 with a 22-pixel icon, `style = "primary"`, and `style = "link"` with `count = ...` for a way back that shows the unread beside its chevron; primary buttons as pills; a field-style button on the field's fill; a ring of the focus of two pixels at two pixels' gap, from the keyboard only; `web.Button(disabled = ...)`, which does nothing while it is and says so; `web.LookOf(p).Phone`, which a live part reads to be made once for the phone or the desk; and the faces `"medium"` (Figtree 500) and `"heavy"` (800), which `web/fonts.js` (the variable font) and `src/sdl/fonts` add. Once a page theme's fonts are loaded, `web/ceres.js` measures and draws them as the browser lays out text, each letter's advance rounded as the font's own hinting says, and places them in their lines by the font's exact box (see the variable font above). Nothing else changes on a desk or in another theme.
- What every page-themed app now draws differently on a phone's width (under 760 pixels): a level-1 `web.Title` is 22 pixels and heavy (800); the link of a row that goes to a route (a list's title) is 16; a `web.TextArea`'s text is 16 (a browser zooms on less), on the phone's own lines (its `lineHeight` serves the desk); secondary and ghost buttons have a radius of 12; a field's words (a search's) stand 12 from its icon, as an input's own 2 pixels add; a tab's label is 3 under its pill; a scroll shows no thumb at rest; a target smaller than a finger's (a chip, a reaction's pill, a button drawn small) takes a press within 44 by 44 around its middle, its drawing unchanged; a tab's count is a badge of `Count`.
- `web.Stack` and `web.Row`: `fill`, `border` and `radius` may each be a function, read as the box is laid out and again as what it reads changes, so that a box that looks one way on a phone and another on a desk (`web.LookOf(p).Phone`) keeps its children across 760 pixels: a composer keeps its text area, its focus and a phone's keyboard.
- `web.IconButton(size = ...)` and `web.EmojiButton(size = ...)`: a round button drawn smaller than its target, as the 40 of a phone's composer.
- A line of `web.Chips` of a page theme that its width cuts slides sideways under a finger and the wheel, as far as its ends, and stays there until the chosen chip changes; each chip is as wide as its board's (its edge of 1 pixel counted at each side), on a desk and on a phone. The browser sends a finger dragged across as two wheels: its part down, which scrolls what it scrolled before, and its part across, with `Across: true`, which only such a line takes (elsewhere nothing moves for it); a finger slides the line where the browser doesn't scroll the page itself (a `web.Fill`). In a browser the line takes the mouse's wheel itself (a place of `web.Encoded` that takes the wheel), and at either end of the line, on every back-end, the wheel scrolls the page.
- The light `Faint` and `PhoneFaint` are AA on every ground a page draws them on (`tests/contrast.test.ce`).
- `PhoneBack`, a token of the page look (`web.Tokens.Web`, a field of `web.PageDark` and `web.PageLight`): the page's ground on a phone's width, white in the light look and the same as `Back` in the dark one; an app may set it like any token.
- The wheel over a list that scrolls in a page of the browser no longer goes dead one way: the part of a `web.Wide` with a `phone` that isn't shown is laid out too, over the other, and its copy of the list took the wheel there (and said it couldn't go down).
- `web.Tokens.Web = {Dark, Light, Shape, Type}`, the look of a web page, Celestial's: Figtree and IBM Plex Mono, one
  petrol for the action, a bar of modules (near black in the dark look, a deep petrol in the light one), the list on the
  paper and the conversation on a card, radii of 8, 10 and 12. Its `Dark` and `Light` give a value to every token of
  `web.Tokens.Desktop` and hold the page's own roles: `Chrome`, `ChromeRaised`, `ChromeInk`, `Faint`, `Mention`,
  `MentionInk`. Two themes carry it, `web.PageDark` and `web.PageLight`: the fields of `web.Dark` with those roles and
  `Fonts` (`{Body: "Figtree", Code: "IBM Plex Mono"}`), a text a pixel larger and fields four pixels higher at each
  density. Every text on every surface reaches WCAG 2.2 AA (`tests/contrast.test.ce`), with three values of the design
  moved to the nearest shade of their hue that does: the dark `Faint` `#858d95` → `#8b939a`, the light `Ok` `#2e8a4f` →
  `#267241`, the light `Danger` `#c62828` → `#bb2626`. Nothing changes for a page in another theme.
- `web.App(routes, look = "page")` starts in `web.PageDark`, and `web.SetLook` and the choice kept on the machine give
  `web.PageDark`, `web.PageLight` and `web.System(dark = web.PageDark, light = web.PageLight)` for "dark", "light" and
  "system" (a "light" kept by the desktop look becomes the page's). On a phone's width (under 760) a page theme's
  fields and rows are 44 pixels high, a target for a finger, and follow the window across that width. `look`
  defaults to `"desktop"`: nothing changes for the other apps.
- In a page theme on a phone's width (under 760 pixels) a button draws no key cap beside its label (« Go to… » showed « Ctrl K » on a phone, which has no keyboard); its key still presses it from a keyboard there may be. For the same reason the band of keys doesn't show there (the theme's `Keys` is false), and the page has its height: the band was cut at the window's right edge. A question of changes not saved still asks in it. Nothing changes on a desk or in another theme.
- The page look's fonts, fetched and cut by `tools/fonts.sh` (each download checked by sha256): Figtree v2.0.3 (its
  variable font and its italic 400; no Reserved Font Name, so cut to latin + latin-ext as WOFF2) and IBM Plex Mono 2.5.0
  (Reserved Font Name "Plex": never modified, IBM's own Latin1 and Latin2 split files). `web/fonts.js` holds them in
  base64 and stays within 112,000 bytes (`Load()` adds the four faces to the page's fonts); `src/sdl/fonts` holds the
  whole static TTFs for SDL (Figtree Regular, Medium, SemiBold, Bold, ExtraBold and Italic, IBM Plex Mono Regular).
  Both under the SIL OFL 1.1, their texts beside the TTFs.
- A page theme draws in Figtree and IBM Plex Mono once they load, in the system's fonts until then: its first frame
  never waits for them, and the page is laid out once more when they come (the event `{Kind: "fonts"}` of
  `web.Handle`), its caret, selection and what was typed kept; offline or without `web/fonts.js`, it stays in the
  system's. A `web.Title` of a page theme has a face of its own, `"title"`, Figtree Bold (font 5 of the draw list's
  bytes); its strong face stays SemiBold. On SDL, `sdl.Run` draws an app of the page look in the TTFs of
  `src/sdl/fonts`, a title in Figtree Bold, unless it is given fonts.
- In a page theme, buttons have a radius of 8: `"primary"` in `Primary` with its label in the strong face, `"secondary"` no fill and a frame in `InputLine`; a key cap is code text at 11 in a frame (4) with no fill; fields (`Input`, `Select`, `DateInput`, `TextArea`, a field-style button) are filled with `Input`, framed in `InputLine` (`InputLineHover` under the mouse) and, with the focus, framed in `Focus` after a 3 pixel halo (`Err` when wrong; a field-style button has the ring of any button, a frame of 1 pixel in `Focus` and a halo of 1 pixel); a `web.Link` is strong ink, underlined in `Link` only under the mouse. Nothing changes in another theme.
- In a page theme, a `web.Pill` of tone `"Accent"` is a solid badge (white and strong on `Primary`) and one of tone `"Warn"` is drawn in `Mention` and `MentionInk`; `web.Chips` are separate pills, as the chips' entry above says; on a box filled with `"Chrome"`, a ghost or icon button is in `ChromeInk`, raised in `ChromeRaised` and white under the mouse, and a secondary one raised and white; a `web.TextArea` under a box with a `border` draws no fill and no frame of its own, and that box is framed in `Focus` with a 3 pixel halo around it (never over its inside) while the area has the focus, so `web.Stack([area, tools], border = "Line", radius = 12)` makes a composer. Nothing changes in another theme.
- In a page theme, `web.Menu`, `web.ContextMenu`, `web.Dialog` and the panel of `web.EmojiButton` are cards of radius 12 filled with `Raised` and framed in `Line`, over a shadow at alpha 50 (a menu's rows keep the radius 8 of a control, the active one in `Soft` with its label in ink); a `web.Tooltip` is rounded 8 and has no shadow, the page look keeping those for menus, dialogs and the tools of a `web.Chat`, whose strip is rounded 8 and framed in `Line`; the list of a `web.SearchBox` is a card of the same kind, puts the hits of one `Label` that follow each other under a heading, the label at 12 pixels, strong and `Muted`, instead of writing it at the right of each (Up and Down go from hit to hit), lights the active hit in `Soft` with its text in ink, and draws the words found strong in `Link`. Four icons on every look, `bell-off`, `square-pen`, `at-sign` and `pen-line`: `web.Icons` names 170 icons of Lucide 1.81.0, in `src/sdl/fonts/Lucide.ttf` and `web/icons.js`. Nothing else changes in another theme.
- `web.Menu(label, items, icon = missing, style = missing, bare = false)`: with `bare = true` and an icon, the menu's button shows only its icon, in an icon button's square (as `web.IconButton`), `label` being what a screen reader says of it (a button that opens a menu, expanded while it is open, as before). In a page theme it draws no chevron, as « ⋯ » or « 😊+ »; in another theme its chevron follows the icon. Without `bare`, a menu's button is drawn as before.
- `web.Button(…, pressed = missing)` and `web.IconButton(…, pressed = missing)`: `pressed`, a boolean, a signal or a function that gives one, makes a toggle (mute, pin): its node says `Pressed`, true or false, followed as it changes (`aria-pressed` in a browser, with or without `web/plus.js`), and while it is pressed it is drawn on `Soft`, its label and icon in `Link`, in every theme, with no frame in `web.Dark`, `web.Light` and a page theme (the plain look's and a toolbar's keep theirs). `web.Tile(icon, label, onClick, pressed = missing, key = missing)`: one button, its icon (20 pixels) over its label (11 pixels, on one line, cut with « … » as `web.Text(…, lines = 1)` cuts a text), as wide as its place (the tiles of a `web.Row` share it) and 56 pixels high, for the actions of a panel and the controls of a call; a screen reader reads one button named by its whole label. In a page theme it is framed in `Line` with a radius of 10, `Hover` under the mouse, `Soft` and `Link` while pressed, with the page's focus ring; in another theme it is flat, as a ghost button. A button without `pressed` is drawn as before.
- A pressed toggle (`web.Button`, `web.IconButton` or `web.Tile` with `pressed`) answers the mouse in every theme: it keeps its `Soft` and its `Link`, with a shade of its `Link` over the `Soft`, at alpha 20 under the mouse and 40 held down; it looked the same.
- `web.TabBar(items, label = "")`: the ways between the pages of an app on a phone, at the foot of its window. Its items are `web.Item(label, icon = …, to = …, count = …)`, a list or a function that gives one, side by side, sharing the bar's width; each is a link (a click or Enter goes to its route as `web.Go` does, Ctrl or the middle button opens it in a new tab in a browser, Tab reaches each), its icon (22 pixels) over its label (11 pixels, cut with « … »), its count in a small badge of the accent at the icon's top right (of `Count` on a phone's width in a page theme). The item of the route shown, chosen as `web.Nav` chooses, is current (`aria-current="page"` in a browser, `Current` of its node), drawn in `Link` with its label strong, the others in `Muted`; quiet, without a frame or a fill but `Hover` under the mouse and the ring of the focus, on `Panel` under a line of `Line`, 56 pixels high (69 on a phone's width in a page theme, the current item in a pill); in every theme in its own roles. A screen reader reads a navigation named by `label`.
- `web.Row(…, to = missing)` and `web.Stack(…, to = missing)`: a box that goes to a route on a click anywhere in it that no child takes, as a row of a list of conversations (a button inside keeps its own click); in a browser Ctrl or the middle button opens the route in a new tab. Under the mouse, over its children as over itself, the box is filled with `Hover` at its radius, held down with `Pressed`; a box with a fill (a row chosen, on `Soft`) keeps it, shaded with its ink over it, as a pressed toggle. The box is no stop of Tab and has no node of its own: a `web.Link` to the same route inside it is its one stop of Tab (Enter goes, the box is ringed at its radius) and, for a screen reader and in a browser, stands over the whole box, as a stretched link of a web page. Without `to`, a row and a stack are as before; other links are still no stops of Tab.
- `web.Stack(…, width = w, phoneFill = true)` and `web.Row(…, width = w, phoneFill = true)` keep `w` on a window of 760 pixels and more and fill the place they are given on a phone, laid out again as the window crosses 760: a list 300 pixels wide beside a conversation on a desk and as wide as the window on a phone is one widget, mounted and laid out once. Without it, a width holds at every width, as before.
- A `web.Row` (one that wraps too) counts no gap beside a part of `web.Wide` that takes no room: hidden on a phone, or the empty part of `web.Wide(web.Stack([]), phone = x)` on a desk, as a `web.Stack` already did; what follows it moved by a gap (the top bar of a `web.Shell` on a desk starts 4 pixels further left). A part of no width of another kind keeps its gap.
- `web.Text(x, lines = n)` shows `n` lines at most: a text that needs more has its `n`-th line cut where it and « … » fit the width (a word wider than the width cut inside it the same way), between two letters as a person sees them, the spaces before « … » dropped; a text of runs keeps each run's face and color up to the cut, and « … » takes those of the run it follows. `web.Link(label, to, lines = 1)` cuts its label to the room it is given the same way. In a `web.Grow`, such a text or link takes its share of the row even when it fits, so that what follows it (pills, a time) is at the row's right edge. The cut is measured, made again when the width or the fonts change, and a screen reader reads the whole text. Without `lines`, a text and a link are laid out as before.
- `web.Title(x, level, lines = n)` cuts a heading to its room with « … » exactly as `web.Text(…, lines = n)` does: it stays a heading, a screen reader reads its whole text, and in a `web.Grow` it takes its share of the row.
- `web.SearchBox(…, inline = true)` lays its hits in the page, under its field, instead of over it: as wide as the search box's place, as tall as what it shows (nothing while it is closed, the line of « no results » or « searching » in its place), with no card and no shadow of its own, so that what follows it goes down, as the hits of a palette in its dialog. Its hits are drawn as over the page (in a page theme, under the heading of their kind, the active one in `Soft`, the words found strong in `Link`); the keys and what a screen reader is told (a combobox that controls the listbox, its active descendant the hit active) are the same. Without `inline`, nothing changes.
- A `web.SearchBox` whose search answers later (a signal, as `web.Act` gives) keeps the hits its list shows, and their count, while the reply of a text typed further waits, over the page and with `inline = true`, so that the list (and what follows it in the page) no longer jumps at each key; « Searching… » shows only while there are no hits yet, and after the list was closed (Escape, a hit chosen, the focus gone), whose hits are not kept.
- `web.Dialog(…, top = true)` stands near the top of the window, its top at 12 % of the window's height (48 pixels at least; 96 pixels in a page theme), and stays there as its body grows, as a palette whose hits come under its field: the field doesn't move. It moves up only when it wouldn't fit under that; on a phone (under 760 pixels) it stands as without `top`. Without it, a dialog stands as before.
- A rectangle or a frame whose radius is past half its smaller side is painted in a browser at that half, as it is on SDL: a radius of 999 (the `RPill` of `web.Tokens.Web.Shape`) draws a pill, where it drew nothing.
- A ghost button or a `web.IconButton` alone in a `web.Stack` or `web.Row` with a `border` and no `pad` (the pill of a reaction) fills only the inside of that frame under the mouse, held down or pressed, in its shape, so that the frame stays seen; it covered it.
- In a browser that composes the page without a GPU (Chrome's software compositor: no GPU, or one it doesn't use), the band of keys under an overflowing page is drawn, not white: nothing over the page's canvas says it is opaque any more, under which that compositor dropped the canvas outside it too. A scroller over the canvas is transparent and its tiles are canvases with alpha (painted opaque, the same pixels); the canvas's hole holds the scroller's background, painted at the end of the frame. A scroller under the canvas (a dialog over it) is opaque, as before. With a GPU the page is drawn as before, pixel for pixel.
- In a browser, Ctrl or the middle button opens a link inside the page's scroller in a new tab too: it found only the links outside it since the page became a scroller of the browser. Of the links and the controls under the press (menu items, text areas and `button` roles among them), the smallest is the one pressed, so that a button inside a row that goes to a route is pressed as itself. A link counts only where its scroller shows it (not scrolled under a header or the band of keys); a press in a dialog, a menu or a list over the page presses only what is in it, the topmost; and a modal dialog leaves nothing of the page under it to press.
- In a browser, a text is measured as it is drawn, at its size times the device's pixel ratio, in whole css pixels: at a ratio of 2 (a Mac, most laptops and phones) a text measured at its css size was up to some pixels wider or narrower than drawn, so that the parts of a text of runs (a strong or marked word in a line) had a hole or an overlap between them and a line could break or be cut at the wrong place. A new ratio (the page zoomed, the window on another screen) lays the page out again, measured at it, and the canvas takes it.
- Every `web.Link` is a stop of Tab, in every theme (WCAG 2.1.1): Tab reaches it in the order of the page, Enter follows it, and in a browser Ctrl or Cmd and Enter opens it in a new tab, where the browser lets a page open one. In the focus that the keyboard brought it is ringed at its box, two pixels each side of its label, at the radius of a control (8 in a page theme). The link of a box that goes to its route (`web.Row(…, to = …)`) stays that box's one stop, ringed at the box. A click on a link still leaves the focus where it was. Ctrl or Cmd with a click or Enter, and the middle button, open in a new tab only a route of the page or an address of `http:`, `https:` or `mailto:`: a link of another scheme (`javascript:`, `data:`) opens nothing (tests/web/glue.js).
- The book's chapter The page look, in English and French: how to turn it on, its tokens and roles, what each widget does in it, a messaging page (list, conversation, menu, dialog, palette, tab bar) checked headless, its fonts, their budget and their licenses, `tools/fonts.sh`. Its pictures, dark and light, come from `tools/docshots.sh` (`tools/docshots/look`).
- The browser keeps its keys: F5, F11, F12, Ctrl or Cmd with R, L, + - = 0 (zoom, with or without Shift), Ctrl or Cmd and Shift with I, J, C, R, as Alt+Left and Alt+Right already did, are reserved for the browser (reload, full screen, developer tools, the address bar, zoom) and never reach the page, so a `web.Button` can't take them (the examples use "f2" now); every other key is the page's as before (tests/web/keys.js, which tools/webshot.sh runs with tests/web/glue.js); a key event without a key (as an autofill may send) is left to the browser. In a window of SDL the F-keys are named `"f1"` to `"f24"`, as in a browser, so a button's `key = "f2"` answers there too.

### Drawing

- `web.Shadow(x, y, blur, spread, color, alpha, inset)` draws CSS's box shadows around a `web.Stack` or a `web.Row`
  (`shadow =`, one, a list, or the name of a lift of the theme: `"tile"`, `"menu"`, `"dialog"`, `"card"`, `"raised"`):
  blurred as a browser blurs them (a Gaussian of half the blur, the analytic shadow of a rounded box after Evan
  Wallace), rings (a spread without a blur), inset rings and inset bars (an active tab's), never under the box, none in
  forced colors. A theme with lifts (`web.PageLook(lifts =)`) puts them under its menus, dialogs and tips instead of
  the offset shades. In the browser a shadow is one quad of the same draw call (op 14); SDL makes its mask once for
  its numbers. The shadows of the boards match Chrome's CSS within the pixel tool's exact zones
  (`tests/know-draw.test.ce`; `tests/web/know.ce`, route `/shadows`).
- `web.Vector(shapes, width, height, view, fit, label)` draws SVG path data as a browser draws an inline `<svg>`:
  `web.Shape(d, fill, stroke, width, cap, join, dash, alpha, rule)` (M L H V C S Q T A Z, absolute and relative),
  `web.Circle` and `web.Ellipse`, painted in order, the fill of each before its stroke; `view` is the viewBox, `fit`
  `"meet"`, `"slice"` or `"fill"` as preserveAspectRatio, the stroke's width in the view's units. A drawing without
  a label is an adornment that a screen reader skips; with one it is an image of that name. In the browser each shape
  is a mask that the browser's own canvas draws once, over the part of the box it covers, kept in the atlas of the
  texts and tinted (ops 15 and 17); SDL fills by scanlines and strokes by quads, without smoothing. A line item with a
  `Dash` is now drawn dashed, in the browser and in SDL. The sky banner, the value chart and the import graph of the
  boards match Chrome's SVG within the pixel tool's exact zones (`src/web/path.test.ce`, `tests/know-draw.test.ce`;
  `tests/web/know.ce`, route `/vector`).
- A `web.Stack` or a `web.Row` takes `borderWidth` (one width, or `[top, right, bottom, left]` as CSS's shorthand: a
  key cap's thicker bottom, one side alone), `borderStyle = "dashed"` and `clip = true`. A border is drawn inside the
  box, over its padding, its inner edge round at the radius less the widest side, its widths snapped to whole device
  pixels as CSS snaps a border's (1 at least). Dashed is Chrome's rule: dashes 3 times the width (2 times from 3 pixels),
  gaps 2 times (1 time), stretched so that the line holds whole dashes; round corners one closed line from the left end
  of the top side, square ones a line for each side, from a dash to a dash. `clip` cuts the children to the inside of
  the border, at its round corners (op 18, a group with a radius, after op 16, an edge). The plain one-pixel border
  stays as it was. The boards' key cap, rings, dropzone and the Question dialog's clipped corners match Chrome's CSS
  within the pixel tool's zones (`tests/know-draw.test.ce`; `tests/web/know.ce`, route `/borders`).

### Text and editor

- The runs of a `web.Text` take more keys: `Back` and `Radius`, a background behind the run, and `Pad`, room around its
  letters inside it (a reference of a formula on its tint, a word found marked); `Underline`, the font's line under its
  letters, a wave 2 pixels high every 4 (`Style: "wavy"`), or a rule along the bottom of the run's box as CSS's
  `border-bottom` (`Place: "box"`, a link of a page); `Href`, a route or an https or mailto address: the run is a link,
  a stop of Tab that Enter follows, a click on any of its lines goes there (an address outside the app in the
  browser's tab, in the system's browser from a desktop window, kept by `headless.Opened` in a test), Ctrl or the
  middle button opens a new tab from any of its lines, and the hidden DOM has a `link` of its name after the text (any
  other address, `//host` too, links nowhere; a `web.Link` to a route that doesn't start with `/` still routes);
  `Size`, its own size on the line's baseline, the line as tall as its tallest run; `Atom`, a chip held whole on its
  line (`{Atom, Label, Icon, Tone, On}`), drawn on its tone's soft fill, `On()` on a click or Enter. Text without them
  draws as before. A formula, a paragraph of links and a marked snippet of the boards sit where Chrome draws them, a
  pixel aside at most (`tests/know-runs.test.ce`; `tests/web/know.ce`, route `/runs`).
- `web.TextArea(v, runs = …)` draws every key of its runs as `web.Text` does: backgrounds, underlines and waves, links,
  sizes of their own (a line as tall as its tallest run, the next under it), chips; its caret is as tall as the letters
  before it, and its caret, its selection and a click go where those letters are drawn. Ctrl (Cmd) and a click, or the
  middle button, on a link of its runs opens it in a new tab, as on a link of a `web.Text` (the back-end's new
  `page.OpenTab`; a desktop window, which has no tabs, follows it); a click alone puts the caret.
  PgDn and PgUp go a view less one line, by the heights of its lines, so a page of tall lines is not passed over; the
  lines are measured again only when the text, the width, the size or the look changed, not when the caret moves.
- A press of the mouse says whether Ctrl (or Cmd) and Shift are held, in a browser and in a desktop window as a test
  could already say it, and a desktop window's Cmd is Ctrl for its keys too, as a browser's is (Cmd and C copies):
  Shift and a press stretches the selection of a text area or a `web.Selectable`, and a grid's rows are chosen one by
  one (Ctrl) or in a run (Shift) with the mouse there too.
- `web.TextArea(v, suggest = (text, caret) -> …)` suggests completions at the caret: the function gives `missing` or
  `{From, To, Options}`, each option a `web.Command`, which takes `insert`, the text put in place of the letters
  `From` to `To` with the caret after it (`on()` runs when it has none), and `about`, a text or a widget that says what
  it is. A popup lists them under the caret's line (over it when there is no room), at most 8 of 30 pixels before it
  scrolls, under the titles of their groups, with their icons and keys, and a pane at its right about the one active
  (under the options in a window of a phone's width); Down and Up move, Enter or Tab take it, Escape closes it until
  the text changes, the mouse makes an option active and a click takes it. The focus stays in the area; for a screen
  reader it controls the popup's listbox (`aria-autocomplete`, `aria-controls`, `aria-activedescendant`) and hears
  how many options there are each time they change (« 2 suggestions »).
  (`tests/know-suggest.test.ce`; `tests/web/know.ce`, route `/suggest`, the formula line of the Formules board.)
- A new package, `doc` (`use src/doc`): a document of rich text without any UI, which the editor, a server and the
  readers of Markdown and HTML share. `doc.New(blocks)` holds blocks (`doc.Block(id, kind, runs, attrs, kids)`:
  paragraphs, headings, lists, to-dos, toggles, quotes, callouts, code, columns, tables, dividers, or an app's own
  block), whose runs are text with marks (`doc.Run`, `doc.Mark`: link, bold, italic, underline, strike, code, color,
  highlight, comment, in that order, code keeping only link and comment) or atoms (`doc.Atom`, one character). Steps
  change it, naming blocks by id and characters by offset: `doc.Replace`, `doc.AddMark`, `doc.RemoveMark`,
  `doc.Insert`, `doc.Remove`, `doc.Move`, `doc.Set`, `doc.Split`, `doc.Join`. `doc.Apply(d, step)` gives `Ok` of the
  next version, the step in its log (the last 256), or `Err` of why not; `doc.Invert(step, before)` the step that
  undoes it; `doc.MapPos(pos, step, bias)` and `doc.MapSince(pos, d, version)` carry a position `{Block, Offset}`
  through steps. Its design follows ProseMirror's (MIT); the code is our own. (`tests/doc.test.ce`,
  `src/doc/steps.test.ce`.)
- `doc.History(limit)` keeps what a person did in groups, to undo and redo: `doc.Record(h, steps, before, at, kind)`
  joins letters typed one after the other within 0.5 s into one group; `doc.Undo(h, d)` and `doc.Redo(h, d)` give the
  document, the history and the steps to send to the others. `doc.Others(h, steps)` tells the history what a colleague
  did. What each person did is kept as facts of that person's own act: this letter was put in, this line was removed,
  joined there, moved here. An undo turns one's own act off and a redo turns it on again, nobody undoes what another
  did, and the page is what the facts that are on give. So an undo takes away what one put in oneself, gives back what
  one took away, and leaves the rest; undoing all then redoing all gives the same document. What a colleague removed
  stays removed, whatever one undoes; text of one's own that an undo or a redo can't show for that reason is in
  `Dropped`, which `doc.Undo` and `doc.Redo` give too. Text in a line that somebody turned to a divider or an image is
  not lost: it is a paragraph just after it (its id is the line's and `~`), and goes back in the line when that is
  undone. A history forgets what none of its groups can give back, so it grows with the document and its groups, not
  with the length of the session. An app may keep a history in memory beside the blocks and the version of its document,
  and use it with the document read again at that version; it isn't made to be written as JSON. (`src/doc/saved.test.ce`.)
  `doc.Rebase(d, local, over, bias, shown)` replays steps not yet confirmed on `d`, the document once those confirmed
  first were applied, and gives `{Doc, Steps, Dropped, Over}`; `shown`, the document the person sees, says what the
  undos among them undo. Each letter and each block has an identity of its own (after Yjs's YATA, Automerge's Peritext
  and Fugue; our own code), so a change is made to the very letters it was made to, wherever they went. A step that
  does more than it can say, as an undo does, has a field `Did` that says it to the others; a server hands it on as it
  came, and a client that doesn't know it applies the step alone and has the same page. Such a step may change nothing
  on the page (`{Step: "steps", Steps: []}`): it is to send all the same. A step of `over` may have `By`, a whole number
  from 2 on for the person who made it (2 when it isn't said): the server puts it there from who sent the step, never
  the client. A `Did` that can't be, or a `By` of less than 2, is an error of `doc.Apply`, and the step is in `Missed`. `Dropped` has the steps whose text is gone though nobody
  who saw it took it away, for an app to show it, to keep or let go: one's own when a colleague removed its line, and,
  with `Theirs` true, a colleague's in a line one removed. Of a step with `Did`, or of several steps in one, it has the
  lost letters alone. A step of several, `{Step: "steps"}`, is one step and one version, waiting or not. Text put
  in at one place, two Sets of one field and two Moves of a block are decided by `bias`. With one server that puts all
  steps in one order, every client ends on its document.
- `doc.Received(shown, base, pending, over)` is all that a client of `web.Editor` calls when steps of others come: it
  gives what to keep (`Doc`, `Base`, `Pending`), what was `Dropped`, and `Missed`, the steps that don't apply to
  `Base` (some were lost on the way: read the document again). The editor given `Doc` keeps its caret and its undo
  right by itself; set to any other document (read again, rebuilt, of the same version or not, with a log or not), it
  compares the two and does the same. `doc.Since(was, now)` gives the steps from one document to another, for another
  view that keeps its place. `doc.Replayed(h, r)` gives the history right after the replay `r`, for an app that keeps
  a history itself.
- An inner fault of `doc` stops no page and no server: `doc.Apply`, `Record`, `Undo`, `Redo`, `Others`, `Rebase`,
  `Replayed` and `Since` give an `Err` that says so (`doc.IsFault(x)`), and what they were given is as it was.
  `doc.Received` gives back what the client kept, all the steps that came in `Missed`, and the text in `Fault`. `web.Editor`
  keeps the document and what was typed, begins a new history, and tells the app by `onMissed(why)`, for it to read the page
  again; `Received` says what to do then with the steps not confirmed yet. No other fiber runs in the middle of these
  functions, so that a letter typed while a fiber of the app takes the steps of others is never lost: they run by
  `fiber.Run`, and Ceres needs Cesia 1.4 for it. (`src/doc/fault.test.ce`, `tests/know-editor.test.ce`.)
- `doc.Apply` gives `Err` for a step that is malformed (a field missing or of another type, a block without an id,
  marks that would write other letters) or that would hide text (a block that has some turned to a kind without text,
  or cut into one), so a server can apply what it receives; removing or putting back thousands of blocks costs one
  walk of the document.
- `doc.Rules(d, pos)` gives the steps of the Markdown shortcut that ends at the caret:
  `# ` to `### `, `- `, `* `, `1. `, `[] `, `> `, three backquotes and `---` at a block's start, `**bold**`,
  `*italic*`, `_italic_`, `` `code` `` and `~~strike~~` in the text, none in code; `doc.Rules(d, pos, id)` names the
  block put after a `---`. (`tests/doc.test.ce`.)
- `doc.FromMarkdown(text, prefix)` and `doc.ToMarkdown(d, other)` read and write CommonMark with GitHub's task lists
  and tables (headings, paragraphs with their marks and links, nested lists, to-dos, quotes, fenced code, rules,
  tables; an app's block written by `other`), its blocks read by Ceres itself (setext headings, code indented by 4
  and lazy lines too), so that a page compiled to WebAssembly reads Markdown as well; each sign costs its own
  length, so a long paragraph full of marks is read at once (one pass finds where a sign may close).
  `doc.FromHtml(html, prefix)`
  reads what Notion, Word and Google Docs copy or export, tolerantly: tags left open close as HTML closes them,
  unknown tags give their text, scripts, styles, comments and every attribute go, a link keeps only what `doc.Href`
  keeps (http, https, mailto, a route of the app, `www.` given `https://`, none with a control character nor a
  route that begins by `//` or `/\`: the one rule of a link's address, the
  editor's too); Notion's callouts, toggles and to-dos, Google Docs's bold and italic in spans and its indented
  items, Word's lists (paragraphs of `mso-list` level n). `doc.ToHtml(d, other)` writes it back, escaped, a callout's
  icon as Notion's, and `doc.ToText(d)` gives its plain text; `doc.ToMarkdown` escapes what would come back as something
  else (a paragraph « 1. x » or « --- », bold with spaces at its edges, code holding backticks, a | in a cell, an
  address with parens). `doc.Slice(d, from, to)` takes the part between two positions (cells cut out of their table
  as paragraphs), and `doc.PasteSteps(d, at, slice, prefix)` the steps that paste one: its first block joins the
  text before the caret, its last the text after it; « --- » typed in a block that holds others stays text.
  (`tests/doc.test.ce`.)
- `web.Editor(d, label, client, ...)` draws a document of package doc as a knowledge tool's page: paragraphs 16/1.6,
  headings 1 to 3 (30, 24, 20), lists with the browser's disc and numbers 22 in, to-dos with a check and their done
  text struck, toggles, quotes with their bar, callouts and code on a soft fill, dividers, tables and columns 24
  apart, nested blocks 24 further in (a block written right to left has its marker, its bar and its pad at its
  right, its kids further in from the right); marks drawn as runs (bold, italic, underline, struck, code, links on
  their rule, the palette's colours) and atoms as chips. `render(block)` draws an app's block (an image, a view) in the
  flow; `placeholder` shows in the empty paragraph that holds the caret. `doc.TextOf`, `doc.HoldsText` and
  `doc.Place` give a block's text, whether it holds one, and where it is. (`tests/know-editor.test.ce`, route
  `/editor` of `tests/web/know.ce`.)
- The editor edits: a caret of 1.5 that blinks (still under less motion), a click, a drag across blocks, a double
  and a triple click, Shift and a click; the arrows by letter and by line with their column kept across blocks, Ctrl
  (or Alt, macOS's Option, which then goes back in no history) by word, Home, End, Page Up and Page Down by what
  shows less a line, Ctrl+Home, Ctrl+End, Shift extending, the scrolls and the page following the caret; Enter cuts
  a block (the next item of a list, an empty item a paragraph), Shift+Enter a line, Backspace and Delete join blocks
  or turn an item or a heading a paragraph (Backspace at the start of code does nothing), Tab and Shift+Tab nest;
  Ctrl+B, I, U, Shift+S and E mark; Ctrl+Z and Ctrl+Y undo in groups; Ctrl+A the block then all; Markdown's shortcuts as they are typed; an IME's composition drawn underlined in place and one step once
  committed (the glue tells it, `web/plus.js`). Each group of steps goes to `onSteps`. (`tests/know-editor.test.ce`.)
- The editor copies and pastes: Ctrl+C and Ctrl+X put three forms on the clipboard, its plain text, its HTML and the
  part of the document itself (`application/x-ceres-doc`), and a paste takes the best there is: that part whole (its
  marks kept; read as outside input, since any page can put it on the clipboard: each block built again and checked,
  its shape, the kinds and attrs a document has, links to the web, a mail or a route of the app only), else the HTML
  (Notion's, Word's, Google Docs's), else the text, read as Markdown when a line starts as Markdown's blocks do, else
  a paragraph a line; pasted in an empty paragraph, the first block gives it its kind. In a
  browser the glue fills and reads the clipboard's events (`web/plus.js`); elsewhere the app's clipboard does
  (`clip`'s `Write` and `Read`, `headless.Open(clip = ...)`). Files dropped on the editor show a line where they go
  and reach `onFiles(files, at)`, `at` `{After: block}` (or `{Before: block}` at the start of a list of blocks); files
  pasted, `at` the caret. Enter after a done to-do makes one not done. (`tests/know-editor.test.ce`,
  `tests/encode.test.ce`.)
- The editor's `suggest(trigger, query, at)` gives the options of a popup (suggest.ce's, as web.TextArea's) after
  `/` (at a block's start or after a space), `@` and `[[`, `query` what follows, `at` where the trigger is: a command's
  `insert` is runs put in place of what was typed (a mention, a link to a page), a text, `{Blocks}` added after the
  block, or `{Kind, Attrs}` the block turned that kind (its colours kept); without one, `on()` runs, as the
  palette's does (the app has `at` from `suggest`). Escape shuts the popup, as do two words that find nothing; the
  trigger then stays as typed. A screen reader has the editor as a combobox of the popup's listbox. An atom is drawn as a chip with its icon (a mention a user in the mentions' tone, a page a file,
  a date a calendar), counts as one letter for the caret, and Backspace after it selects it before it goes.
  (`tests/know-editor.test.ce`.)
- The editor's blocks have handles 44 to their left when the mouse is over them: `+` adds a paragraph under the
  block with `/` typed in it, so the commands open; `⋮⋮` lifts the block once the mouse moves 4 pixels (a line of 2
  shows where it goes, Escape puts it back), and a click on it opens the block menu: Delete, Duplicate (Ctrl+D), Turn
  into, Colour (the palette's roles for the text and the background, `Color` and `Back` of the block's attrs, drawn
  as such), Copy link to block when the app gives a block its address (`blockLink(block)`, put on the clipboard;
  without it the item does not show), then the app's `blockMenu(block)` items. A block dropped between two others
  moves in one step; at the left or the right fifth of a block it makes columns with it, or a column more in its
  columns, and a column left empty goes. Escape selects the block of the caret whole, as does a drag from the margin,
  or Shift and a click on a handle; the blocks selected are filled, and Up, Down (with Shift, one more), Delete,
  Ctrl+C, X, D, Tab and Ctrl+Shift+Up and Down act on them; typing goes back to the caret. Ctrl+Shift+Up and Down
  move the caret's block too. By keyboard alone: Ctrl+/, the menu key or Shift+F10 opens the block menu, Ctrl+Enter
  ticks a to-do or opens a toggle, Enter on an app's block selected whole goes into its widget and Escape comes back,
  and Tab where nothing nests lets the focus leave the editor. A block moves through web.Draggable's one lift
  (`src/web/dnd.ce`): by `⋮⋮`, by a finger held still on it, or by Space on the block selected whole, then Up and
  Down among the blocks of its level, Left and Right to the level before or after in the page (the top, a column,
  the blocks under a block), Space or Enter to drop, Escape to put it back; each place is said (« un lifted, position
  1 of 3 in Page »), the ghost of its name follows the pointer, and the page scrolls when the pointer nears its edge.
  Ctrl+Shift+Up and Down say where the block went. (`tests/know-editor.test.ce`, `tests/web/editing.html`.)
- A selection of text in the editor shows the format bar over it (under it at the window's top): 32 high, a menu's
  lift and radius, Turn into ▾, Bold, Italic, Underline, Strikethrough, Code, Link, Colour ▾ and, with `comment`,
  Comment, which runs `comment({From, To})`; a mark the whole selection has is lit. Alt+F10 puts the keys on it (the
  arrows, Home, End, Enter, Escape back to the text); a screen reader has it as a toolbar. Ctrl+K, or Link, opens the
  popover of a link: an address typed, or a page `suggest("link", query, at)` offers (its `to`; a page without one,
  or with one that makes no link, is not offered), Enter sets it, an emptied field takes the link away; with nothing
  selected the link goes in at the caret. An address is kept as a link may lead: of the web or a mail as it is, `www.`
  (or a name with a dot) with `https://` before it, a route of the app as it is; `javascript:`, `data:` and the like
  make no link. A link under the mouse shows a popover: its address, open, copy (the address as it is), edit, remove;
  Alt+Enter (Enter when read only) opens the link at the caret, and a screen reader has each link of the text as a
  link of its own. While Alt+F10 or Ctrl+K hold the keys, the browser's focus is on the bar's tool or in the field of
  the link, so a screen reader says where they are.
  Colours are the roles of the theme's `Palette` (default, gray, brown, orange, yellow, green, blue, purple, pink, red,
  each `[text, background]`), never free ones: the marks `color {Role}` and `highlight {Role}`.
  `web.PageLook(palette = ...)` gives a theme its own; without it, Notion's light or dark ones; forced colours draw
  them in the system's text, as they do a comment's line (the token `CommentMark`), a to-do's check (`ChosenInk`) and
  a peer's name (`FaceInk`). `cesia do pixels shoot --hover X,Y` moves the mouse without a button.
  (`tests/know-editor.test.ce`.)
- The editor reads well to a screen reader: a `textbox` of many lines (`aria-multiline`, a `<div>` in the page)
  named by its label, holding its blocks: headings at their level, lists and items at theirs, to-dos as check boxes
  (a screen reader's click ticks them), toggles as buttons that open, tables, separators, an app's block by its
  widget; the block of the caret is the hidden text area in its place; blocks selected whole are said (« deux
  selected », « 2 blocks selected »). `peers`, a signal of `[{Name, Color, Selection, Id}]` (Id, optional, tells two
  of one name apart), draws the others' carets: a bar of 1.5 in their colour, their name in a flag (11, white,
  radius 2) for 2 seconds after it moves and with the mouse over it, their selection tinted at 0.2. Steps that reach
  the document from elsewhere move the caret, the range of a link's popover and a composition with the text
  (`doc.MapSince`) before it is drawn; the popover closes when its block went, and a caret in a block hidden (a
  toggle closed over it) goes to the end of the text shown before it. What an editor keeps goes with its box. The
  gallery has the editor's pages, `/editor` and `/editor-blocks` (every kind of block, its popup open by « / »),
  which axe-core checks; a browser paints an editor that holds an app's block, its caret over the block's widget
  (`tests/encode.test.ce`). (`tests/know-editor.test.ce`.)

### Drag and drop

- `web.Draggable(item, data, label, handle = missing)` and `web.DropZone(list, accept, onDrop, axis = "y", label)`
  move a widget to another place of a list, or to another list. The mouse lifts it once a press on it (or on its
  handle) moved more than 4 pixels, a finger once it was held still 300 ms; a ghost of it, lifted as a menu, follows
  the pointer and its place stays faded; a zone that accepts what it carries shows a line of 2 pixels where it would
  go (an empty one fills); the scroll under the pointer, or the page, scrolls near its edge. Let go, the zone's
  `onDrop(data, index)` runs, index from 1 to n + 1 among its places as they are; over its own place, nothing runs.
  The keys: Space lifts the widget in focus, the arrows move it in its list or to the list before or after, Space or
  Enter drop it, Escape puts it back. A screen reader hears each step ("Row 1 lifted, position 1 of 5 in Tasks",
  "position 3 of 5 in Tasks", "Row 1 dropped…", "Row 1 back in its place"), in the app's words, and the widget is a
  button that says it can be dragged, named by `label` or, without one, by its item's own words. Under less motion
  no ghost follows the pointer and the scroll near an edge goes by what it shows less 40 pixels at once, every half
  second. (`tests/know-dnd.test.ce`; `tests/web/know.ce`, route `/dnd`.)
- In a browser a finger held still 300 ms on a `web.Draggable`'s handle or an editor's grip `⋮⋮` lifts it, and from then
  on it is the mouse with its button held, which drags; held still anywhere else it runs nothing, no press (a slider
  keeps its value, a to-do its box), and still pans, taps and flings, as before (the page tells the glue it lifted
  something, `Held`). The page asks the widget under the finger first: a kit widget says so by `Liftable`.
- `web.Tree(items, indent = missing, move = missing)` and `web.Item(..., mark = missing, actions = [])`: a row takes
  a mark before its label (a `web.IconTile`) and actions at its right (`web.IconButton`s), shown while the mouse is
  over it or it is chosen with the focus in the tree, always on a phone and once a finger touched the page (a tablet,
  a touch laptop: the glue says a finger's press with `Touch`), inside its treeitem for a screen reader and reached
  by Tab. A level goes in by `indent`, the theme's `TreeIndent` (a page look's token), else 14. With
  `move(key, parent, index)` the rows move: the mouse drags one before or after another (the top or bottom quarter of
  a row), or into one (its middle held 600 ms, which opens it); the keys lift the row chosen with Space, move it with
  Up and Down, put it under the row above with Right and one level out with Left, drop it with Space, put it back
  with Escape; each step is said; a row dragged near the edge of its scroll, or of the page, scrolls it as a
  `web.DropZone` does. In a page look the rows are the boards' sidebar: 28 high a pixel apart, the arrow
  of 12 in the faint ink before a row that has rows under it, its slot kept before a leaf, the label at 14 in the
  medium face, the row chosen on the soft fill. The arrow alone folds a row, on a target of 24; a click left or right
  of it chooses the row. A label too long ends with « … ». An action may be under a `web.Tooltip`.
  `web.TreeHead(label, actions = [])` is the heading over a part of such a sidebar, its actions shown as a row's are.
  (`tests/know-tree.test.ce`;
  `tests/web/know.ce`, route `/tree`.)

### Tools

- `cesia do pixels` shoots a page in headless Chrome and compares it with a reference, zone by zone:
  `cesia do pixels shoot page.html#/route 1440 900 out.png` plays a person first (`--click`, `--key`, `--type`,
  `--drag`, `--lift`, `--dark`, `--eval`) and prints the page's requests and errors; `cesia do pixels compare ref
  ours 1440 900 prefix --zones zones.json` writes the two pictures, their diff and the side by side, prints
  `zone <name> <kind> <share>% ok|off` and fails when a zone is off: an `exact` zone at 0.5 % of its pixels off, a
  `text` zone at 3 % once each pixel looked one pixel around (`tools/pixel/compare.test.ce`). Its work lives in
  `.cesia/pixels`, which git ignores. `tools/webshot.ce` drives Chrome through the same helpers, `tools/chrome`.
- `cesia do pixels` keeps its work in the checkout: `--work DIR` names its folder, `.cesia/pixels` by default, and a
  relative output of `shoot` or `compare` goes under it (`marks.png` is `.cesia/pixels/marks.png`), an absolute one
  where it says; the task may read a sibling checkout (`read=..`), as the app of a project that uses Ceres, and names
  no `/tmp` (`tools/pixel/compare.test.ce`).
- The other tools keep their work in the checkout too, in `.cesia`, which git ignores, never in `/tmp`: `cesia do
  webshot` its browser's profile and axe-core in `.cesia/webshot`, `tools/docshots.sh` its browser's profile in
  `.cesia/docshots` (`PROFILE` still names another), `tools/fonts.sh` its downloads in `.cesia/tmp`
  (`tests/work.test.ce`).
- The Chrome that `cesia do pixels` and `cesia do webshot` start never outlives them: it runs under a guard of POSIX sh
  that ends it when the tool's end of its input closes, the tool closing it (`chrome.Closed`, which asks Chrome to close
  by its DevTools protocol and waits until it is gone) or ending in any way, even killed; Chrome's output goes to
  `/dev/null`, where an unread pipe could hold it (`tools/chrome/chrome.test.ce`).

### Media

- `web.Figure(src, alt, …)`: a picture in the column of a page, sized by its sides, placed, cut, captioned, described, seen in full;
  `web.Lightbox(images, at)`: pictures in full, one after the other, nearer and farther (`tests/know-media.test.ce`).
- `web.FileCard(name, …)`: a file on one line, opened or downloaded; `web.FileSize`, `web.FileKind`, `web.Download` (`tests/know-media.test.ce`).
- `web.Files(item, onFiles, …)` takes files dropped or pasted, `web.ChooseFiles` opens the system's dialog from any button; `web.Sends`,
  `web.Send`, `web.SendCard` and `web.SendPicture` send them and show how it goes, cut and resumed too (`tests/know-media.test.ce`).
- `web.Cover(src, at, …)`: the wide picture over a page, moved in its band by a drag or the arrows, changed, taken off, dropped
  (`tests/know-media.test.ce`).
- `web.Embed(src, title, height)`: a site in https shown in the page, shut in a sandboxed frame, under what the page draws over it;
  `web.Bookmark(url, title, …)`: a link on a card with its picture, or on a line while it is read (`tests/know-media.test.ce`).
- `web.Pdf(src, …)`: a PDF read in the page, its pages, its zoom, its password, the whole window. pdf.js 6.5.438 (`tools/pdfjs.sh`)
  and its data come only once a page shows one, a page's picture only near the window (`tests/know-media.test.ce`).
- `web.Pdf`: its text is chosen and copied, by the mouse, a finger or the keys; its links to the web open apart and those to its pages
  go there, no other is followed; the number of the page is a field. `onWords`, a function or a signal of one, is given the text of
  the document, 2 MB at most (`tests/know-media.test.ce`).
- The corners of a cut of `web.Figure` are controls of 24 pixels, 44 under a finger, by the mouse, a finger or the keys, and its picture
  is not loaded again when the cut changes (`tests/know-media.test.ce`).
- Fix: a card of `web.Popover(…, first = "field")` that opens on a text area has the caret after its text; a page that shows no media
  no longer carries their tables (`tests/know-media.test.ce`).
- `web.Video(src, …)` and `web.Audio(src, title, …)`: the browser's player under Ceres's own bar and keys, a sound with its shape;
  what it can't play is its file on a card. `web/media.js` comes with the first one shown (`tests/know-media.test.ce`).
- An SVG that people send is a file to download, never drawn, for a few lines may freeze a page: `web.FileKind`, `web.Sends`, `web.SendCard`,
  `web.SendPicture` and `web.Cover` say so by default. For an app that vouches for its files, `svg = "image"` in the first two, `svg = true` in
  `web.Image`, `web.Figure` and `web.Cover`, `Svg` in the pictures of `web.Lightbox` (`tests/know-media.test.ce`, `tests/web/media.html`).
- `web.Image` shows the photos of 108 and 200 million pixels, decoded smaller where the browser can; a file that says it is smaller than it
  is, is refused before it is decoded (`tests/web/media.html`).
- `web.Pdf`: a screen reader goes through the whole document, by a link to the next page after those near what shows, whose words are read ahead
  (`tests/know-media.test.ce`, `tests/web/media.html`).
- Fix: a text pasted in a `web.Input` before the browser's focus had followed the page's was lost (`tests/know-media.test.ce`).
- Changed: files pasted while a text field has the focus go to the `web.Files` around it, which had no part in them; without one, nothing
  changes. `web.Upload` counts its tries only while there is a network, so a long cut no longer ends in a failure, and goes on at once when
  the network is back (`tests/know-media.test.ce`, `tests/web/media.html`).
- A site in a `web.Embed` has no origin, so neither cookies nor storage, unless `trusted`; the app's own site never is. No picture stops the
  painter of a page (`tests/web/media.html`, `tools/mediacheck.sh`).
- `web.Pdf`: a document of ten thousand pages opens at once, only the pages near what shows being drawn and described; a damaged page says so
  and the others are read; one enormous page no longer makes the others small; a file that claims more than 50,000 pages stays on its card
  (`tests/know-media.test.ce`, `tests/web/media.html`).
- `web.Image(…, crop, at, state)` draws a part of a picture, says how it covers its box and whether it came; it shows
  `"file:N"`, a file of the page not yet sent. `web.MenuItem(…, note)`, a quiet text at its right.
- Fix: `web.Image` never asked the browser for its picture, one in a `web.Scroll` was drawn in the wrong place, one in a faded stack
  wasn't faded, and one whose height follows its proportions was stretched.

## 0.1.0 (2026-12-10)

The first release: a `[deps]` table at `v0.1.0`, as the README's Install says. Ceres needs Cesia 1.3. Versions below
v1.0.0 are experimental: the API may still change with what real apps teach.

Ceres draws the screens of a Cesia app: a page written once runs in a browser (WebAssembly), in a desktop window (SDL3)
or headless in your tests.

- Widgets for real apps: checkboxes, switches, sliders, a search box that searches as you type, a web app shell with
  its side bar, and a desktop-style dock with tabbed panels.
- Readable by everyone: every text colour of the dark and light looks reaches WCAG 2.2 AA contrast.
- Routes at real paths, and pages that carry on through a dropped connection.
- Tests that drive a page headless and check the contrast of each text it draws.

### Search

- `web.SearchBox(search)`: a field that searches as one types, the ARIA Authoring Practices' editable combobox whose list
  autocompletes. The text is asked once typing rests (0.25 s); the hits come in a list under the field, each its title,
  what it is and a line of its text, the words found in bold (the marks the search gave, or the words typed found in a
  plain text); Down and Up move among them while the focus stays in the field, Enter opens one, Escape closes the list
  and then clears the field, the mouse makes a hit active and a click opens it. A screen reader finds a real
  `<input role=combobox>` with `aria-autocomplete`, `aria-expanded`, `aria-controls` and `aria-activedescendant`, a
  `listbox` of `option`s, and a polite `status` that says how many hits came, none, or that the search failed. While
  the reply waits the list says so. Its page in the book, in English and French.
- `web.Searching(p)` wires it to the search of a Centauri app in one line, `web.SearchBox(web.Searching(p))`: the text
  goes to `GET /search` (`app.Search`) with `web.Act`, a hit chosen to its `Path`; `kinds` and `action` (the admin's
  `GET /admin/search`) choose what it searches.
- A field (`web.Input`) in a region of the kit gives Up, Down, Enter and Escape to the region first (`Field` of the
  kit); the band of keys shows a search box's.
- `tools/webshot.ce` checks the gallery's search box in Chrome with axe-core, after "brun" typed and Down twice: its
  input, listbox, active option and status wired as above; `WEBSHOT_ONLY=searchbox cesia do webshot` checks only the
  pages of the gallery whose route holds the text.

### Routes at real paths

- A page whose canvas says `data-base` (its path in the site, `""` at the root) has its routes as the paths of the
  address with the History API, as React Router's `BrowserRouter` does: `/invoices/42`, no `#`. `web.Go`, Back and
  Forward, `web.CopyLink`, the links of the hidden DOM (followed in the page when a screen reader clicks them) and an
  address opened first all use the path; an address of before, `/admin#/users`, becomes `/admin/users`. The server
  gives the page for every path under the base that names no file (Centauri's fronts and admin do). A page without
  `data-base` keeps its route after the `#`.
- `tools/webshot.sh` plays `tests/web/paths.html` too: a link, Back, Forward, the hidden link, a deep path and an old
  `#` address.

### Elements of a web app

- `web.Checkbox` (mixed too), `web.Switch`, `web.RadioGroup`, `web.Slider` and `web.Range` (two thumbs),
  `web.Progress` and `web.Spinner`, `web.TextArea` (its selection, undo, the IME of the browser), `web.Dialog` (modal,
  the focus kept inside and brought back, Escape), `web.Menu`, `web.Submenu` and `web.ContextMenu`, `web.Tooltip`,
  `web.Grid` (a data grid: cells from the keys, rows chosen, sorted, copied, columns resized, 100,000 rows and more),
  `web.Upload` (files chosen or dropped, each with its bar, stopped, sent again, resumed after a cut, to Centauri's
  `api.Upload`), `web.Image` (the file of the right size and format, lazy, its BlurHash until it comes) and
  `web.Selectable` (texts chosen with the mouse across widgets and copied). Each from the keys of the ARIA Authoring
  Practices, a finger, a screen reader (its role and states in the hidden DOM), dark and light.
- They are a kit loaded by the first of them a page mounts: a page without them holds none of their code.
- `headless.Tell` gives a page what the browser's script would tell it (a file dropped, a picture loaded), and
  `headless.Press` takes `ctrl`; on SDL, what a page copies goes to the system's clipboard.
- `headless.Tree` says what a screen reader hears of a box to check (`checked`, `not checked`, `mixed`) and of a
  value told in words (`says "50 %"`), and `headless.Draw` lists pictures (`image x,y WxH #n`).
- The plain theme (`web.Theme`, and a theme made by hand) has `Soft` (its band) and `Strong` (its ink): a table's
  strong cell and the kit's soft fills no longer need a theme of tokens.
- The book: Elements of a web app, a page for each, a gallery of each in the dark and the light theme.
- Each element names what it is built on: its keys and roles from a pattern of the ARIA Authoring Practices, its
  behaviour from Radix UI's primitives (the controls, the dialog, the menus, the tip), Glide Data Grid (the grid),
  Monaco and CodeMirror 6 (the text area), react-dropzone, Uppy and tus (the upload), BlurHash (the picture) and
  Flutter's `SelectionArea` (the texts chosen); the book's Elements of a web app lists them.
- A tip shows after 0.7 s of rest, at once within 0.3 s of another, and a press hides it (Radix UI's times); Shift
  with an arrow moves a slider as Page Up and Page Down do; Shift with Left, Right, Home or End stretches the texts
  chosen in a `web.Selectable`.
- Fixed: a `web.Progress` told a screen reader "25.0 %"; it says "25 %".
- `tools/webshot.sh` checks the gallery's page of each element with axe-core in Chrome (WCAG 2.2 A and AA, a menu
  open, a tip shown): a single violation fails; the CI runs it (job browser). axe-core is fetched from npm, its sum
  checked, and is no part of Ceres.
- Fixed: a BlurHash's colors rounded up once too often (a step of 1 in 255).
- The book in French: Elements of a web app and the page of each element.

### Read by everyone

- Every text color of `web.Dark` and `web.Light` reaches 4.5:1 (WCAG 2.2 AA) on every surface of the look, the bare
  page's desk among them: the light look's muted text, icons, link and the colors of a state (ok, warning, error,
  information) are darker, the dark look's muted text, link and error lighter.
- `web.Title(x, level)`: the level of a heading, 1 (the page's own) by default, a dialog's title 2; in a browser the
  hidden DOM holds it as `h1` to `h6`, and holds the whole page as its `main` landmark. The page templates say their
  language (`<html lang="en">`).
- In a browser the canvas is hidden from a screen reader (`aria-hidden`): it draws what the hidden DOM says, which the
  screen reader reads; axe-core finds no mistake on the page of any element. A radio says its place in its group
  (`aria-posinset`, `aria-setsize`); only a row takes `aria-rowindex`, only a table or a grid `aria-rowcount`.
- Fixed: a `web.Menu` or `web.ContextMenu` holding a `web.Divider` failed as it opened and never showed. Up on a
  menu's button opens its menu on its last item (Enter, Space and Down on its first). A menu item's key reaches a screen reader
  as ARIA writes it (`aria-keyshortcuts="Control+O"`, which Orca reads as Ctrl+O, not `C-o`). A text of the hidden
  DOM is named by its text alone: no `aria-label` on an element without a role, which ARIA prohibits.

### Scrolling as a system's

- The bar of the page and the bar of a `web.Scroll` (the page of a `web.Shell`, a panel) take the mouse as a system's
  bar: the thumb dragged, a press on the track a window up or down; under the mouse the bar widens and its thumb darkens.
- The wheel scrolls by its pixels, as fine as a touchpad gives them (`Amount` is in notches of 48 pixels, with their
  fractions); a finger drags the page, a tap is a click, and a fling goes on, slower each frame.
- The keys of a page scroll the main `web.Scroll` of a `web.Shell` when nothing else takes them: Up, Down, Page Up,
  Page Down, Home, End.
- A `web.Table` with `height = missing`, as tall as its rows, makes only its rows near the window, made again as the
  window comes near their end: a log of 100,000 lines costs as one of a hundred.
- In the browser, the painter skips what lies outside its clip, so that only the texts in sight go into the atlas, and
  a full atlas starts again between two frames; a new size of the window is painted in the frame that brings it, with
  no frame cleared or stretched.
- In the browser, the page (or the page of a `web.Shell`) scrolls as a page of HTML, on the browser's compositor: the
  wheel, a finger, the browser's bar move tiles that Ceres painted ahead, without waiting for the page; Ceres keeps
  drawing, and hears where the page stands. `web.Start(..., native = bar)`, the event `{Kind: "scrolled", Id, Y}`,
  and the scrollers (12) and the places that take the wheel (13) of `web.Encoded`; headless and SDL scroll as before.
- A table as tall as its rows makes the rows around the window after the frame that a key or the wheel brought, not
  before it: the key shows at once the rows made ahead (`web.Pending(page)`, `web.Ahead(page)`, which a back-end calls
  once a frame is shown); only a jump past the rows made lays it out before the frame.
- In the browser, a scroller that nothing is painted over goes over the canvas: Chrome finds it under the wheel on its
  compositor, without asking the page's thread at each turn of the wheel (12 gestures of 12 asked before, 0 now).
- In the browser, the tiles ahead are painted a task at a time once the page's frame is done, the one the scroller
  goes towards first; the tile behind keeps its pixels; a tile that leaves gives its memory back and its canvas serves
  the next one; tiles and the zone that hears the scroll move by a transform, which the browser doesn't lay out again.
  A table as tall as its rows makes them a tile at a time, from the tile above those in sight to the end of the one
  under them: the tile painted ahead holds all its rows, painted once.
- In the browser, the texts go up to the atlas straight from their canvas, with no copy of their pixels in script, into
  an atlas of one byte a pixel (a quarter of the memory); the canvas has no depth nor stencil buffer.

### Telemetry of the pages

- A page in the browser tells its app what it sees, when the settings of its live screen ask (Centauri's
  `APP_TELEMETRY_CLIENT`): its Web Vitals (LCP, INP, CLS, FCP, TTFB), its navigation, resources, long tasks and frames,
  the fetch and start of its WebAssembly, the time to its live screen and its breaks, each action from the click to its
  answer with its `traceparent` and the server's, its errors (Cesia's with their place, traps, exceptions, rejections,
  CSP, files that didn't load), its device (the low-entropy client hints only) and its views by their route
  (`web.RouteOf`), the referrer's origin and the `utm_*`. Masked in the page, sent to the app's own `/telemetry`, the
  rest by a beacon when the tab is hidden. `web/telemetry.js` (3.7 KB with Brotli) observes what only the browser can
  tell; `src/browser/telemetry.ce` keeps the batch. A visitor who objects (`ceres-consent` "off", or Global Privacy
  Control) sends nothing.
- `web.Start` and `web.Connect` take `telemetry`, a channel the screen tells of its connection and its actions.

### Pages of a web app

- `web.Shell`, the layout of a web app: the pages in a side bar (`web.Nav`, `web.Group`, `web.Item` with `to`, `count`
  and `tone`), a top bar with the buttons of the palette, of the density and of the theme, the page that scrolls by
  itself and keeps its place for each view, the details of a thing in a `web.Sheet` beside the page from 1280 pixels,
  over it under, the whole window on a phone, where the side bar is a drawer and the rows of a table cards; `tabs` keeps
  the views opened as tabs. `web.App(frame = ...)` makes what stands around every page once. The chapter Pages of a web
  app and `examples/pages`.
- The palette of Ctrl+K (`web.Command`), `web.Toast`, `web.CopyLink` (the address of the view in the clipboard, on a
  back-end that has one: `web.Start`'s `clip`), `web.Asked` (a change not saved asked in the sheet, inline),
  `web.Header`, `web.Spread`, `web.Wide`, `web.Chips` and `web.Chip`, `web.Bulk`, `web.Strip`, `web.Metric` (graphs that
  share a crosshair) and `web.Steps`.
- `web.Table` takes `checks` and `key` (a box to check each row), `open` and `picked` (a row opened at its address), and
  `height = missing` (as tall as its rows); `web.Pill(word, tone)` in a cell. `web.Button(style = ...)` (primary,
  ghost, danger, field) and `web.IconButton`; `web.Input(icon, hint)`, the key / of search; `web.Row(wrap = true)`.
- `web.Dark` and `web.Light` are made of `web.Tokens.Desktop` (tokens.md) on every platform, at three densities
  (`web.Densities`); `web.App(density = ...)`, `web.SetLook` and `web.LookOf`, the person's choice kept on his machine.
  An app that names no theme keeps `web.Theme`, its look of before.

- A part of a `web.Stack` that shows nothing (a live part that gives missing) takes no gap: a band that comes only
  when it has something to say (a question, a reply, the rows checked) leaves no hole while it is away.
- `headless.Contrasts` leaves out a text whose first letter's middle is out of the window, which no one reads there.

- `web.DateInput`: a day chosen in a calendar that opens under its field, the arrows, Page Up and Page Down to move it,
  Delete to clear it, its days as buttons for a screen reader. `web.Input(unit = "€")`: the unit of an amount at the
  right of its field. On a phone, a table's cards take `web.Table(title = row -> ...)` as their title and their boxes
  to check; `web.Column(card = false)` keeps a column off them.

### Like a desktop tool

- `web.Dock`, the layout of a desktop tool that fills the window: panels with tabs (`web.Panel`) docked left, center,
  right and bottom, splitters the mouse drags, a tab dragged to another area moves its panel, the layout kept on the
  machine with `key`; `web.Toolbar`, `web.StatusBar`, the outliner `web.Tree` of `web.Item`, the details
  `web.Inspector` of `web.Section` and `web.Property`, and `web.Tabs`, `web.Split`, `web.Scroll` alone; `web.Icon`
  and `web.Icons`. A page that makes none of them holds none of their code. The chapter Layout like a desktop tool.
- `web.Dark` and `web.Light`, the themes of a desktop tool, and `web.System()`, which follows the system;
  `web.App(..., theme = ...)`; a color is a number or the name of a role of the theme. An app that names no theme
  keeps `web.Theme`, its look of before. `web.Contrast` measures two colors as WCAG 2.2 does.
- `web.Tokens`: the values of the design of a look by name, `Desktop` dark and light, carried by the themes as
  `Tokens`; `Web`, the look of a web page, to come.
- `web.Empty`, what a place with nothing in it yet shows: a title, what goes here, the button that fills it with its
  key. The bottom panels of a dock fold to their tabs while they have only that to show, and open when something
  comes; Ctrl+J, the arrow of their strip, Enter on their tabs fold or open them by hand, which the layout keeps.
- The keyboard of a dock: F6 and Shift+F6 from area to area, Alt+Shift and an arrow on the tabs of an area move its
  panel to that side; the band of keys lists them.
- Every text in the middle of its line and of its box, in the browser and in SDL, as CSS centers it (the box of the
  font, its ascent and descent, centered), an icon in the middle of its square; checked from the pixels.

### Routes as a web site's pages

- In a browser the address holds the route shown after a `#` (`page.html#/invoices/42`): each route the app goes to is
  an entry of the browser's history, Back and Forward bring its page back, an address kept or shared opens its route,
  a link (and a row of `web.Tree` made with `to`) opens in a new tab with Ctrl or the middle button, and its element of
  the hidden DOM is an `<a href>`. In a window, Alt+Left and Alt+Right go back and forward. `web.Path(page)`.
- A view comes back as it was left: a table shown again in its route has its order, its scroll and its row chosen of
  before, and the page its scroll.
- `web.Unsaved(p, changed, save)`: going to another route while a view holds changes not saved asks first, in the
  band at the bottom of the window (save and leave Ctrl+S, leave without saving Ctrl+D, stay Esc), for a screen reader
  an alert and its buttons; in a browser, closing the tab asks too. `web.Guarded(page)`.

### When the connection drops

- A page carries on through a break of its connection, without a reload: it comes back by itself (full jitter from
  `ReconnectFirst` to `ReconnectMax`, at once on the browser's `online` and a tab shown again, a heartbeat that sees a
  silent network, `PingEvery` and `DeadAfter`), to the screen its app kept (every change of the break once) or to a
  new one whose answers replace the rows. std/live's protocol, version 2: `{Hello: 2}`, the token, `Seq`, `Got`,
  `Heard`, `Bye`; an app of version 1 is still spoken to.
- `web.Act` keeps an action asked while the page is away, in order, with its key, and sends it once the page is back;
  bounded (`OutboxCount`, `OutboxBytes`, `OutboxWait`); never sent under another account; `base`, `mine` and `read`.
  It used to refuse an action asked after a break, and to fail the actions in flight.
- `web.Connection`, the line that says the state of the connection; `web.Conflicts`, the actions refused because what
  they change changed meanwhile, with Keep mine and Take theirs (`web.Resolve`); `web.Again`; `screen.Status` and
  `screen.Conflicts`; `web.Connect`'s `net` and `settings`; `web.Start`'s `net`; `ceres.js`'s `Start(events, form,
  net)` passes the browser's `online`, `offline` and a tab shown again.

### Added

- `web.App(routes, say = f)`: Ceres's own texts, the band of keys and the page of a path that no route takes, in the
  language of the page: `f` gives the text shown for each English text, already filled in (`"No page of this app is
  at /x."`); without it they stay in English. Centauri's admin pages pass their French catalogue.

### Speed

- A frame of a page in a browser costs what changed in it. Measured on a table of 100,000 rows kept in the page
  (`bench/web/table.ce`) and on the invoices page, in Chrome without a GPU and in Firefox, the frame's own work, from
  the browser's call to the hidden DOM written and laid out: on a notch of the wheel over the table, 7.2 to 8.4 ms p50
  before and 2.6 to 2.8 now in Chrome, 6.3 to 6.5 and 3.2 to 3.3 in Firefox; a key typed, 2.3 to 3.2 and 0.8, 3.1 to 4.0
  and 0.7 to 0.8; on the invoices page, a notch 4.8 to 4.9 and 2.1 to 2.2, 3.6 to 3.9 and 2.0 to 2.1; in Centauri's
  admin over 100,005 clients, a notch p99 9.6 and 6.0 ms in Chrome, 9.4 and 8.0 in Firefox
  ([Speed](https://github.com/www-celestial/ceres/blob/d428ab9c1eb6/docs/book/speed.md)).
- The semantics tree goes to the hidden DOM a patch at a time: `web.Patch(page)` gives the nodes that came, moved or
  changed since the last patch and the lists of kids that changed, as JSON, `""` when nothing did. Each box keeps what
  was sent of it and when it was laid out, so the walk doesn't go into a box that wasn't laid out and didn't move; a
  table keeps its rows by their index and sends the rows that came, with their cells, and the places of those that
  moved. `ceres.js` writes only those elements, attributes and places: a key typed sends one node, a notch of the wheel
  the rows. The whole tree and its JSON were made and read again at each frame.
- `web.Encoded(page)` gives the bytes of the frame, which paint what `web.Encode(web.Frame(page))` paints, made again
  only for the boxes laid out since: each box keeps its bytes and its parent copies them whole, its texts written as 9s,
  a text whose bytes follow those of the 9 before it, so that bytes hold no place of their texts; a table's rows keep
  the bytes of their items while they stay in sight.
- The painter of `ceres.js` draws the texts that a frame shows for the first time into one strip, side by side, and
  sends it to the atlas once, where each text had its canvas resized and sent alone (a third of a ms each in Chrome
  without a GPU); it reads the numbers of the draw list where they are and writes its vertices into a buffer it keeps,
  nothing made for an item; and the clips are boxes in the vertices, cut by the shader as a scissor does: one draw call
  a frame, where each clip cost one. Each text is measured once for each font and size.
- A table keeps the items of each row in sight while the row, its values, the widths and the choice stay the same, and
  moves them all with the scroll: a notch of the wheel makes the rows that came.
- `ceres.js` sends the events to `src/browser` as lists, which it reads without JSON (`Start(events, "lists")`; JSON
  stays the default).
- A box laid out is written once, where each of its fields was written apart; a child that stays where it is isn't
  written.
- Sorting the 100,000 rows of a table in a page by a click took a third to half a second of the page's own work, Cesia's
  merge sort written in Cesia: Cesia now compiles `list.Order` and `SortBy` to its runtime's own merge sort, a click
  that sorts them now takes 30 to 49 ms where it took 361 to 416.

### Fixes

- In a browser, the focus that comes to a field of the hidden DOM from outside the page (a screen reader, a script, a
  program that drives the browser, as WebDriver's Element Send Keys or Ceti's `Type`) moves the page's focus to that
  field, as the event `{Kind: "focus", Id}`: what is typed there goes into it. Before, it went nowhere until a click.
- The hidden DOM put a node that has a node above it with a width (the rows of a table, the items of a list) at its
  place in the window, inside the element of that node, so twice as far; it is now at its place from that node, as the
  tree places it. Rows that came above while scrolling up went at the end; an `aria-label` or an `aria-invalid` that
  went away stayed; the browser's ring of focus of the hidden field showed over the canvas.
- `web.Table(..., height = missing)` in the plain theme (`web.Theme`, without tokens) crashed on the height it lacked;
  it is now as tall as its rows and makes only those near the window, as in the themes of tokens.

### Tests

- `headless.Contrasts(page)`: the contrast of each text a page draws with what is painted under it;
  tests/contrast.test.ce reads a whole dock in both themes. tests/route.test.ce and tests/web/route.html (in Chrome, by
  tools/webshot.sh) go through routes by links, the history and the address; tests/empty.test.ce folds and opens.
- `tests/patch.test.ce`: a mirror written in Cesia applies each patch of `web.Patch` and holds `web.Semantics` after
  each of 25 steps on a page of every kind of node; a key typed sends its field alone, a notch its rows.
- `tests/encode.test.ce`: the bytes of `web.Encoded`, read as a painter reads them, are those of
  `web.Encode(web.Frame)`.
- A test page whose address holds `?ceres-check` checks the hidden DOM after every frame (`tests/web/check.js`): the
  tree it keeps is `web.Semantics`, and each element says what its node says.
- `bench/web/table.ce` and `tests/web/table.html` measure a table of 100,000 rows in a browser (`cesia do webtable`).

### Docs

- The chapter Layout like a desktop tool (docs/book/desk.md), its pictures drawn by SDL (tools/docshots/desk.ce); the
  routes in the address, Back and Forward, the views kept and the changes not saved in Widgets.

- A picture of each widget in the book, taken in Chrome from the page compiled to WebAssembly after the steps it says
  (a table sorted by a click, a field with its error, a select open, the band of keys); the tutorial's page in a window
  of SDL3; the line of the connection as the network drops and comes back, and a conflict; drawings of a signal and its
  live part, of the protocol of a live screen and of the loop of a page in the browser. `tools/docshots.sh` takes them
  all again.
