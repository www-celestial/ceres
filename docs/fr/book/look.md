# Le page look

Le *page look* est la façon dont l'application de messagerie de Celestial est dessinée : Figtree et IBM Plex Mono pour
les lettres, un seul vert pétrole pour toute action, une barre de modules à gauche (presque noire dans le theme sombre,
d'un pétrole profond dans le clair), la liste des conversations sur le papier et la conversation sur une carte aux coins
arrondis. C'est un look de Ceres, à côté du *plain look* (l'encre sur le papier, le look de base) et de `web.Dark` et
`web.Light` (le look d'un outil de bureau, voir [Une mise en page d'outil de bureau](desk.md)) : une application le
choisit en deux mots, et rien ne change pour une application qui ne le choisit pas.

![Une page de messagerie dans le page look, sombre : à gauche la barre de modules avec le bouton Discussions allumé, la liste de quatre conversations sous un champ de recherche et les puces All et Unread, All choisie et cernée de pétrole, la première conversation choisie avec un badge 2, et à sa droite la conversation sur une carte, un message qui nomme le lecteur sur une bande chaude, et la boîte d'écriture avec un bouton Send en pétrole.](../../book/images/look-dark.png)

![La même page dans le theme clair : un papier gris, la barre de modules d'un pétrole profond, une carte blanche, la ligne choisie et la puce choisie en pétrole pâle, le même pétrole pour le badge et pour Send.](../../book/images/look-light.png)

La page de ces images est construite dans [Une page de messagerie](#une-page-de-messagerie) plus bas, et refaite par
`tools/docshots.sh` (`tools/docshots/look/look.ce`).

## L'activer

Un **theme** est l'ensemble des couleurs, des tailles et des **fonts** (les jeux de lettres, chacun d'un dessin et d'une graisse) avec lequel une page est dessinée. Le page
look en a deux, `web.PageDark` et `web.PageLight` ; `look = "page"` dit à l'application qu'elle est une page de ce look,
si bien que les choix qu'une personne fait sur sa machine (sombre, clair, ou celui du système) donnent ces deux themes
et non ceux de l'outil de bureau.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/list
use std/text

routes = [web.Route("/", p -> web.Stack([web.Button("Send", () -> missing, style = "primary"),
  web.Button("Light", () -> web.SetLook(p, theme = "light"))], pad = 12))]
app = web.App(routes, theme = web.PageDark, look = "page")
page = headless.Open(app, width = 1280, height = 760)
page.Theme.Name --> "dark"
page.Theme.Fonts.Body --> "Figtree"
page.Theme.Field --> 32
```

`look` vaut `"desktop"` par défaut. Avec `look = "page"` et sans `theme`, l'application démarre en `web.PageDark`.
`web.System(dark = web.PageDark, light = web.PageLight)` suit le choix du système, sombre ou clair. Le choix d'une
personne, fait par `web.SetLook(p, theme = "light")` ou par le bouton de theme de la barre du haut d'un `web.Shell` et gardé sur sa machine, se lit
comme l'un de ces deux : `"dark"` est `web.PageDark`, `"light"` est `web.PageLight`, `"system"` est
`web.System(dark = web.PageDark, light = web.PageLight)`.

```cesia
page = headless.ClickOn("Light", page)
page.Theme.Name --> "light"
page.Theme.Back --> 0xf2f4f5
```

Une personne qui avait choisi « light » dans le look de bureau, avant que l'application passe au page look, a `"light"`
gardé sur sa machine : au prochain démarrage elle a `web.PageLight`, non `web.Light`.

```cesia
kept = headless.Store()
kept.Put("look theme", "light")
headless.Open(app, store = kept).Theme.Chrome --> 0x0e3a3a
```

## Tokens et rôles

Un **token** est une valeur du design sous son nom : une couleur `0xRRGGBB` (une couleur dessinée par-dessus d'autres
est `[couleur, alpha]`, alpha de 0 à 255) ou une taille en pixels. `web.Tokens.Web = {Dark, Light, Shape, Type}` tient
ceux du page look : `Dark` et `Light` les couleurs de chaque theme, `Shape` les rayons, `Type` les fonts et leurs
tailles. Un **rôle** est un champ d'un theme, le nom par lequel une couleur est donnée dans un widget
(`color = "Muted"`, `fill = "Panel"`) : une page écrite avec des rôles est juste dans les deux themes sans couleur à
elle. Un theme prend chacun de ses rôles à un token, et ses rôles sont ceux de `web.Dark`, avec ceux qui lui sont
propres : `Chrome`, `ChromeRaised`, `ChromeInk`, `ChromeMark`, `ChromeMarkInk`, `Faint`, `Mention`, `MentionInk`,
`SoftInk`, `SoftHover`, `Notice`, `Count` (tous dans le tableau plus bas), `IconStroke` (l'épaisseur du trait de ses
icônes) et `Fonts` (les familles de ses lettres) ; une largeur de téléphone en règle d'autres (voir [Sur une largeur de
téléphone](#sur-une-largeur-de-téléphone)).

```cesia
web.Tokens.Web.Dark.Primary --> 0x14807b
web.Tokens.Web.Shape.RCard --> 12
web.PageLight.Chrome --> 0x0e3a3a
web.PageDark.Link --> 0x5dd0c6
```

`Tokens.Web.Dark` et `Tokens.Web.Light` donnent aussi une valeur à chaque nom de token de `web.Tokens.Desktop` (un widget
lit ses couleurs par ces noms), réglée sur les valeurs de la page ; le violet d'un état et les couleurs des séries d'un
graphique (`S1` à `S5`) sont ceux du bureau.

| Rôle | Token | Ce qu'il peint | Sombre | Clair |
|---|---|---|---|---|
| `Back` | `Desk` | le fond de la page, et la liste dessus | `#101316` | `#f2f4f5` |
| `Panel` | `Panel` | une carte : la conversation | `#16191d` | `#ffffff` |
| `Paper` | `Recessed` | un creux : une bande enfoncée sous le fond | `#0e1114` | `#f7f8f8` |
| `Raised` | `Dropdown` | un menu, un dialogue, une bulle | `#1e2226` | `#ffffff` |
| `Hover` | `GhostHover` | un bouton ou une ligne sous la souris | `#1c2024` | `#e6ecee` |
| `Pressed` | `GhostPress` | la même, enfoncée | `#24292e` | `#d7e0e3` |
| `Soft` | `SelectInactive` | ce qui est choisi : une ligne, une puce, une bascule enfoncée | `#13302e` | `#dcefed` |
| `SoftInk` | `SoftInk` | le texte sur `Soft` : le libellé de la puce choisie | `#5dd0c6` | `#0b5c5c` |
| `SoftHover` | `SoftHover` | `Soft` sous la souris : la puce, la ligne ou la bascule choisie | `#173a37` | `#d2e9e7` |
| `Edge` | `Divider` | un trait discret entre des parties | `#24292e` | `#e7eaec` |
| `Line` | `InputLine` | la bordure d'un contrôle et de la boîte d'écriture | `#30363c` | `#cdd3d7` |
| `Ink` | `Fg` | le texte | `#e8ebed` | `#14181c` |
| `Strong` | `FgStrong` | le texte d'un titre | `#e8ebed` | `#14181c` |
| `Muted` | `FgMuted` | le texte de second rang | `#9aa2a9` | `#545b61` |
| `Faint` | `Faint` | le texte le plus discret : une heure, « modifié » | `#8b939a` | `#646b71` |
| `Accent` | `Primary` | le bouton principal, un badge de compte | `#14807b` | `#0f6e6e` |
| `Link` | (le sien) | le soulignement d'un lien, l'élément courant, un mot trouvé | `#5dd0c6` | `#0f6e6e` |
| `Danger` | `Err` | une erreur, une suppression | `#f2706a` | `#bb2626` |
| `Ok` | `Ok` | une réussite | `#3fb26b` | `#267241` |
| `Warn` | `Warn` | un avertissement | `#f2c35b` | `#8a5300` |
| `Count` | `Count` | le fond d'un badge qui demande à être vu, blanc dessus : le compte d'un onglet sur un téléphone | `#d93a3a` | `#c62828` |
| `Notice` | `Notice` | une bande discrète qui se remarque : un message épinglé | `#132623` | `#ecf5f4` |
| `Mention` | `Mention` | la bande d'un message qui nomme le lecteur | `#2a2413` | `#fff4dc` |
| `MentionInk` | `MentionInk` | le texte dessus | `#f2c35b` | `#8a5300` |
| `Chrome` | `Chrome` | la barre de modules | `#0a0c0e` | `#0e3a3a` |
| `ChromeRaised` | `ChromeRaised` | le bouton allumé dessus, un bouton sous la souris | `#1c2024` | `#1a5654` |
| `ChromeInk` | `ChromeInk` | les icônes dessus | `#aab2b9` | `#b9d3d1` |
| `ChromeMark` | `ChromeMark` | la marque du module montré dessus, le bouton de l'espace | `#3fc1b8` | `#3fc1b8` |
| `ChromeMarkInk` | `ChromeMarkInk` | le texte sur cette marque | `#0b1f1e` | `#0b1f1e` |
| `Header` | `Header` | l'en-tête d'un tableau ou d'une grille | `#0e1114` | `#f7f8f8` |
| `Disabled` | `FgDisabled` | ce qui est désactivé | `#8b939a` | `#62676c` |
| `Grid` et `Rule` | `Grid` | les lignes d'un tableau, les règles d'un graphique | `#24292e` | `#e7eaec` |
| `Chosen` | `Select` | ce qui est sélectionné : une ligne d'une grille, le texte sélectionné d'une zone de texte qui a le focus | `#14807b` | `#0f6e6e` |
| `ChosenInk` | `SelectInk` | le texte dessus | `#ffffff` | `#ffffff` |
| `Band` | `Panel` | la bande de touches, une barre d'outils, une barre d'état | `#16191d` | `#ffffff` |

Deux tokens n'ont pas de rôle à eux et se lisent par leur nom : `Input`, le remplissage d'un champ (`#16191d` en sombre,
`#ffffff` en clair), et `Focus`, la couleur du cadre d'un champ qui a le focus (`#14807b`, `#0f6e6e`), avec `FocusHalo`, le
halo autour (`[0x5dd0c6, 56]`, `[0x0f6e6e, 41]`).

Un look à soi peut nommer neuf tokens de plus, qui changent le dessin de ce qui se tient au-dessus d'une page. Sans eux
rien ne change ; aucun des deux themes d'ici ne les a.

| Token | Ce qu'il change | Sans lui |
|---|---|---|
| `MenuRow` | la hauteur d'une ligne de menu ; les lignes se tiennent alors à 5 du cadre, leurs icônes à 8 dans la ligne, et les traits vont d'un bord à l'autre | celle d'un contrôle |
| `MenuIcon` | la couleur des icônes d'un menu | celle de leur libellé |
| `MenuLit` | le remplissage de la ligne active d'un menu ou d'une liste de résultats | `Soft` |
| `MenuEdge` | le cadre d'un menu, d'un dialogue, d'un popover | `Line` |
| `MenuGap` | les pixels entre un bouton et son menu ou son popover ; sans place à droite, celui-ci finit alors où finit le bouton | 2 pour un menu, 4 pour un popover |
| `FileTiles` | les carrés des sortes de fichiers, `{pdf, sheet, doc, lock, other}`, chacun `[icône, fond]` | les couleurs de la palette |
| `Added`, `Removed`, `RemovedInk` | dans `web.Editor`, ce qui est derrière les mots des marques `"added"` et `"removed"`, et l'encre de ces derniers | un vert, un rouge, un rouge sombre ; plus foncés dans un thème sombre |
| `SwitchOn` | la piste d'un `web.Switch` allumé | `Primary` |
| `ToastMark` | le bouton d'un `web.Toast` | `ChromeMark` |
| `PeerFont` | la font du nom d'un collègue dans un `web.Editor`, comme `"strong"` | `"body"` |
| `TreeRow` | la hauteur d'une ligne d'un `web.Tree` | 28 |
| `TreeOn`, `TreeOnInk`, `TreeEdge` | le remplissage de la ligne choisie d'un `web.Tree`, ses mots, et un cadre autour | `Soft`, `SoftInk`, sans cadre |
| `TreeDot` | un point de 6 à droite de la ligne choisie, tant que rien d'autre n'y est | sans point |
| `Veil`, `VeilAt` | la couleur qui assombrit la page sous un dialogue, et combien elle en couvre, en pour cent | presque noir, 45 |

```cesia
use std/dict

own = {MenuRow: 32, MenuIcon: 0x7c828c, MenuLit: 0xeaedf4}
look = web.PageLook(dict.Merge(web.Tokens.Web.Light, own), "light", 0x2559c8)
look.MenuRow --> 32
```

Chaque texte, sur chaque surface où il est dessiné, atteint le contraste que WCAG 2.2 AA demande d'un texte, 4,5 pour 1,
et l'anneau du focus 3 pour 1 ; `tests/contrast.test.ce` mesure chaque paire. Le temps d'un appui seulement, trois
textes passent sous ce seuil : sur le `Pressed` clair, `#d7e0e3`, `Faint` est à 4,03 pour 1, `Ok` à 4,39 et le `Danger`
d'un téléphone à 4,19. Les couleurs du design sont gardées, sauf trois, déplacées vers la nuance la plus proche de leur
teinte qui l'atteint : le `Faint` sombre de `#858d95` (4,19 sur `Soft`) à `#8b939a`, le `Ok` clair de `#2e8a4f` à
`#267241`, le `Danger` clair de `#c62828` à `#bb2626`. Le bord discret d'un champ, `Line`, n'est pas un texte et
n'atteint pas 3 pour 1 ; un champ se distingue de la page par son remplissage. `InputLineHigh`, `#8b939a` en sombre et
`#62676c` en clair, est le bord d'une case à cocher ou d'un bouton radio et le rail d'un curseur, qui ne sont pas du
texte non plus mais doivent se voir.

### Rayons, tailles et fonts

| `Tokens.Web.Shape` | Pixels | Utilisé par |
|---|---|---|
| `RControl` | 8 | les boutons, les champs, les lignes, les lignes d'un menu, une bulle |
| `RFile` | 10 | la carte d'un fichier, un bouton de la barre de modules, un `web.Tile` |
| `RCard` | 12 | la carte de la conversation |
| `RMenu` | 12 | un menu, un dialogue, la boîte d'écriture |
| `RPill` | 999 | une pilule, une puce : la moitié de sa hauteur |
| `RKey` | 4 | une touche de clavier |

`Tokens.Web.Type` tient `Font` (`"Figtree"`), `Code` (`"IBM Plex Mono"`) et les tailles `Body` 14, `Small` 12,5, `Title`
17, `Figure` 20, `Line` 21, en pixels, et `Weights` `[400, 600, 700]`. L'`IconStroke` d'un theme de page est l'épaisseur
des traits dont ses icônes sont dessinées, sur la grille de 24 de Lucide (le carré propre des icônes) : 1,5 sur un poste
de bureau et 1,75 sur une largeur de téléphone, comme les dessinent les maquettes, là où un theme qui n'en a pas dessine
les 2 de Lucide.

Un theme de page est d'un pixel plus grand que celui de l'outil de bureau et ses champs sont de quatre pixels plus hauts,
à chaque densité :

| Densité | Texte (`Size`) | Champ | Ligne |
|---|---|---|---|
| `"dense"` | 13,5 | 28 | 24 |
| `"compact"` (par défaut) | 14 | 32 | 30 |
| `"comfortable"` | 15 | 38 | 44 |

Sur une fenêtre plus étroite que 760 pixels, celle d'un téléphone, un champ et une ligne font 44 pixels de haut, une
cible pour un doigt, à toute densité. La page suit la fenêtre au passage de 760 dans les deux sens, sans taille restée
d'avant.

```cesia
headless.Open(app, width = 390, height = 760).Theme.Field --> 44
comfortable = web.App(routes, theme = web.PageDark, look = "page", density = "comfortable")
headless.Open(comfortable, width = 1280, height = 760).Theme.Size --> 15
headless.Open(comfortable, width = 1280, height = 760).Theme.Field --> 38
```

## Un contraste plus fort

Deux themes de plus, `web.PageDarkMore` et `web.PageLightMore`, mettent chaque texte à 7:1 sur ce sur quoi il est
dessiné (WCAG 1.4.6, niveau AAA ; le texte d'un widget éteint à 4,5:1) et les bords des champs et des cases à 3:1. Une
page de ce look les prend d'elle-même quand le système demande un contraste plus fort (`prefers-contrast: more`), ou
quand une personne le choisit : `web.SetLook(p, contrast = "more")`, `"normal"` pour jamais, `"system"` (par défaut)
pour suivre de nouveau le système. Le look d'un outil de bureau garde `web.Dark` et `web.Light`. Les fonds et le texte
principal restent ; ces rôles changent :

| Rôle | Token | Sombre | Sombre, plus | Clair | Clair, plus |
|---|---|---|---|---|---|
| `Muted` | `FgMuted` | `#9aa2a9` | `#bdc5cd` | `#545b61` | `#40464c` |
| `Faint` | `Faint` | `#8b939a` | `#bdc5cc` | `#646b71` | `#40464c` |
| `Disabled` | `FgDisabled` | `#8b939a` | `#969ea5` | `#62676c` | `#5e6267` |
| `Line` | `InputLine` | `#30363c` | `#787f86` | `#cdd3d7` | `#787d81` |
| `Accent`, `Chosen` | `Primary`, `Select` | `#14807b` | `#08635f` | `#0f6e6e` | `#0c6161` |
| `Link` | (le sien) | `#5dd0c6` | `#64d7cc` | `#0f6e6e` | `#0a4e4e` |
| `SoftInk` | `SoftInk` | `#5dd0c6` | `#64d7cc` | `#0b5c5c` | `#0a5252` |
| `Danger` | `Err` | `#f2706a` | `#fdb1ab` | `#bb2626` | `#8c0f13` |
| `Ok` | `Ok` | `#3fb26b` | `#6bda91` | `#267241` | `#025126` |
| `Warn` | `Warn` | `#f2c35b` | `#f2c35b` | `#8a5300` | `#643b03` |
| `Count` | `Count` | `#d93a3a` | `#b40219` | `#c62828` | `#b20615` |
| `ChromeInk` | `ChromeInk` | `#aab2b9` | `#aab2b9` | `#b9d3d1` | `#d7f1ef` |

Les six visages (`Face1` à `Face6`, le rond d'une personne sans photo) sont plus sombres dans les deux, pour leurs
initiales en blanc.

```cesia
web.PageDarkMore.Faint --> 0xbdc5cc
web.PageLightMore.Accent --> 0x0c6161
more = headless.Prefs({Contrast: "more"}, headless.Open(app, width = 1280, height = 760))
more.Theme.Muted == web.PageDarkMore.Muted --> true
```

![Le page look à 7:1 dans son theme sombre : les textes discrets plus clairs, les bords du champ et des cases plus nets.](../../book/images/look-more-dark.png)

Quand le système force ses propres couleurs (les thèmes de contraste de Windows, `forced-colors: active`), la page se
peint dans ces couleurs : un navigateur donne ses huit couleurs système, et chaque rôle prend celle que le système
veut pour lui. Les `fill` et `color` de la page donnés par rôle suivent ; une couleur donnée en nombre reste.

| Couleur système | Les rôles qu'elle peint |
|---|---|
| `Canvas` | les fonds : `Back`, `Panel`, `Paper`, `Header`, `Hover`, `Pressed`, `Soft`, `Notice`, `Mention`, `Chrome` |
| `CanvasText` | les textes et leurs traits : `Ink`, `Strong`, `Muted`, `Faint`, `Danger`, `Ok`, `Warn`, `Line`, `Edge`, `ChromeInk` |
| `LinkText` | `Link`, `SoftInk` |
| `Highlight` | `Accent`, `Chosen`, `Count`, `ChromeMark`, et l'anneau du focus |
| `HighlightText` | le texte posé dessus : `ChosenInk`, `OnAccent`, `ChromeMarkInk` |
| `ButtonFace` | `Raised` (un menu, un dialogue) et les visages |
| `ButtonText` | `FaceInk`, les initiales sur un visage |
| `GrayText` | `Disabled` |

```cesia
colors = {Canvas: 0x000000, CanvasText: 0xffffff, LinkText: 0xffff00, Highlight: 0x1aebff, HighlightText: 0x000000,
  ButtonFace: 0x000000, ButtonText: 0xffffff, GrayText: 0x3ff23f}
forced = headless.Prefs({Colors: colors}, headless.Open(app, width = 1280, height = 760))
forced.Theme.Back --> 0x000000
forced.Theme.Link --> 0xffff00
headless.Prefs({Colors: missing}, forced).Theme.Back == web.PageDark.Back --> true
```

![La même page dans les couleurs forcées du système, ici blanc avec des textes noirs : le bouton principal en Highlight, l'anneau du focus autour.](../../book/images/look-forced.png)

## Moins de mouvement et un texte plus grand

Le page look bouge peu : un message apparaît en fondu, un panneau glisse, une réaction saute. Avec moins de mouvement,
celui que la personne choisit (`web.SetLook(p, motion = "less")`) ou celui du système (`prefers-reduced-motion`, suivi
quand il change), rien ne bouge et les spinners s'arrêtent ; `motion = "full"` bouge même quand le système en demande
moins.

Ses tailles sont des tokens, elles grandissent donc avec le texte : `web.SetLook(p, textSize = 200)`, ou la taille de
texte du navigateur, rend chaque texte, ligne, champ et espace deux fois plus grand ; les 44 pixels d'un téléphone
restent le minimum.

| Taille | 100 | 200 |
|---|---|---|
| `Size` (le texte) | 14 | 28 |
| `Title` | 17 | 34 |
| `Row` | 30 | 60 |
| `Field` | 32 | 64 |
| `Gap` | 8 | 16 |

```cesia
large = headless.Prefs({Text: 200}, headless.Open(app, width = 1280, height = 760))
large.Theme.Field --> 64
still = headless.Prefs({Motion: "reduce"}, headless.Open(app, width = 1280, height = 760, motion = true))
still.Still --> true
```

![Le page look avec le texte du navigateur deux fois plus grand : le titre, les textes, les boutons, le champ et la bande des touches.](../../book/images/look-text-200.png)

## Ce que fait chaque widget dans ce look

Seul un theme de page, un theme qui a le rôle `Chrome`, dessine comme le dit cette section. Dans tout autre theme,
chaque widget est dessiné comme avant, sauf quelques corrections que prend tout theme (le CHANGELOG les liste).

- **Boutons.** Rayon 8. `"primary"` est rempli de `Accent` et son libellé est gras ; un bouton secondaire n'a pas de
  remplissage et un cadre en `Line` ; un bouton *ghost* (sans fond ni cadre tant que la souris n'est pas dessus) ou
  d'icône n'a pas de cadre. Une touche (la `key` d'un bouton) est du texte de code à 11 pixels dans un cadre de rayon 4,
  sans remplissage, et n'est pas dessinée sur une largeur de téléphone, qui n'a pas de clavier : la touche appuie
  toujours sur le bouton là où il y en a un. Pour la même raison, la bande de touches du pied de la fenêtre ne s'y
  montre pas.
- **Champs** (`web.Input`, `web.Select`, `web.DateInput`, `web.TextArea`, un bouton de style `"field"`). Remplis du
  token `Input`, cadrés en `Line` (en token `InputLineHover` sous la souris) ; `web.Input`, `web.Select`, `web.DateInput` et
  `web.TextArea`, avec le focus, sont cadrés du token `Focus` (le pétrole) après un halo de 3 pixels autour, et en `Danger`
  quand ils sont invalides. Un bouton de style `"field"` a l'anneau de focus de tout bouton, un cadre de 1 pixel en `Focus`
  et un halo de 1 pixel.
- **Liens.** Un `web.Link` est de l'encre grasse, soulignée en `Link` seulement sous la souris. Un *run* d'un texte (un segment, `{Text, Font, Strike, Color}`) n'est pas un lien : un mot qui en a l'air est un run avec
  `Color: "Link"`, qui garde cette couleur. Tout lien est un arrêt de Tab ; dans le focus qu'y a
  mis le clavier, il est entouré d'un anneau à sa boîte, au rayon d'un contrôle.
- **Pilules et puces.** Une `web.Pill` de ton `"Accent"` est un badge plein, blanc et gras sur `Accent`, comme le compte
  de messages non lus d'une ligne ; une de ton `"Warn"` est dessinée en `Mention` et `MentionInk`. Les `web.Chips` sont
  des pilules séparées sur une ligne qui ne passe jamais à la ligne, hautes de 28 pixels (36 sur un téléphone), chacune
  cadrée en `Line`, son libellé de 13 pixels en `Ink` (medium, à la taille du texte, sur un téléphone) ; la puce choisie
  est remplie de `Soft` et cadrée en `Accent` (en `Link` sur un téléphone), son libellé gras en `SoftInk`. Une puce sous
  la souris est remplie de `Hover`, la puce choisie de `SoftHover`. Une ligne que sa largeur coupe s'efface sur ses 32
  derniers pixels (40 sur un téléphone) et glisse de côté sous la molette et sous un doigt qui la balaie de côté,
  jusqu'à ses bouts ; à un bout, la molette fait défiler la page. Dans un navigateur, un doigt la fait glisser là où le
  navigateur ne fait pas défiler la page lui-même (un `web.Fill`) ; sur une page que le navigateur fait défiler, il
  prend le doigt pour lui.
- **Lignes qui vont vers une route.** `web.Row(…, to = "/c/purchasing")` et `web.Stack(…, to = …)` vont vers une route
  à un clic n'importe où dedans que ne prend aucun enfant. Sous la souris, la ligne est remplie de `Hover` à son rayon,
  enfoncée de `Pressed` ; une ligne qui a un remplissage (la ligne choisie, en `Soft`) le garde, nuancé de son encre par-dessus (son `Ink` à l'alpha 20 sous la souris, 40 enfoncée). Son
  titre est un `web.Link` vers la même route : ce lien est l'unique arrêt de Tab de la ligne, et pour un lecteur d'écran
  et dans un navigateur il s'étend sur toute la ligne.
- **Menus, dialogues et bulles.** `web.Menu`, `web.ContextMenu`, `web.Dialog` et le panneau de `web.EmojiButton` sont des
  cartes de rayon 12 remplies de `Raised` et cadrées en `Line`, sur une ombre ; les lignes d'un menu gardent le rayon 8
  d'un contrôle, l'active en `Soft` avec son texte en encre. Un `web.Tooltip` est arrondi à 8 et n'a pas d'ombre : le
  page look garde ses ombres pour les menus, les dialogues et la barre d'outils d'un `web.Chat`.
  `web.Menu(label, items, icon = "ellipsis", bare = true)` ne montre que son icône, dans le carré d'un bouton d'icône,
  sans chevron ; `label` est ce que dit un lecteur d'écran.
- **Le champ de recherche et la palette.** La liste d'un `web.SearchBox` est une carte du même genre. Les résultats qui
  ont le même `Label` se suivent sous un seul titre (12 pixels, gras, `Muted`) au lieu de le répéter à leur droite ; le
  résultat actif est en `Soft`, et les mots trouvés sont gras, en `Link`. `web.SearchBox(…, inline = true)` met les
  résultats dans la page sous le champ, comme une palette dans son dialogue, et `web.Dialog(…, top = true)` se tient
  près du haut de la fenêtre, son haut à 96 pixels dans un theme de page (celui des maquettes ; à 12 % de la hauteur de
  la fenêtre, 48 pixels au moins, dans un autre theme), et l'y garde à mesure que les résultats viennent, si bien que le
  champ ne bouge pas.
- **Bascules et tuiles.** Un `web.Button` ou un `web.IconButton` avec `pressed` (sourdine, épingle) est une bascule :
  tant qu'il est enfoncé il est dessiné sur `Soft`, son libellé et son icône en `Link`, dans tous les themes.
  `web.Tile(icon, label, onClick)` est un bouton de 56 pixels de haut avec une icône de 20 pixels au-dessus d'un libellé
  de 11 pixels ; dans un theme de page il est cadré en `Line` avec un rayon de 10, et sur un poste de bureau il fait 52
  pixels de haut, son icône 16 et son libellé 11,5, comme les tuiles des maquettes.
- **La boîte d'écriture.** Un `web.TextArea` dont la boîte la plus proche au-dessus qui a une `border` (une pile ou une ligne) ne dessine ni
  remplissage ni cadre à lui ; cette boîte est cadrée du token `Focus` avec un halo de 3 pixels, autour d'elle et jamais sur son intérieur, tant que la
  zone a le focus.
- **La barre de modules.** Sur une boîte remplie de `"Chrome"`, un bouton fantôme ou d'icône est dessiné en `ChromeInk`,
  relevé en `ChromeRaised` et blanc sous la souris. Le module où l'on est est un bouton d'icône dans une pile remplie
  de `"ChromeRaised"`, de rayon 10.
- **Les chemins d'un téléphone.** `web.TabBar(items)` est la barre des chemins au pied de la fenêtre d'un téléphone,
  chaque `web.Item` un lien avec son icône au-dessus de son libellé. Sur une largeur de téléphone, elle fait 69 pixels
  de haut (un trait fin d'`Edge` au-dessus d'éléments hauts de 68), sur le fond de la page ; l'élément de la route
  montrée a son icône dans une pilule de `Soft`, en `Link`, et son libellé gras en `SoftInk`, les autres en `Muted` ; un
  compte est un badge de `Count`, blanc, en haut à droite de la pilule. Plus large, et dans tout autre theme, la barre
  fait 56 pixels de haut sur `Panel`, l'élément courant en `Link` et un compte dans un petit badge d'`Accent`.

## Sur une largeur de téléphone

Une fenêtre plus étroite que 760 pixels est celle d'un téléphone. Là, un theme de page prend le look téléphone de ses
maquettes, et le reprend chaque fois que la fenêtre passe 760, dans un sens ou dans l'autre :

- ses champs et ses lignes font 44 pixels de haut (voir les densités plus haut), ses icônes sont dessinées d'un trait de
  1,75 (`IconStroke`), aucune touche et aucune bande de touches ne se montrent (son champ `Keys` vaut false : un
  téléphone n'a pas de clavier ; la bande demande toujours, tant qu'une vue quittée avec des changements non enregistrés
  attend), et son champ `Phone` vaut true, que lisent les widgets pour prendre les formes d'un téléphone (des puces de
  36 de haut, la barre des chemins de 69, des boutons d'icône de 44 sur 44) ; une partie vivante d'une page le lit par
  `web.LookOf(page).Phone` ;
- ses rôles prennent les couleurs du téléphone : chaque rôle du tableau ci-dessous vient d'un token à lui, un **Phone
  token** (un token lu seulement sous 760 pixels), que le theme porte comme un champ du même nom.

| Rôle | Phone token | Sombre | Clair |
|---|---|---|---|
| `Back` | `PhoneBack` | `#101316` | `#ffffff` |
| `Well` (le remplissage d'un champ) | `PhoneField` | `#1c2126` | `#f2f5f6` |
| `Edge` | `PhoneLine` | `#24292e` | `#e7eaec` |
| `Line` | `PhoneBorder` | `#30363c` | `#cdd3d7` |
| `Ink` et `Strong` | `PhoneInk` | `#e8ebed` | `#14181c` |
| `Muted` | `PhoneMuted` | `#9aa2a9` | `#545b61` |
| `Faint` | `PhoneFaint` | `#858d95` | `#646b71` |
| `Accent` | `PhoneBrand` | `#14807b` | `#0f6e6e` |
| `OnAccent` (le texte dessus) | `PhoneOnBrand` | `#ffffff` | `#ffffff` |
| `Link` | `PhoneLink` | `#5dd0c6` | `#0f6e6e` |
| `Soft` | `PhoneTint` | `#13302e` | `#dcefed` |
| `SoftInk` | `PhoneTintInk` | `#5dd0c6` | `#0b5c5c` |
| `SoftHover` | `PhoneTintHover` | `#173a37` | `#d2e9e7` |
| `Notice` | `PhoneBand` | `#132623` | `#ecf5f4` |
| `Mention` | `PhoneMention` | `#2a2413` | `#fff4dc` |
| `MentionBar` (sa barre à gauche) | `PhoneMentionBar` | `#c9971f` | `#d99a00` |
| `MentionInk` | `PhoneMentionInk` | `#f2c35b` | `#8a5300` |
| `Guest` et `GuestInk` (l'étiquette d'un invité) | `PhoneGuest`, `PhoneGuestInk` | `#33291a`, `#f2c35b` | `#fff1d6`, `#8a5300` |
| `Danger` | `PhoneDanger` | `#f2706a` | `#c62828` |
| `Hover` et `Pressed` | `PhoneHover` | `#1c2024` | `#e6ecee` |

`PhoneBack`, le fond de la page sur un téléphone, est blanc dans le look clair, là où le `Back` du poste de bureau est
un papier gris, et le même que `Back` dans le sombre. Les tokens qu'un widget lit par leur nom suivent aussi : `Fg` et
`FgStrong` de `PhoneInk`, `Primary` de `PhoneBrand`, `GhostPress` de `PhonePress` (un bouton enfoncé : `#24292e` en
sombre, `#d7e0e3` en clair), `PrimaryHover` et `PrimaryPress` de `PhoneBrandHover` et `PhoneBrandPress` (l'accent sous
la souris et enfoncé), et les autres comme leurs rôles. Un rôle qui n'a pas de Phone token (`Count`, `Chrome`,
`Panel`…), ou dont un theme n'a pas le Phone token, garde sa valeur de poste de bureau.

Une application qui change un rôle de `web.PageLight` ou de `web.PageDark` change donc aussi son Phone token, sinon un
téléphone montre la valeur du token : `Back` réglé seul donne du blanc sous 760 pixels.

```cesia
own = web.PageLight
own.Back = 0xe9eef0
headless.Open(web.App(routes, theme = own, look = "page"), width = 390, height = 760).Theme.Back --> 0xffffff
own.PhoneBack = 0xe9eef0
headless.Open(web.App(routes, theme = own, look = "page"), width = 390, height = 760).Theme.Back --> 0xe9eef0
```

## Une page de messagerie

Cette page est celle des images. D'abord les conversations, et une ligne de la liste : son nom et le début de son dernier
message, son heure, et un badge de ceux qui ne sont pas lus, sur `Soft` quand c'est celle qui est ouverte.

```cesia
conversations = [
  {Id: "purchasing", Name: "Purchasing", Last: "Bo: The quote is ready", Time: "10:42", Unread: 2},
  {Id: "sales", Name: "Sales team", Last: "Ana Martin: Thank you all", Time: "9:15", Unread: 0},
  {Id: "bo", Name: "Bo Durand", Last: "See you on Monday", Time: "Tue", Unread: 0},
  {Id: "workshop", Name: "Workshop", Last: "Léa: The saw is back", Time: "Mon", Unread: 0}]

defn row(c, current)
  web.Row([
    web.Grow(web.Stack([web.Link(c.Name, "/c/$(c.Id)", lines = 1), web.Text(c.Last, color = "Muted", lines = 1)], gap = 2)),
    web.Stack([web.Text(c.Time, size = "small", color = "Muted"), if c.Unread > 0 web.Pill("$(c.Unread)", tone = "Accent", dot = false) else missing end],
      gap = 4, align = "end")],
    gap = 8, pad = 8, radius = 8, fill = if c.Id == current "Soft" else missing end, to = "/c/$(c.Id)")
end
```

La liste, avec son champ de recherche, ses puces et un bouton de nouvelle discussion. `phoneFill = true` lui garde ses 300
pixels sur un poste de bureau et la fait remplir la fenêtre sur un téléphone, dans les 12 pixels de marge de la page et les 12 de la liste ; son champ de
recherche, donné `width = 100000`, remplit aussi la liste.

```cesia
search = web.Signal("")
show = web.Signal("all")

defn conversationList(current)
  web.Stack([
    web.Row([web.Grow(web.Title("Discussions", level = 2)), web.IconButton("square-pen", "New discussion", () -> missing)]),
    web.Input(search, label = "Search", placeholder = "Search", icon = "search", width = 100000),
    web.Chips(show, [web.Chip("all", "All"), web.Chip("unread", "Unread", count = 1)], label = "Show"),
    web.Stack([row(c, current) for c in conversations], gap = 2)],
    gap = 8, pad = 12, width = 300, phoneFill = true)
end
```

La conversation : un message qui nomme le lecteur est sur `Mention` avec son texte en `MentionInk`, et la boîte d'écriture
est une pile avec une `border`, ce qui rend la zone de texte qu'elle contient sans cadre et met le focus sur la pile.

```cesia
draft = web.Signal("")
settings = web.Signal(false)
muted = web.Signal(false)
pinned = web.Signal(true)

defn message(who, time, body, mention = false)
  web.Stack([
    web.Row([web.Text(who, font = "strong"), web.Text(time, size = "small", color = "Faint")], gap = 8),
    web.Text(body, color = if mention "MentionInk" else missing end)],
    gap = 2, pad = if mention 8 else 0 end, radius = 8, fill = if mention "Mention" else missing end)
end

defn card(c)
  web.Stack([
    web.Row([web.Grow(web.Title(c.Name, level = 2, lines = 1)),
      web.Menu("Actions", [web.MenuItem("Mute", () -> web.Set(muted, not web.Get(muted)), icon = "bell-off", checked = muted),
        web.MenuItem("Pin", () -> web.Set(pinned, not web.Get(pinned)), icon = "pin", checked = pinned),
        web.Divider(), web.MenuItem("Notifications…", () -> web.Set(settings, true), icon = "settings")], icon = "ellipsis", bare = true)]),
    web.Stack([message("Bo Durand", "10:40", "The quote for the new saw is ready."),
      message("Bo Durand", "10:42", "@Ana Martin can you approve it before noon?", mention = true),
      message("Ana Martin", "10:44", "Sending it to the bank now.")], gap = 12),
    web.Spacer(),
    web.Stack([web.TextArea(draft, label = "Message", placeholder = "Write a message", rows = 2, grows = 6),
      web.Row([web.IconButton("at-sign", "Mention", () -> missing), web.IconButton("smile", "Emoji", () -> missing), web.Spacer(),
        web.Button("Send", () -> web.Set(draft, ""), style = "primary", icon = "send")])],
      border = "Line", radius = 12, pad = 8, gap = 4)],
    gap = 12, pad = 16)
end
```

La barre de modules et la page. Sur un téléphone, `web.Wide` laisse de côté la barre et la carte : la liste est la
fenêtre.

```cesia
defn rail()
  web.Stack([
    web.Stack([web.IconButton("message-square", "Discussions", () -> missing)], fill = "ChromeRaised", radius = 10),
    web.IconButton("star", "Starred messages", () -> missing),
    web.Spacer(),
    web.IconButton("settings", "Settings", () -> web.Set(settings, true))],
    fill = "Chrome", width = 56, pad = 8, gap = 8, align = "center")
end

defn screen(id)
  c = [x for x in conversations if x.Id == id][1]
  web.Fill(web.Row([web.Wide(rail(), phone = web.Stack([])), conversationList(id),
    web.Wide(web.Grow(web.Stack([card(c)], fill = "Panel", radius = 12)), phone = web.Stack([]))], gap = 0, align = "start"))
end

defn notifications()
  web.Dialog(settings, "Notifications",
    web.Stack([web.Switch(muted, "Mute this discussion", note = "No sound, no badge"), web.Switch(pinned, "Pin it to the top of the list")], gap = 12),
    actions = [web.Button("Cancel", () -> web.Set(settings, false)), web.Button("Save", () -> web.Set(settings, false), style = "primary")])
end

pageRoutes = list.Concat([web.Route("/", _ -> web.Stack([screen("purchasing"), notifications()]))],
  [web.Route("/c/$(c.Id)", _ -> web.Stack([screen(c.Id), notifications()])) for c in conversations])
messaging = web.App(pageRoutes, theme = web.System(dark = web.PageDark, light = web.PageLight), look = "page")
```

Ouverte à la largeur d'un poste de bureau, elle montre la liste et la conversation ; un clic sur une ligne va vers sa
route, que dit le *heading* (le titre structurant) de la carte ; chaque texte qu'elle dessine atteint 4,5 pour 1, dans le theme sombre
comme dans le clair.

```cesia
desk = headless.Open(messaging, width = 1280, height = 760)
text.Contains("heading \"Purchasing\"", headless.Tree(desk)) --> true
desk = headless.ClickOn("Sales team", desk)
text.Contains("heading \"Sales team\"", headless.Tree(desk)) --> true
list.All([r.Ratio >= 4.5 for r in headless.Contrasts(desk)]) --> true
night = headless.Scheme(true, desk)
list.All([r.Ratio >= 4.5 for r in headless.Contrasts(night)]) --> true
```

Sur une largeur de téléphone, la barre et la carte sont de côté, la liste remplit la fenêtre dans ces marges, le champ
et le bouton font 44 pixels de haut, et la bande de touches n'est plus là.

```cesia
phone = headless.Open(messaging, width = 390, height = 760)
text.Contains("textbox \"Search\" = \"\" at 24,76 342x44", headless.Tree(phone)) --> true
text.Contains("button \"Discussions\"", headless.Tree(phone)) --> false
text.Contains("first field", headless.Draw(phone)) --> false
```

![La liste sur un téléphone, dans le theme clair, sur un fond blanc : le titre Discussions avec le bouton d'une nouvelle, le champ de recherche, les puces All et Unread 1 sur une ligne, All choisie et cernée de pétrole, quatre lignes de 60 pixels, la deuxième choisie en pétrole pâle, et pas de bande de touches au pied, un téléphone n'ayant pas de clavier.](../../book/images/look-phone-light.png)

Le menu du bouton à trois points de la carte s'ouvre sous lui, une carte de rayon 12 sur une ombre : Mute avec la cloche
barrée, Pin avec sa coche, un trait, puis Notifications….

![Le menu de la conversation ouvert dans le theme sombre : Mute avec une cloche barrée et Pin avec une coche, un trait, puis Notifications… avec un rouage, dans une carte cernée d'un trait fin en haut à droite de la conversation.](../../book/images/look-menu-dark.png)

Notifications… ouvre un dialogue sur la page, assombrie.

![Le dialogue Notifications dans le theme clair, sur la page assombrie : deux interrupteurs, Mute this discussion avec sa note No sound, no badge, éteint, et Pin it to the top of the list, allumé en pétrole, puis Cancel et Save en pétrole.](../../book/images/look-dialog-light.png)

### Une palette et les chemins d'un téléphone

La touche Ctrl K ouvre une palette : un dialogue près du haut de la fenêtre avec un champ de recherche *inline* (dont les
résultats sont dans la page, sous lui) ; sur un téléphone la touche n'est pas dessinée sur son bouton, qui y fait 44 pixels
de haut, et les chemins entre les pages sont une barre au pied.

```cesia
names = ["Purchasing", "Sales team", "Bo Durand", "Workshop"]
open = web.Signal(false)
found(q) = {Rows: [{Title: n, Snippet: "", Label: "Discussion"} for n in names if text.Contains(text.Lower(q), text.Lower(n))], Total: 1}
palette = web.Dialog(open, "Go to…", web.SearchBox(found, label = "Go to", placeholder = "A discussion", inline = true, width = 360), top = true)
home = web.Fill(web.Stack([web.Grow(web.Stack([web.Button("Go to…", () -> web.Set(open, true), key = "C-k", icon = "search"), palette], pad = 12)),
  web.TabBar([web.Item("Discussions", icon = "message-square", to = "/"), web.Item("Starred", icon = "star", to = "/starred", count = 2)], label = "Main")], gap = 0))
shell = web.App([web.Route("/", _ -> home)], theme = web.PageDark, look = "page")
desk = headless.Open(shell, width = 1280, height = 760)
phone = headless.Open(shell, width = 390, height = 760)
text.Contains("button \"Go to…\" at 12,12 132x32", headless.Tree(desk)) --> true
text.Contains("button \"Go to…\" at 12,12 84x44", headless.Tree(phone)) --> true
desk = headless.Press("k", desk, ctrl = true)
text.Contains("dialog \"Go to…\" at 400,96 480x141", headless.Tree(desk)) --> true
text.Contains("link \"Starred\" = \"2\" href /starred", headless.Tree(phone)) --> true
text.Contains("navigation \"Main\" at 0,704 1280x56", headless.Tree(desk)) --> true
text.Contains("navigation \"Main\" at 0,691 390x69", headless.Tree(phone)) --> true
```

Le bouton fait 132 pixels de large sur le poste de bureau avec sa touche et 84 sur le téléphone sans elle ; le dialogue
de la palette se tient à 96 pixels du haut, celui des maquettes, et la barre des chemins est une navigation avec ses
deux liens, haute de 56 pixels sur le poste de bureau et de 69 sur le téléphone.

## Les fonts

Le page look est dessiné en **Figtree** (le corps, sa face grasse SemiBold, un titre en Bold, une face medium et une
face heavy, et un italique) et en **IBM Plex Mono** (le code, et les chiffres d'un montant). Une **face** est ici une font
dans une graisse et un style ; un theme de page en a sept, chacune une font de la liste de dessin, la liste de ce qu'une
page dessine que lisent les back-ends (les icônes sont aussi des faces de cette liste, une par épaisseur de trait) :
`"body"` (Figtree 400), `"medium"` (Figtree 500), `"strong"` (Figtree 600), `"title"` (Figtree 700), `"heavy"` (Figtree
800), `"italic"` (Figtree italique 400) et `"code"` (IBM Plex Mono 400). Un theme de page nomme les deux familles dans son
champ `Fonts`, `{Body: "Figtree", Code: "IBM Plex Mono"}`.

**Dans un navigateur**, les fonts sont un seul fichier, `web/fonts.js`, que `cesia build --target wasm` copie à côté de la
page comme il copie les icônes : les fonts en WOFF2 (un format compressé de fonts du web), écrites en base64 (des lettres
et des chiffres pour des octets) afin qu'une page n'ait aucun fichier de fonts à aller chercher. Il tient quatre fichiers
pour les sept faces : la **variable font** de Figtree, un seul fichier qui tient toutes les graisses de 300 à 900 (le
navigateur en tire chaque graisse que la page demande, comme Google Fonts sert Figtree), son italique, et l'unique face
d'IBM Plex Mono, coupée en deux fichiers par plages de caractères :

| Face | Source | Découpe |
|---|---|---|
| Figtree 400, 500, 600, 700 et 800, une variable font | Figtree v2.0.3 | découpée en latin et latin-ext (un **subset** : seulement les lettres de ces écritures), 22 316 octets de WOFF2, là où ses cinq faces d'une graisse chacune pesaient 62 852 |
| Figtree italique 400 | Figtree v2.0.3 | la même découpe, 13 020 octets de WOFF2 |
| IBM Plex Mono 400, deux fois | IBM Plex Mono 2.5.0 | les fichiers découpés d'IBM, Latin1 et Latin2, tels qu'IBM les a faits, 30 804 octets de WOFF2 ; ils couvrent latin et latin-ext |

Un navigateur qui n'est pas Chromium prend les faces droites de Figtree dans **`web/fonts-whole.js`** (cinq fichiers d'une graisse, 68 Ko de WOFF2) à la
place de la police variable : une lettre d'une police variable est faite de morceaux qui se recouvrent, et Firefox sous Linux y laisse une coupure claire.
Là, chaque lettre est d'un seul morceau. Chromium ne va jamais chercher ce fichier.

Le budget est de **`web/fonts.js` à 112 000 octets au plus** : il en fait 90 915, soit 66 140 octets de WOFF2 écrits en
88 188 caractères de base64 (quatre chaînes, chacune complétée à part : 29 756 + 17 360 + 23 392 + 17 680), et un test
(`tests/look.test.ce`) échoue quand le fichier dépasse le budget. Sur une connexion mobile lente (50 Ko/s, 400 ms pour
un aller-retour), les fonts arrivent environ 2,2 secondes après le script de la page ; rien ne les attend.

Une page du page look dessine sa **première image dans les fonts du système**, jamais plus tard à cause des fonts, et la
page est remise en page une fois quand elles sont chargées : ce **relayout** (nouvelle mise en page) est l'événement
`{Kind: "fonts"}` de `web.Handle`. Le texte tapé, le curseur et la sélection restent où ils étaient, et la lettre suivante
va au curseur. Une page hors ligne, ou sans `web/fonts.js`, reste dans les fonts du système, se dessine, et ne les
redemande pas et n'échoue pas. Un texte est mesuré à la taille où il est dessiné, multipliée par le **device pixel ratio**
(le nombre de pixels de l'écran qui font un pixel de la page : 2 sur un Mac, la plupart des portables et beaucoup de téléphones, 3 sur certains), si bien que les morceaux
d'une ligne se rejoignent quel que soit l'écran.

**Sur SDL**, une fenêtre du page look emploie les fichiers TTF (des fichiers TrueType, le format que lit SDL) entiers et non modifiés de `src/sdl/fonts` (Figtree Regular,
Medium, SemiBold, Bold, ExtraBold et Italic, une face chacun, IBM Plex Mono Regular), sauf si l'on donne ses propres fonts à `sdl.Run`.

**Les récupérer et les redécouper** se fait avec `tools/fonts.sh` :

```bash
tools/fonts.sh
```

Il demande `curl`, `unzip` et `python3` avec fontTools, brotli et skia-pathops (`pip install fonttools brotli skia-pathops` ; `PYTHON=` nomme un autre
interpréteur, comme celui d'un environnement virtuel). Il vérifie chaque téléchargement par son sha256 (une empreinte du fichier, qu'un fichier changé ne peut garder), écrit les TTF et
les licences dans `src/sdl/fonts`, et écrit `web/fonts.js`.

**Licences.** Les deux fonts sont sous la SIL Open Font License 1.1 ; son texte est à côté de chaque TTF (`Figtree-OFL.txt`,
`IBMPlexMono-OFL.txt`) et est nommé en tête de `web/fonts.js`. Figtree ne déclare aucun Reserved Font Name (nom de font
réservé) : il peut être découpé. Un Reserved Font Name est un nom que la licence garde pour l'original : une font modifiée ne peut pas le garder, si bien que découper IBM Plex Mono (qui a le Reserved Font Name « Plex ») obligerait à lui donner un autre nom. Il n'est **jamais modifié**, et seuls les
fichiers d'IBM sont employés.
