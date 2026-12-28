# Ceres

Ceres is the user interface of an app in Cesia: one API for every platform, a page drawn pixel by pixel by Ceres itself,
its data live from the app's server. A page is a function that gives widgets; data that changes lives in *signals*, and
a function given where a widget goes is a *live part*, run again when a signal it read changes, and only it. There is no
virtual DOM, and no work at all while nothing changes.

Its plain look is ink on paper: edges of one pixel, dense rows, tables with real edges, labels beside their fields,
every action a button or a key in sight, numbers at the right, errors in plain words beside what they concern.
`web.Dark` and `web.Light` give the look of a pro tool instead, the materials of Unreal Engine 5's editor on every
platform, at three densities: as the pages of a web app on the web, as docked panels in a window.

![The invoices page of the guide in Chrome, compiled to WebAssembly: a form, the unpaid invoices live from the app, a graph of the unpaid sum by month and a table of 100,000 invoices.](images/invoices-webgl.png)

1. [Basics](basics.md): the simplest things one at a time: a page, a button, a field, a list, rows and columns, a
   second page, the same page in a browser and in a window, a test.
2. [A client list with a form, live from Cepheus](guide.md): the tutorial, from the project to its test.
3. [Widgets](widgets.md): signals and live parts, then each widget with a page that uses it; and
   [a text of runs](text.md), the body of a message, its words in bold, italics, struck or code.
4. [Elements of a web app](elements.md): [a box to check and a switch](checkbox.md), [radios](radio.md),
   [a slider and a range](slider.md), [a progress](progress.md), [a text area](textarea.md), [a dialog](dialog.md),
   [a menu](menu.md), [a popover](popover.md), [cells to choose among](cells.md), [a toast](toast.md), [a tip](tooltip.md), [a tree](tree.md), [an editor](editor.md), [a data grid](grid.md), [an upload](upload.md), [a picture](image.md),
   [a figure](figure.md), [files](files.md), [a cover](cover.md), [a video and a sound](player.md), [a PDF](pdf.md), [another site](embed.md),
   [texts to copy](selectable.md), [a search box](searchbox.md), [an emoji picker](emoji.md), [icons in two tones](icons.md) and [a chat](chat.md), each on its own page, from the keys, a finger and a
   screen reader, dark and light.
5. [Forms](forms.md): one set of rules for the page and for the app.
6. [Live data](live.md): shows, actions and big tables from the app's server, over `std/live`.
7. [When a part fails](errors.md): an error stays in its part of the page, a quiet line in its place; the rest lives.
8. [Ceres in a web page](web.md): a page compiled to WebAssembly, in Chrome and Firefox, then the invoices page live.
9. [Layout like a desktop tool](desk.md): a dock of panels with tabs, an outliner, details, a console, a toolbar and a
   status bar; what a fresh app shows; the keyboard; the dark and light themes and their contrast.
10. [Pages of a web app](pages.md): a side bar of the pages, each at its address, the details in a sheet, the palette of
   Ctrl+K, chips, rows checked, a board of graphs that share a crosshair, three densities, a phone.
11. [Under the hood: the back-ends](backends.md): how a page is drawn, the draw list and the semantics tree; headless
    for tests, SDL3 in a window, and the browser.
12. [The page look](look.md): Celestial's look for a web page, `web.PageDark` and `web.PageLight` with `look = "page"`: its
    tokens and roles, what each widget does in it, a messaging page, and its fonts with their budget.
13. [What a page reads and keeps on the device](device.md): `page.Disk` reads Ceres's own files, `page.Store` keeps
    texts on the device, with `web.Keep` and `web.Kept`; where each is, in a browser, a test and a window.

The reference of the packages, every public name with its parameters, is under [Reference](ref/index.html).
