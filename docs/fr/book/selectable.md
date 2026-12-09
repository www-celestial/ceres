# Texte sélectionnable

Des textes qu'une personne sélectionne à la souris et copie, comme sur n'importe quelle page du web : le numéro d'une
facture, une adresse, les lignes d'un journal. Une page dessinée sur un canvas n'a aucun texte que le navigateur puisse
sélectionner : `web.Selectable` rend cet usage à ses textes.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
```

`web.Selectable(item)` rend sélectionnables les textes que dessine `item` : un appui et un glissement sélectionnent
d'une lettre à une autre à travers eux tous, dans l'ordre où on les lit (de haut en bas, puis de gauche à droite), quel
que soit le widget qui les a dessinés, un titre, un paragraphe, les cellules d'un tableau. Un double clic sélectionne un
mot, trois clics une ligne ; Maj et un appui étendent la sélection, et de même Maj et Gauche ou Droite (une lettre),
Début ou Fin (jusqu'aux bouts de la ligne) une fois qu'il a le focus. Ctrl+C la copie, une tabulation entre deux textes
d'une même ligne et un saut de ligne entre les lignes ; Ctrl+A sélectionne tout ; Échap, ou un appui en dehors, la
lâche. Un widget à l'intérieur, un bouton ou un champ, garde sa propre souris.

```cesia
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([web.Selectable(web.Stack([web.Title("Invoice 42"), web.Text("Paid in full")]))], pad = 10))]),
  width = 400, height = 200)
page = headless.Press("c", headless.Press("a", headless.Click(30, 30, page), ctrl = true), ctrl = true)
page.Plus.Copied --> "Invoice 42\nPaid in full"
```

Dans un navigateur, la copie va au presse-papiers du système ; sur le back-end headless, un test la lit dans
`Plus.Copied`.

![Invoice 1017, Atelier Brun, due on 13 December et Total 1,240.00 €, une partie sélectionnée par un glissement, surlignée de la couleur d'accent.](../../book/images/elements-selectable-dark.png)

## Face à HTML et à Flutter

Tout texte de HTML est sélectionné par le navigateur, ses poignées sur un téléphone comprises. Flutter dessine ses
textes comme le fait Ceres et leur rend cet usage de la même façon : `SelectionArea` autour d'eux.

Il fait ce que fait le `SelectionArea` de Flutter (BSD-3-Clause) : un glissement, un double clic pour un mot, un triple
clic pour une ligne, Maj avec un appui ou avec les flèches pour étendre la sélection, Ctrl+A et Ctrl+C.
