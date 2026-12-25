# Pdf

The pages of a PDF in a page: a plan, a contract, an invoice. One reads it, comes nearer and downloads it without
leaving the page.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

`web.Pdf(src)` takes an address, or a file that the page was given (`"file:12"`, see [Files](files.md)). `height` is
all it takes, its bar with it; `name` and `size` show in the bar, `download` and `items` are those of a
[card](files.md). `page`, a number or a signal, is the page read: a signal follows the reading, and setting it goes
there. `zoom` is 1 for the size on paper; without it, the pages take the width there is.

```cesia
at = web.Signal(1)
page = one(web.Stack([web.Button("The kitchen", () -> web.Set(at, 2)), web.Pdf("/files/plan.pdf", page = at, name = "Plan.pdf", size = 210000)]))
page = headless.Settle(headless.ClickOn("The kitchen", page))
web.Get(at) --> 2
```

![The plan of a kitchen in a frame, its bar over it: the name of the file, page 1 of 2, 82 %, a download, the whole window and a menu.](images/elements-pdf-dark.png)

One that needs a password asks for it, and one that can't be read is a card that says so and downloads it.

## Keys

| Key | What it does |
|---|---|
| Page Up, Page Down | the page before, the page after |
| Home, End | the first, the last |
| the arrows | move the page |
| +, -, or Ctrl + and Ctrl - | nearer, further |
| 0 | the width there is |
| Escape | leaves the whole window |

A drag of the mouse or a finger moves the page. Its text can't be selected, and its links and forms don't answer:
download the file for these.

## What a screen reader hears

The buttons of the bar, then each page near the one read as a region "Page 1", with its words.

## What it costs, and what it asks of the app

The pages are read by [PDF.js](https://mozilla.github.io/pdf.js/) (Apache 2.0), whose files are beside `ceres.js`. It is
1.7 MB, loaded when the first PDF shows and never before: a page without a PDF loads none of it. The fonts and tables
that few files need come only for those files. PDF.js runs in a worker, a thread of its own; when the app's
`Content-Security-Policy` refuses workers, it runs in the page. The programs that a PDF may hold never run.
