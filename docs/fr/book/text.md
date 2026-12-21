# Texte en segments

Un texte en plusieurs styles, comme le corps d'un message : un jour en gras, un dossier en italique, un ancien prix
barré, une référence dans le style du code, un nom dans une couleur à lui. `web.Text` prend une liste de segments et les
met en page comme un seul texte.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/dict

(* The plain theme without its band of keys, and a page of one widget in a column of width pixels. *)
quiet = dict.Put("Keys", false, web.Theme)
one(w, width) = headless.Open(web.App([web.Route("/", _ -> web.Stack([w], width = width))], theme = quiet),
  width = 400, height = 120)
```

## Les segments

Chaque segment est un texte, ou `{Text, Font, Strike, Color}` : `Font` l'un des quatre styles, `"body"`, `"strong"`
(gras), `"italic"` et `"code"` ; `Strike = true` trace une ligne à travers ses mots ; `Color` est la sienne, `0xRRGGBB`
ou un rôle du thème, comme `"Accent"`. Ce qu'un segment ne dit pas est celui du texte : la `font` et la `color` données
à `web.Text`, à sa taille `size`. Un signal ou une fonction peut donner la liste, comme ils donnent un texte simple, et
le texte est redessiné quand elle change.

```cesia
message = ["Rendez-vous ", {Text: "jeudi", Font: "strong"}, " à 10 h avec le ", {Text: "dossier", Font: "italic"}, " — ",
  {Text: "ancien prix", Strike: true}, " ", {Text: "D-104", Font: "code"}, " ", {Text: "@Marc", Color: 0x4f8cff}]
page = one(web.Text(message), 120)
headless.Draw(page) -->
```

Sur le back-end headless, un caractère fait 7 pixels de large et une ligne 21 de haut : les places se vérifient à la
main. La première ligne tient 17 caractères, « Rendez-vous » dans le style du corps et « jeudi » en gras après lui.

## Coupé entre les mots

Le texte se coupe entre les mots à la largeur qu'on lui donne, à travers ses segments : une ligne porte les parties de
plusieurs segments, et un segment se coupe là où se coupent ses mots, chaque partie dessinée dans le style de son
segment. Un segment barré a une ligne à travers sa partie sur chaque ligne. Un mot est ce qui se trouve entre deux
espaces, quels que soient les segments qu'il couvre : « gro » en gras puis « s » forment un seul mot, qui passe entier à
la ligne suivante, jamais « un gro » ici et « s » à la ligne d'après.

```cesia
headless.Draw(one(web.Text(["un ", {Text: "gro", Font: "strong"}, "s mot"]), 42)) -->
```

Chaque mot est mesuré une fois pour couper les lignes, et chaque partie d'un segment sur une ligne une fois pour la
placer : un texte de nombreux segments, comme un long message, coûte ce que coûtent ses caractères. Un texte simple,
qui reçoit une valeur et non une liste, est mis en page et dessiné comme avant.

Un mot d'un texte simple plus large que sa largeur, comme une longue adresse, est coupé à cette largeur entre deux de
ses lettres (un emoji, un drapeau, une lettre et son accent restent entiers), comme le fait `overflow-wrap: anywhere` en
CSS : il ne dépasse jamais sa boîte ni la fenêtre. Une largeur qui ne tient pas même une lettre (une colonne qui se
ferme) ne coupe aucun mot.

```cesia
headless.Draw(one(web.Text("https://exemple.fr/agenda"), 84)) -->
```

## Écrit de droite à gauche

Un paragraphe dont la première lettre forte est d'une écriture de droite à gauche (hébreu, arabe, syriaque, thâna,
n'ko...) est mis en page et dessiné depuis la droite : chacune de ses lignes à la droite de sa boîte, et sa boîte à la
droite de sa pile, là où un paragraphe écrit de gauche à droite se place à gauche. Les chiffres, les espaces et les signes
avant cette lettre ne comptent pas : « 123 שלום » va de droite à gauche, « Bonjour שלום » de gauche à droite. C'est la
façon dont l'algorithme bidirectionnel d'Unicode trouve la direction d'un paragraphe (ses règles P2 et P3) ; le
navigateur dessine chaque ligne avec son propre moteur, qui ordonne les lettres et lie celles de l'arabe. Un texte en
segments met son premier segment à droite, et `web.TextArea` écrit aussi depuis la droite, son curseur, sa sélection et
la souris en miroir. Les textes et les champs du DOM caché portent `dir="auto"`, pour qu'un lecteur d'écran lise
chacun dans sa direction.

```cesia
headless.Draw(one(web.Text("مرحبا بكم"), 120)) -->
```

![Des paragraphes arabe et hébreu à droite de leur colonne, un latin à gauche, une zone de texte en arabe écrite depuis sa droite, et une longue adresse coupée au bord de sa colonne.](../../book/images/text-bidi.png)

## Entendu par un lecteur d'écran

Un texte en segments est un seul nœud de l'arbre de sémantique, les textes de ses segments mis bout à bout, sur tout le
texte, comme un texte simple.

```cesia
headless.Tree(page) -->
```

## Le style italique

`"italic"` est un style de chaque back-end, pour un texte simple aussi, comme `web.Text("dossier", font = "italic")` :
dans un navigateur, l'italique de la police du système (`italic system-ui`) ; dans une fenêtre de SDL3, Adwaita Sans
Italic, l'italique de l'Adwaita Sans du corps, sous la SIL Open Font License comme elle ; sur le back-end headless, un
caractère aussi large que dans les autres styles, et `italic` après la taille de son texte dans la liste de dessin.
