# Couverture

Une image en haut d'une page, sur toute sa largeur, qu'on change, qu'on déplace dans sa bande et qu'on enlève.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

`web.Cover(src)` prend une image comme [`web.Image`](image.md), ou un signal qui en donne une, haute de `height` (200
par défaut). `at`, un signal de `[x, y]` de 0 à 1, dit quelle partie de ce qui dépasse se voit, `[0.5, 0]` le haut :
avec lui, la couverture se déplace. `onFiles(files)` reçoit l'image choisie ou déposée, `onChange` remplace la boîte
de dialogue du système par la vôtre, `onPlace([x, y])` apprend une place une fois gardée, `onRemove` enlève la
couverture, `items` ajoute un menu « … », `alt` la décrit. `sending`, un signal d'un [`web.Send`](files.md), montre
aussitôt la suivante, pâle, et dit où elle en est. `readOnly = true` ne laisse que l'image.

```cesia
src = web.Signal("/wall.jpg")
going = web.Signal(missing)
to = web.Sends("/api/covers", done = f -> web.Set(src, "file:$(f.N)"))
cover = web.Cover(src, at = web.Signal([0.5, 0.3]), alt = "The wall", onFiles = files -> web.Set(going, web.Send(to, files[1])),
  onRemove = () -> web.Set(src, missing), sending = going)
page = headless.Settle(headless.Move(300, 100, one(cover)))
page = headless.Settle(headless.ClickOn("Remove", page))
web.Get(src) --> missing
```

`src` peut aussi être un widget, une couleur unie ou un dessin à vous, qui ne se déplace pas. `tools(move)` met vos
propres boutons sur la couverture à la place de ceux-ci : `move()` commence à déplacer l'image, et votre app les montre
et les cache.

```cesia
sky = web.Stack([web.Text("The sky")], height = 200)
page = one(web.Cover(sky, onFiles = files -> missing, tools = move -> web.Button("Choose a picture", () -> missing)))
text.Contains("Choose a picture", headless.Tree(page)) --> true
```

![Un port en haut d'une page, et en bas à droite trois outils : Change, Reposition et Remove.](../../book/images/elements-cover-dark.png)

## La déplacer

« Reposition » laisse l'image bouger sous la souris ou un doigt ; la bande garde sa hauteur, et la place est gardée dans
`at` : elle est la même sur un téléphone et sur un grand écran.

| Touche | Ce qu'elle fait |
|---|---|
| Tab | aux outils, qui se montrent alors |
| les flèches | déplacent l'image de 8 pixels, de 40 avec Maj |
| Entrée | garde la place |
| Échap | y renonce |

## Ce qu'entend un lecteur d'écran

Une image nommée par `alt`, et ses outils comme des boutons ; chaque déplacement dit la nouvelle place.
