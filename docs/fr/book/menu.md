# Menu et menu contextuel

Un menu tient les actions d'une partie de la page qui ne méritent pas chacune un bouton visible : le menu Fichier d'un
éditeur, les actions d'une ligne. Un menu contextuel est le même menu, ouvert là où l'on appuie sur le bouton droit.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

`web.Menu(label, items)` est un bouton qui ouvre ses éléments sous lui : `web.MenuItem(label, onPick)`,
`web.Submenu(label, items)` et `web.Divider()`. La `key` d'un élément, comme "C-o" pour un `web.Button`, s'affiche à sa
droite et le choisit de n'importe où dans la page ; `icon` se place avant son libellé ; `disabled` le grise ; `checked`,
un signal ou une fonction qui vaut vrai ou faux, montre une coche avant lui, et `onPick` bascule alors ce qu'il
représente. `web.ContextMenu(item, items)` donne à la région `item` un menu qui s'ouvre là où l'on y appuie sur le
bouton droit, ou sous le widget qui a le focus avec la touche Menu ou Maj+F10.

```cesia
bold = web.Signal(false)
picked = web.Signal("")
page = one(web.Menu("File", [web.MenuItem("Open", () -> web.Set(picked, "open"), key = "C-o"), web.MenuItem("Bold", () -> web.Set(bold, not web.Get(bold)), checked = bold),
  web.Submenu("Export", [web.MenuItem("PDF", () -> web.Set(picked, "pdf"))])]))
page = headless.Press("enter", headless.Press("down", headless.ClickOn("File", page)))
web.Get(bold) --> true
page = headless.Press("enter", headless.Press("right", headless.Press("end", headless.ClickOn("File", page))))
web.Get(picked) --> "pdf"
```

L'appui sur File a ouvert le menu avec le focus sur Open ; Bas est allé à Bold, Entrée l'a choisi et a fermé le menu.
Fin est allé à Export, le dernier élément, Droite a ouvert son sous-menu sur PDF.

![Le menu File ouvert sous son bouton : Open avec son icône et sa touche Ctrl O, Bold coché, Export avec une flèche, son sous-menu ouvert à sa droite avec PDF et CSV, un trait, puis Delete grisé.](../../book/images/elements-menu-dark.png)

## Un menu dessiné comme n'importe quel widget

`web.Menu(label, items, face = widget)` dessine le bouton comme ce widget seul, à la place de son libellé, de son icône
et de son chevron : le menu du compte d'une app dessiné comme le visage rond de la personne. `label` reste le nom du
bouton pour un lecteur d'écran ; le bouton est un seul arrêt de Tab, un appui, Entrée, Espace ou Bas ouvre le menu, et
Échap rend le focus au bouton, comme pour tout menu. Quand le clavier y amène le focus, un anneau entoure le visage, à son
rayon.
`web.Button(label, onClick, face = widget)` prend un visage de la même façon ([Button](widgets.md#button)) ;
ici le visage est un `web.Avatar`, les initiales de la personne sur un cercle d'une des couleurs du thème.

```cesia
use std/text

face = web.Avatar("Ana Dubois", size = 32)
page = one(web.Menu("Ana · Atelier Dubois", [web.MenuItem("Display", () -> missing), web.MenuItem("Sign out", () -> missing)], face = face))
text.Contains("button \"Ana · Atelier Dubois\"", headless.Tree(page)) --> true
page = headless.Press("enter", headless.Press("tab", page))
text.Contains("menuitem \"Display\" focused", headless.Tree(page)) --> true
```

## Un élément qui jette, une largeur, un pied

`web.MenuItem(…, tone = "Danger")` dessine le libellé et l'icône d'un élément dans un rôle du thème : la couleur avertit
l'œil, les mots doivent le dire à tout le monde. `web.MenuItem(…, note = "4,2 Mo")` met un court
texte, un signal ou une fonction qui en donne un, à droite d'un élément, en gris : la taille de ce qu'il télécharge. `web.Menu(…, width = 272)` donne au menu sa propre largeur, où un
libellé trop long est coupé ; `foot` dit quelque chose de l'objet sous les éléments, en gris, sous un trait, sur autant
de lignes qu'il en faut. C'est un texte, un signal ou une fonction qui en donne un ; les touches le passent, et un
lecteur d'écran le lit comme la description du menu. `web.ContextMenu` prend les mêmes `width` et `foot`.

Les éléments d'un `web.Menu` peuvent être une fonction qui les donne, lue à chaque ouverture : `web.Menu("Actions", () ->
actionsOf(page))` montre ce qu'on peut faire à ce moment-là, et ne fabrique rien tant qu'il est fermé (les touches de ces
éléments ne marchent que menu ouvert). `open`, un signal, est vrai tant que le menu se montre : la page dessine alors
comme tenue la ligne à laquelle il appartient.

```cesia
thrown = web.Signal(false)
row = web.Menu("Actions", [web.MenuItem("Rename", () -> missing, icon = "pencil"), web.Divider(),
  web.MenuItem("Move to the trash", () -> web.Set(thrown, true), icon = "trash", tone = "Danger")], width = 272, foot = "Last changed by Ana, today at 10:12")
page = headless.ClickOn("Actions", one(row))
text.Contains("Last changed by Ana", headless.Draw(page)) --> true
page = headless.Press("enter", headless.Press("end", page))
web.Get(thrown) --> true
```

![Le menu Actions ouvert : Rename avec un crayon, un trait, Move to the trash avec son icône, les deux en rouge, puis un trait et dessous, en petites lettres grises, Last changed by Ana, today at 10:12.](../../book/images/elements-menu-foot-dark.png)

## Un réglage qu'on allume et qu'on éteint

`web.MenuItem(…, checked = on, switch = true)` dessine `checked` comme un interrupteur à droite de l'élément, à la place
de la marque avant lui : pour un réglage qui agit aussitôt, comme la largeur d'une page.

```cesia
wide = web.Signal(false)
page = one(web.Menu("Page", [web.MenuItem("Full width", () -> web.Set(wide, not web.Get(wide)), checked = wide, switch = true)]))
page = headless.Press("enter", headless.ClickOn("Page", page))
web.Get(wide) --> true
```

![Le menu Page ouvert : Rename, puis un trait, puis Full width avec son interrupteur allumé à droite.](../../book/images/elements-menu-switch-light.png)

Une liste de personnes, un formulaire, tout ce qui n'est pas une liste d'actions va plutôt dans un
[popover](popover.md).

## Touches

Comme le dit le [menu button des ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) :

| Touche | Ce qu'elle fait |
|---|---|
| Entrée, Espace, Bas sur le bouton | ouvre le menu, le focus sur son premier élément |
| Bas, Haut | l'élément suivant, le précédent, en boucle, en passant les traits et les éléments grisés |
| Début, Fin | le premier, le dernier élément |
| Droite | ouvre un sous-menu, le focus sur son premier élément |
| Gauche | ferme un sous-menu, le focus de retour sur son élément |
| Entrée, Espace | choisit l'élément, ou ouvre son sous-menu |
| une lettre | l'élément suivant qui commence par les lettres tapées |
| Échap | ferme le menu, le focus de retour sur son bouton |
| Tab | ferme le menu et continue |

La souris ouvre un sous-menu en se posant sur son élément, et le menu reste ouvert pendant qu'elle s'y rend.

## Ce qu'entend un lecteur d'écran

Le bouton est un `button` avec `aria-haspopup` et `aria-expanded` ; le menu un `menu`, ses éléments des `menuitem`, un
`menuitemcheckbox` avec `aria-checked` pour un élément coché, l'élément d'un sous-menu avec `aria-haspopup`.

## Sources

Ses touches et ses rôles sont ceux des modèles [Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) et
[Menu and Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) des ARIA Authoring Practices, et il se comporte
comme le DropdownMenu et le ContextMenu de [Radix UI](https://www.radix-ui.com/primitives) (MIT) : les lettres tapées
trouvent un élément, Droite ouvre un sous-menu et Gauche le ferme, Tab ferme le menu.
