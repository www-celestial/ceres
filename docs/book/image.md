# Image

A picture: a photo of a product, the face of a client, a logo. It takes an address, or a picture of a Centauri app,
which brings its sizes and its placeholder.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
```

`web.Image(src, alt)`: `src` is an address, or a picture as `images.Picture` of Centauri gives it, `{Width, Height,
BlurHash, Src, Srcset, Sources}`; `alt` is what a screen reader says of it, `""` for a picture that only adorns.
Its `Else` is an address asked when the picture can't come from the others, as the whole file while its small picture isn't made.
`width` and `height` are its box: with one of them missing it follows the picture's own proportions. `fit` is
`"cover"` (it fills its box, cut at its edges) or `"contain"` (all of it, in the middle of its box); `radius` rounds its
corners; `lazy = false` loads it at once, even far from the window. `crop`, `{X, Y, W, H}` in fractions of the picture,
shows only that part of it; `at`, `[x, y]` from 0 to 1, says which part shows of a picture that overflows its box;
`state`, a signal, becomes `"loaded"` or `"failed"`. For the tools that change these, see [Figure](figure.md).

```cesia
pic = {Src: "/a.jpg", Width: 1600, Height: 1200, BlurHash: "LRAKa2Olk8n,.jTGk7WA%Kt7ovWA", Srcset: "", Sources: []}
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([web.Image(pic, "A plasma of colors", width = 160)]))]), width = 400, height = 300)
headless.Tree(page) -->
```

Its box is 160 by 120, the picture's own 4:3, before a byte of it came: the page doesn't move when it comes.

![A picture of blurred colors, 240 pixels wide, beside the same picture cut to a square of 120 with rounded corners.](images/elements-image-dark.png)

## An SVG

An SVG isn't a picture but a program that draws one, and a file of a few lines can ask for so much drawing that it holds the page
for minutes: nothing tells beforehand. So `web.Image` doesn't show one, whatever its name or its type says: its `state` becomes
`"failed"`. `svg = true` shows a drawing that is part of your app, a logo, a plan that you made:

```cesia
web.Image("/logo.svg", "Celestial", width = 120, svg = true).Svg --> true
```

**Never give `svg = true` to a file that people sent**, nor to an address that they chose: one such file would freeze the page of
everybody who opens it. Have it downloaded, as [`web.FileKind`](files.md) says by default. No script in an SVG runs, in any case.
An app with a `Content-Security-Policy` lets its own through with `img-src 'self' blob: data:`.

## Very large pictures

The photos of a phone, of 108 or 200 million pixels, show: a JPEG of more than 25 million is decoded smaller, as large as its
box asks, so that it takes 130 MB and not 600. That needs `ImageDecoder`, which Chrome and Edge have, in a page in
`https`. Elsewhere, and for the other formats, a picture is decoded whole, one at a time, up to 110 million pixels (12,000
by 9,000 is 108); a larger one is `"failed"`, one whose file says that it is smaller too. An SVG of the app is drawn at
4,096 pixels a side at most.

## Loading

- **The right file**: among a Centauri picture's sources the browser takes the first format it reads (AVIF, then WebP,
  then the fallback) and the smallest width that fills the box at the screen's density: a picture of 160 pixels on a
  screen of density 2 takes the file of 320, not that of 1280.
- **Off the page's thread**: the browser decodes it and scales it to its box (`createImageBitmap`), on its own threads;
  the page's WebGL draws it among the other items, cut to its rounded corners.
- **Lazy**: a picture loads when the page comes within a window's height of it, as `loading=lazy`; the textures of the
  pictures that left the page are given back to the GPU.
- **Its placeholder**: until it comes, its [BlurHash](https://blurha.sh) shows, its colors as a few waves, drawn as a
  grid of 8 by 6 cells, 28 characters of the picture's JSON; a picture without one shows a flat tone, and one that
  failed, an icon.

## What a screen reader hears

A node `img` named by `alt`; a picture whose `alt` is `""` is no node at all, as `<img alt="">`.

## Sources

Its sources are chosen as those of HTML's `<picture>`, `srcset` and `loading=lazy`; its placeholder is
[BlurHash](https://blurha.sh) (Wolt, MIT).
