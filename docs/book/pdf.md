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
there. `zoom` is 1 for the size on paper; without it, the pages take the width there is, one much wider than the others
going past the edge. Without a `name`, the bar says the name in the address, and "PDF" for a file of the page.

```cesia
at = web.Signal(1)
page = one(web.Stack([web.Button("The kitchen", () -> web.Set(at, 2)), web.Pdf("/files/plan.pdf", page = at, name = "Plan.pdf", size = 210000)]))
page = headless.Settle(headless.ClickOn("The kitchen", page))
web.Get(at) --> 2
```

![The plan of a kitchen in a frame, its bar over it: the name of the file, page 1 of 2, 82 %, a download, the whole window and a menu.](images/elements-pdf-dark.png)

Its text is chosen as in a text: a drag, two presses for a word, three for a line, a finger held still on a word. Ctrl+C
copies it, and so does the button that shows in the bar while something is chosen. A drag beside the text moves the
page. The number of the page is a field: type another one there, and Enter goes to it.

Its links are followed: one to an address of the web (`http` or `https`) opens in another tab, one to a page of the
document goes there. A link to anything else, a script, a file of the disk, does nothing.

One that needs a password asks for it, and one that can't be read is a card that says so and downloads it.

## Its words, for a search

`onWords(words)` gives the app the text of the whole document, so that a server finds it by what it says. `words` is
`{Pages, Whole}`: the text of each page in a list, 2 MB in all at most, and `Whole` is `false` when there was more, or
when a page couldn't be read. A page that is a scan has no text: its text is `""`.

```cesia
kept = web.Signal([])
page = one(web.Pdf("/files/plan.pdf", onWords = words -> web.Set(kept, words.Pages)))
web.Get(kept) --> []
```

The text comes once the document is read; without a browser, as here, it never does. The pages are read one at a time,
between two pictures of the screen, and nothing is read for an app that doesn't ask. To ask later, give a signal: it
holds `missing`, and the function once the app wants the words, `web.Set(ask, words -> ...)`.

## Keys

| Key | What it does |
|---|---|
| Page Up, Page Down | the page before, the page after |
| Home, End | the first, the last |
| the arrows | move the page |
| +, -, or Ctrl + and Ctrl - | nearer, further |
| 0 | the width there is |
| Tab | from a link to the next; Enter follows it |
| Ctrl + A, Ctrl + C | chooses all the text, copies what is chosen |
| Shift + Left, Right, Home, End | stretches the choice |
| Escape | lets go of the choice, then leaves the whole window; in the field of the page, forgets what was typed |

A finger that moves pans the page. The forms of a PDF don't answer: download the file for these.

## What a screen reader hears

The buttons of the bar and the field "Go to page", described by the page read, then each page near that one as a region
"Page 1", with its words and its links. After the last of them a link, "Go to page 6", goes to the next one and puts the reading at
its start; before the first, another goes back. So one goes from end to end of a document of ten thousand pages, of which the
page holds a few at a time. A copy is said: "Copied".

## What it costs, and what it asks of the app

The pages are read by [PDF.js](https://mozilla.github.io/pdf.js/) (Apache 2.0), whose files are beside `ceres.js`. It is
1.7 MB, loaded when the first PDF shows and never before: a page without a PDF loads none of it. The fonts and tables
that few files need come only for those files. PDF.js runs in a worker, a thread of its own; when the app's
`Content-Security-Policy` refuses workers, it runs in the page. The programs that a PDF may hold never run.

Only the pages near what shows are drawn, so a long document takes no more than a short one. A file says itself how many
pages it has, and a few lines may claim millions: beyond 50,000 it stays on its card, "can't be shown here", to download.
