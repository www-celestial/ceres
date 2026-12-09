# Upload

Files chosen or dropped, and sent to the app: a picture of a client, an invoice of a supplier. The files go as soon as
they are chosen, each with the bar of what was sent and a button to stop it.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/list
```

`web.Upload(url)` sends each file to `url`, an upload endpoint of a Centauri app (`api.Upload`, which images.Upload
uses for pictures): `done(file)` runs when the app took one, `file` `{Name, Size, Type, Status, Body}`, `Body` the app's
answer. `accept` is what an `<input type=file>` takes, `"image/*"` or `".pdf,.txt"`; `multiple` (true by default) takes
more than one file at a time; `most` is the most files its list holds, `biggest` the most bytes of a file, a bigger one
refused in its row; `headers` go with each request; `label` and `button` are the zone's words.

```cesia
sent = web.Signal([])
up = web.Upload("/api/files", done = f -> web.Set(sent, list.Append(f.Name, web.Get(sent))))
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([up], pad = 10))]), width = 600, height = 300)
page = headless.Tell(["dropped", 0, 100, 40, [[1, "a.pdf", 2048, "application/pdf"]]], page)
page = headless.Tell(["done", 0, 1, 201, "{}"], page)
web.Get(sent) --> ["a.pdf"]
```

A test gives what the browser would tell: a file dropped at 100, 40, then the answer of the app to the file 1, 201.

![The zone of an upload, its dashed edge, its icon, Drop files here or, and the button Choose files.](images/elements-upload-dark.png)

## Sending

Each file goes as Centauri's client does (`client.Upload`): a `POST` of its bytes with an `Idempotency-Key`, its
`Upload-Length` and its `Upload-Offset`. A cut of the network, an error of the server or a 429 waits a while (a random
time up to a quarter of a second, then twice more each time, 8 seconds at most: the *full jitter* of Brooker, 2015),
asks the app with `HEAD` how far it got, and sends the rest: a file of a gigabyte cut at its middle sends its second
half only. The button of its row stops it; after a failure the same button sends it again; once sent, it takes it off
the list.

## Keys

| Key | What it does |
|---|---|
| Tab | to the zone's button, then to the buttons of the files |
| Enter, Space | opens the system's dialog of files, or does what the button of a file says |
| Up, Down | from one button to the next |

## What a screen reader hears

The zone is a `group` named by its words, its button a `button` with `aria-haspopup=dialog`; each file a `progressbar`
named by its name and size, its value what was sent ("45 %", "Sent", "Failed: HTTP 413"), and a `button` named by what
it does and the file's name, "Stop a.pdf".

## Beside HTML and Flutter

`<input type=file>` chooses; the page writes the rest, the drop, the bars, the resume, or takes a library (Uppy, with
tus for the resume). Flutter's web has no upload widget: a package chooses the files (`file_picker`), and the app sends
them.

Its zone opens the system's dialog from a click, Enter or Space as the zone of
[react-dropzone](https://github.com/react-dropzone/react-dropzone) (MIT) does; its list, its bars, its stop and its
retry are those of the Dashboard of [Uppy](https://uppy.io) (MIT), and it resumes as [tus](https://tus.io) does, from
the bytes the app holds (`Upload-Offset`).
