# Embed and Bookmark

Another site in a page: shown in a frame, for a map or a video, or as a card that leads to it.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

## A frame

`web.Embed(src, title)` shows the page `src`, as wide as the room it has and `height` high (400 by default); `title` says
what it is, for a screen reader. The address must begin with `https://`: any other becomes a bookmark.

```cesia
web.Embed("https://maps.example/embed?at=47.5", "Where it is", height = 320).Is --> "embed"
web.Embed("http://maps.example/", "Where it is").Is --> "bookmark"
```

The site is shut in its frame (`sandbox`): it runs its own programs, but reads nothing of the page, can't send it
elsewhere and isn't told its address. It has no cookies and keeps nothing either. A site that needs its own to work, as
many sites of videos do, is `trusted = true`, or the list of the other addresses it goes through,
`["https://www.videos.example"]`. What `trusted` gives is that: its own cookies and storage, and the address of your site, not that of the page. The frame then
shows these addresses alone, never the app's own.

```cesia
web.Embed("https://videos.example/embed/12", "The visit", trusted = true).Trusted --> ["https://videos.example/embed/12"]
```

Some sites refuse to be shown in others. A browser doesn't tell the page so:
the app's server reads it (`X-Frame-Options`, `frame-ancestors`), and the app then shows a bookmark.

## What the app's server says

Two headers of the app's server go with a frame. A `Content-Security-Policy`, the list of what a page may load, names
the sites it may show, or the browser shows none:

```text
Content-Security-Policy: default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; img-src 'self' blob: data:; frame-src https://maps.example https://videos.example
```

And a file that people sent to the app is served so that it can never act as a page of the app: with
`Content-Security-Policy: sandbox`, and for a web page or an SVG `Content-Disposition: attachment` too, which has it
downloaded. Nothing in a page replaces that header. A trusted site may hold a frame of its own, or open a window at a click, as
the sites of videos do; were it to show there a web page that somebody sent to your app, without the header, that
page would read the session and change the page. With it, it runs nothing. A site that isn't trusted can't do this at all.

## A card

`web.Bookmark(url)` is a link on a card: `title`, `about` (two lines), `image` and `site`, by default the name in the
address. Without a title it is one line, the address, with `note` under it. Each may be a signal, so a card fills as the
app reads the site; `items` adds a menu « … ».

```cesia
title = web.Signal(missing)
page = one(web.Bookmark("https://wood.example/prices", title = title, note = "Reading the page…"))
web.Set(title, "Prices of rosewood")
page = headless.Settle(page)
web.SiteOf("https://www.wood.example/prices") --> "wood.example"
```

![Two bookmarks: one with its title, two lines about it, its site and a picture of a harbour; the other one line, the address wood.example/prices and Reading the page.](images/elements-bookmark-dark.png)

An address that isn't one of the web, of mail or of the app, as `javascript:`, leads nowhere.

## Keys

| Key | What it does |
|---|---|
| Tab | to the frame or the card, then past it |
| Enter | goes in the frame; follows the card |
| Ctrl+Enter, Ctrl and a click, the middle button | opens the card's link in a new tab |

## What a screen reader hears

The frame is the browser's own, named by `title`; the card is one `link`.
