# Grille

Une grille de données : beaucoup de lignes, cent mille et plus, lues et choisies au clavier comme dans un tableur,
triées par un titre, copiées dans un tableur sous forme de cellules. Une [Table](widgets.md#table-and-column) montre des
lignes ; une grille sert à travailler dessus.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/dict
```

`web.Grid(source, columns, key)` : `source` est une liste de lignes ou un signal d'une liste, `columns` sont des
`web.Column` (son titre, sa cellule, `sort` pour trier par elle, `align`, `width`), et `key(row)` distingue ses lignes.
`picked`, un signal d'un dictionnaire des clés des lignes choisies, est à l'application, qui le lit et le change (il en
est créé un quand il manque) ; `open(row)` s'exécute sur Entrée ou un double clic sur une ligne. `label` la nomme pour
un lecteur d'écran, `height` est sa hauteur avec ses titres, `width` sa largeur.

```cesia
rows = [{N: k, Name: "Row $k"} for k in 1..100000]
picked = web.Signal(dict.Dict())
grid = web.Grid(rows, [web.Column("N", r -> r.N), web.Column("Name", r -> r.Name)], r -> r.N, picked = picked, label = "Rows", height = 300)
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([grid], pad = 10))]), width = 600, height = 400)
page = headless.Press("space", headless.Press("down", headless.ClickOn("Row 1", page)))
dict.Keys(web.Get(picked)) --> [2]
page = headless.Press("end", page, ctrl = true)
```

Seules les lignes visibles sont dessinées, et données à un lecteur d'écran, chacune avec sa place parmi toutes : une
grille de cent mille lignes coûte autant qu'une de vingt, à son début, à sa fin, et à chaque cran de la molette.

![La grille Invoices de 100 000 lignes : Number, Client et Total, les lignes F-2 à F-4 choisies, de la couleur d'accent, après Maj et Bas deux fois, le focus sur une cellule de F-4.](../../book/images/elements-grid-dark.png)

## Touches

Comme le dit la [data grid des ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/grid/), le focus va de
cellule en cellule :

| Touche | Ce qu'elle fait |
|---|---|
| Gauche, Droite, Haut, Bas | la cellule d'à côté, au-dessus, en dessous |
| Début, Fin | la première, la dernière cellule de la ligne |
| Ctrl+Début, Ctrl+Fin | la première, la dernière ligne |
| Page préc., Page suiv. | une page de lignes plus haut, plus bas |
| Espace | choisit seule la ligne qui a le focus |
| Ctrl+Espace | ajoute la ligne qui a le focus aux lignes choisies, ou l'en retire |
| Maj avec un déplacement | choisit la suite de lignes depuis celle où il a commencé |
| Ctrl+A, Échap | choisit toutes les lignes, aucune |
| Entrée | sur un titre, trie par lui ; sur une ligne, l'ouvre |
| Ctrl+C | copie les lignes choisies en texte, une tabulation entre les cellules, qu'un tableur colle en cellules |

La souris choisit une ligne d'un clic, en ajoute une avec Ctrl, une suite avec Maj ; un clic sur un titre trie, un
second dans l'autre sens ; le bord d'un titre, tiré, redimensionne sa colonne.

## Ce qu'entend un lecteur d'écran

Un nœud `grid` avec `aria-multiselectable`, `aria-rowcount` (toutes ses lignes et ses titres) et `aria-colcount` ; un
`row` pour chaque ligne visible avec son `aria-rowindex` et son `aria-selected`, un `gridcell` pour chaque cellule ; les
titres sont des `columnheader`. Le lecteur d'écran dit « Row 2, ligne 3 sur 100 001, sélectionnée ».

## Face à HTML et à Flutter

`<table>` montre des lignes, sans touches, sans choix ni tri : une grille en HTML est une bibliothèque (AG Grid, la
grille de MUI), qui ne dessine elle aussi que les lignes visibles. Le `DataTable` de Flutter met en page chaque ligne ;
une grille de beaucoup de lignes y est aussi un package (`two_dimensional_scrollables`, `pluto_grid`).

Ses touches et ses rôles sont ceux de la grille de données du modèle
[Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) des ARIA Authoring Practices, et elle se comporte comme
[Glide Data Grid](https://github.com/glideapps/glide-data-grid) (MIT), une grille elle aussi dessinée sur un canvas :
ses lignes virtuelles, ses cellules visibles dans un DOM caché pour un lecteur d'écran, les lignes choisies copiées en
texte séparé par des tabulations.
