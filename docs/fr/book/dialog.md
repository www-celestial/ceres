# Boîte de dialogue

Une boîte de dialogue pose une question par-dessus la page et tient la page à l'écart de la souris et des touches
jusqu'à ce qu'on y réponde : renommer un fichier, confirmer qu'une facture part. Une question qui ne change encore rien
se pose mieux dans la page elle-même.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
```

`web.Dialog(open, title, body, actions = [])` s'affiche tant que le signal `open` est vrai : son titre, `body` (un
widget) et `actions` (des boutons, en bas, à droite). La page en dessous est assombrie. Le focus va au premier widget de
`body`, sinon d'`actions`, et revient là où il était quand elle se ferme, ou au widget le plus proche autour s'il n'est
plus là ; pour un bouton d'une ligne d'un `web.Tree`, à cette ligne, là où elle est maintenant. Avec `close` (vrai par défaut), un bouton en
haut à droite, Échap et un appui à l'extérieur la ferment ; `alert = true`, pour une question à laquelle il faut
répondre (Supprimer cette facture ?), la garde ouverte jusqu'à ce qu'une action la ferme, et un lecteur d'écran
l'annonce tout de suite. `width` est sa largeur, 480 pixels par défaut ; un contenu plus haut que la fenêtre défile à
l'intérieur. `radius` arrondit ses coins, à la place de ceux du look.

```cesia
open = web.Signal(false)
name = web.Signal("a.txt")
dialog = web.Dialog(open, "Rename the file", web.Input(name, label = "New name", width = 200),
  actions = [web.Button("Cancel", () -> web.Set(open, false)), web.Button("Rename", () -> web.Set(open, false))])
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([web.Button("Rename…", () -> web.Set(open, true)), dialog]))]), width = 700, height = 400)
page = headless.ClickOn("Rename…", page)
page = headless.Type("b.txt", page)
web.Get(name) --> "a.txtb.txt"
page = headless.Press("escape", page)
web.Get(open) --> false
```

Le champ a pris le focus à l'ouverture de la boîte, son curseur à la fin de son texte ; Échap l'a fermée.

![La boîte de dialogue Rename the file par-dessus la page assombrie : son titre, un bouton de fermeture en haut à droite, le champ New name qui contient invoice-1017.pdf avec le focus, et les boutons Cancel et Rename en bas.](../../book/images/elements-dialog-dark.png)

## Où elle se tient

Une boîte de dialogue se tient un peu au-dessus du milieu de la fenêtre. `top = true` la met près du haut, où elle reste
quand son contenu grandit, comme une palette dont les résultats viennent sous le champ ; `top = 72` la met à ce nombre de
pixels. `bare = true` dessine le contenu seul, d'un bord à l'autre. La couleur qui assombrit la page en dessous est celle
du look : `Veil` et `VeilAt`, dans [un look à vous](look.md).

```cesia
web.Dialog(web.Signal(true), "Go to", web.Text("…"), top = 72, bare = true).Top --> 72
```

## Touches

| Touche | Ce qu'elle fait |
|---|---|
| Tab, Maj+Tab | le widget suivant, le précédent de la boîte, en boucle : jamais la page en dessous |
| Échap | la ferme, sauf avec `alert` |
| Entrée | ce que fait le champ ou le bouton |

## Ce qu'entend un lecteur d'écran

Un nœud `dialog` (`alertdialog` avec `alert`) avec `aria-modal`, nommé par son titre ; la page en dessous sort de
l'arbre tant qu'elle est ouverte, comme le fait `inert` en HTML.

## Sources

Ses touches et ses rôles sont ceux du modèle [Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
des ARIA Authoring Practices, et elle se comporte comme le Dialog de [Radix UI](https://www.radix-ui.com/primitives)
(MIT) : le focus va au premier widget de son contenu à l'ouverture et revient à ce qui l'a ouverte à la fermeture ;
Échap et un appui à l'extérieur la ferment.
