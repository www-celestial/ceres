# Image

Une image : la photo d'un produit, le visage d'un client, un logo. Elle prend une adresse, ou une image d'une
application Centauri, qui apporte ses tailles et son aperçu.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
```

`web.Image(src, alt)` : `src` est une adresse, ou une image telle que la donne `images.Picture` de Centauri,
`{Width, Height, BlurHash, Src, Srcset, Sources}`, et `Else`, l'adresse demandée si l'image ne vient pas des autres ; `alt` est ce qu'en dit un lecteur d'écran, `""` pour une image qui
ne fait que décorer. `width` et `height` sont sa boîte : si l'une manque, elle suit les proportions propres de l'image.
`fit` vaut `"cover"` (elle remplit sa boîte, coupée à ses bords) ou `"contain"` (toute l'image, au milieu de sa boîte) ;
`radius` arrondit ses coins ; `lazy = false` la charge tout de suite, même loin de la fenêtre. `crop`, `{X, Y, W, H}` en
fractions de l'image, n'en montre que cette partie ; `at`, `[x, y]` de 0 à 1, dit quelle partie se voit d'une image qui
dépasse de sa boîte ; `state`, un signal, devient `"loaded"` ou `"failed"`. Pour les outils qui changent tout cela, voir
[Figure](figure.md).

```cesia
pic = {Src: "/a.jpg", Width: 1600, Height: 1200, BlurHash: "LRAKa2Olk8n,.jTGk7WA%Kt7ovWA", Srcset: "", Sources: []}
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([web.Image(pic, "A plasma of colors", width = 160)]))]), width = 400, height = 300)
headless.Tree(page) -->
```

Sa boîte fait 160 sur 120, le 4:3 propre de l'image, avant qu'un seul de ses octets soit arrivé : la page ne bouge pas
quand elle arrive.

![Une image aux couleurs floues, de 240 pixels de large, à côté de la même image coupée en un carré de 120 aux coins arrondis.](../../book/images/elements-image-dark.png)

## Un SVG

Un SVG n'est pas une image mais un programme qui en dessine une, et un fichier de quelques lignes peut demander tant de dessin
qu'il fige la page pendant des minutes : rien ne le dit d'avance. `web.Image` n'en montre donc pas, quoi que disent son nom ou
son type : son `state` devient `"failed"`. `svg = true` montre un dessin qui fait partie de votre application, un logo, un
plan que vous avez fait :

```cesia
web.Image("/logo.svg", "Celestial", width = 120, svg = true).Svg --> true
```

**Ne donnez jamais `svg = true` à un fichier que des gens ont envoyé**, ni à une adresse qu'ils ont choisie : un seul de ces
fichiers figerait la page de tous ceux qui l'ouvrent. Faites-le télécharger, comme [`web.FileKind`](files.md) le dit par
défaut. De toute façon, aucun script d'un SVG ne s'exécute. Une application qui a une `Content-Security-Policy` laisse passer
les siens avec `img-src 'self' blob: data:`.

## Les très grandes images

Les photos d'un téléphone, de 108 ou 200 millions de pixels, se montrent : un JPEG de plus de 25 millions est décodé plus
petit, à la taille que demande sa boîte, si bien qu'il prend 130 Mo et non 600. Il y faut `ImageDecoder`, que Chrome et
Edge ont, dans une page en `https`. Ailleurs, et pour les autres formats, une image est décodée entière, une à la fois,
jusqu'à 110 millions de pixels (12 000 sur 9 000 en font 108) ; une plus grande est `"failed"`, même quand
son fichier se dit plus petit. Un SVG de l'application est dessiné sur 4 096 pixels de côté au plus.

## Le chargement

- **Le bon fichier** : parmi les sources d'une image de Centauri, le navigateur prend le premier format qu'il lit (AVIF,
  puis WebP, puis le format de repli) et la plus petite largeur qui remplit la boîte à la densité de l'écran : une image
  de 160 pixels sur un écran de densité 2 prend le fichier de 320, pas celui de 1280.
- **Hors du thread de la page** : le navigateur la décode et la met à l'échelle de sa boîte (`createImageBitmap`), sur
  ses propres threads ; le WebGL de la page la dessine parmi les autres éléments, coupée à ses coins arrondis.
- **À la demande** : une image se charge quand la page arrive à moins d'une hauteur de fenêtre d'elle, comme avec
  `loading=lazy` ; les textures des images qui ont quitté la page sont rendues au GPU.
- **Son aperçu** : jusqu'à ce qu'elle arrive, son [BlurHash](https://blurha.sh) s'affiche, ses couleurs en quelques
  vagues, dessiné comme une grille de 8 sur 6 cellules, 28 caractères du JSON de l'image ; une image sans BlurHash
  montre une teinte unie, et une image qui n'a pas pu se charger, une icône.

## Ce qu'entend un lecteur d'écran

Un nœud `img` nommé par `alt` ; une image dont l'`alt` est `""` n'est pas un nœud du tout, comme `<img alt="">`.

## Sources

Ses sources sont choisies comme celles de `<picture>`, `srcset` et `loading=lazy` en HTML ; son aperçu est
[BlurHash](https://blurha.sh) (Wolt, MIT).
