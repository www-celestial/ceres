# Files: cards, drops and sends

A file in a page is a card that opens or downloads it; new ones are dropped, pasted or chosen anywhere in the page, and
each shows how far its sending is. [`web.Upload`](upload.md) is the ready zone of a form; these are the parts for a
page of your own.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

## A card

`web.FileCard(name)` shows a file on one line: the icon of its kind, its name, its `size` in bytes. `download` is its
address, or a function that saves it; `open` runs when the card is pressed, which downloads without one; `items` are
the lines of its menu « … ». `reason` says what can't be done with it, `note` stands in place of the size, and
`kind = "lock"` is a file that one can't have. `web.FileKind(name)` gives the kind, `web.FileSize(bytes)` the words of
the size, `web.FileTile(kind)` the tile of a kind alone, and `web.Download(url, name)` saves a file from any button.

```cesia
opened = web.Signal(false)
page = one(web.FileCard("Quote.xlsx", size = 46000, open = () -> web.Set(opened, true), download = "/files/12"))
page = headless.Settle(headless.ClickOn("Quote.xlsx, Spreadsheet · 46 kB", page))
web.Get(opened) --> true
web.FileSize(1234567) --> "1.2 MB"
web.FileKind("Plan.pdf") --> "pdf"
```

![Four files on their cards: a spreadsheet with its download and its menu, a PDF, a video that says that it doesn't play here, and a file that isn't available, under a lock.](images/elements-files-dark.png)

## Files that come

`web.Files(item, onFiles)` makes any part of a page a place where files are dropped, or pasted while the focus is in it:
`onFiles(files)` gets `{N, Name, Size, Type}` for each. `accept` says which it takes (`"image/*,.pdf"`), the others go
to `refused(files)`; `words` and `icon` show over it while files are above. `web.Squared(file, side, done)` cuts a picture to the square of its middle before it is sent, for a portrait or an icon. `web.ChooseFiles(onFiles)` opens the
system's dialog from a button.

```cesia
got = web.Signal([])
page = one(web.Files(web.Text("Drop pictures here"), files -> web.Set(got, files), accept = "image/*"))
page = headless.Settle(headless.Tell(["dropped", 0, 100, 50, [[1, "wall.jpg", 1000, "image/jpeg"]]], page))
web.Get(got)[1].Name --> "wall.jpg"
```

A test gives what the browser would tell, here a file dropped at 100, 50. A picture shows before it is sent:
`web.Image("file:1", "The wall")`, 1 its `N`.

## Sending them

`web.Sends(url)` says where files go, an upload endpoint of the app, or a function of a file that gives it; `done(file)`
runs once the app has one, its answer in `file.Body`; `biggest` and `accept` refuse a file before it leaves.
`together = 1` sends them one after the other, in their order; the others wait and say so. `unitOnce = true` says "100 MB at most. It has 340." of a file too big.
`web.Send(to, file)` sends one, and `web.SendCard(one)` or `web.SendPicture(one)` shows it on its way.

```cesia
to = web.Sends("/api/files", biggest = 5000000)
one1 = web.Send(to, {N: 1, Name: "film.mov", Size: 9000000, Type: "video/quicktime"})
web.SendState(one1).Kind --> "refused"
web.SendState(one1).Why --> "big"
```

The state is a signal: `"waiting"`, `"sending"`, `"cut"` when the network is lost, `"resumed"`, `"sent"`, `"failed"`,
`"refused"` or `"stopped"`. A file cut on its way goes on by itself from the bytes that the app has, as
[Upload](upload.md) says; `web.SendStop(one)` stops it, `web.SendAgain(one)` tries again at once.

An SVG is a file to download, as a web page is, never a picture of the page: one of a few lines may freeze the page that draws it
([Image](image.md) says why). An app whose files all come from itself may have them shown, with `svg = "image"`.

```cesia
web.FileKind("Plan.svg") --> "code"
web.FileKind("Plan.svg", svg = "image") --> "image"
drawings = web.Sends("/api/drawings", svg = "image")
```

## Keys

| Key | What it does |
|---|---|
| Tab | to the card, its download, its menu |
| Enter, Space | opens the file, or does what the button says |
| Ctrl+V | gives the files copied to the place that holds the focus, in one of its text fields too |

## What a screen reader hears

A card is a `button` named by the file and described by the line under it, its kind and its size; its download "Download Quote.xlsx". A file on its way says its name and how it
goes, and says when it is sent, cut or refused.
