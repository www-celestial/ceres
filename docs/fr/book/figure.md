# Figure et Lightbox

Une image dans une page que des gens écrivent : ils règlent sa largeur à la souris, sa place, sa légende, ce qu'en dit
un lecteur d'écran et la partie qu'on en voit, et la regardent en grand. [`web.Image`](image.md) dessine une image ;
`web.Figure` y met les outils.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

`web.Figure(src, alt)` prend une image comme `web.Image`. Chaque chose qu'on peut changer est un signal que
l'application garde ; une simple valeur s'affiche, sans outil :

- `width` : la part de la colonne qu'elle prend, de 10 à 100 ; `align` : `"left"`, `"center"`, `"right"` ou
  `"full"` ;
- `alt` : sa description, `""` tant que personne n'en a écrit : son outil prend alors la couleur d'un avertissement ;
- `caption` : le texte sous elle ; `onEnter` s'exécute quand on y appuie sur Entrée ;
- `crop` : la partie montrée, `{X, Y, W, H}` en fractions de l'image, ou `missing` ; le fichier reste entier.
  `aspects`, une liste de `[label, largeur sur hauteur]`, ajoute des proportions au choix ;
- `places` : d'autres noms pour les places de `align`, `{full: "Whole column"}`.

`onReplace` ajoute un outil qui change l'image, `download` est ce qu'enregistre son téléchargement (l'image par
défaut), `items` les lignes d'un menu « … ». `svg = true` montre un SVG de
l'application elle-même, jamais un fichier que des gens ont envoyé ([Image](image.md)). `readOnly = true` ne laisse que
le téléchargement et la vue en grand, `tools = false` rien.

```cesia
width = web.Signal(50)
page = one(web.Figure("/wall.jpg", "The wall", width = width, caption = web.Signal("The wall, in the morning.")))
page = headless.Settle(headless.Press("tab", page))
page = headless.Settle(headless.Press("right", page, shift = true))
web.Get(width) --> 55
```

![L'image d'un port au milieu de sa colonne, une marque de chaque côté, ses outils en haut à droite et sa légende dessous.](../../book/images/elements-figure-dark.png)

## Les images en grand

Entrée, un double clic, ou un clic sur une image déjà choisie la montre sur toute la fenêtre. `images` est la liste des
images de la page, ou une fonction qui la donne, pour que les flèches aillent de l'une à l'autre. Une page sans figures
ouvre la même vue avec `web.Lightbox(images, at)` : `at` est un signal, la place de l'image montrée, 0 pour aucune.

```cesia
at = web.Signal(0)
page = one(web.Stack([web.Button("See them", () -> web.Set(at, 1)), web.Lightbox([{Src: "/wall.jpg", Alt: "The wall"}, {Src: "/door.jpg", Alt: "The door"}], at)]))
page = headless.Settle(headless.ClickOn("See them", page))
page = headless.Settle(headless.Press("right", page))
web.Get(at) --> 2
```

## Touches

| Où | Touche | Ce qu'elle fait |
|---|---|---|
| sur l'image | Entrée, Espace | la montre en grand |
| | Maj+Gauche, Maj+Droite | moins large, plus large, de 5 centièmes |
| | Tab | à ses outils, puis à sa légende |
| en la recadrant | les flèches | déplacent la partie gardée |
| | Maj et une flèche | change sa taille |
| | Tab | à ses quatre coins, l'un après l'autre |
| sur un coin | les flèches | déplacent ce coin |
| | Entrée, Échap | garde le cadre, y renonce |
| en grand | Gauche, Droite, Page haut, Page bas | l'image d'avant, celle d'après |
| | +, -, 0 | plus près, plus loin, toute l'image |
| | Échap | ferme |

Au doigt, un appui choisit l'image et montre ses outils ; en grand, un doigt qui glisse change d'image et un double
appui rapproche. Pendant qu'on recadre une image, un doigt tire aussitôt la partie gardée ou un de ses coins ; un coin
prend un appui de 24 pixels de large, 44 sous un doigt. L'image n'est pas chargée de nouveau quand son cadre change.

## Ce qu'entend un lecteur d'écran

Une image nommée par sa description, ou "Image without a description" ; sa largeur est un `slider` de 10 à 100, qui dit
chaque changement. Chaque coin du cadre est un contrôle qui a son nom, "Top left corner". La vue en grand est un `dialog` qui tient le focus et le rend.
