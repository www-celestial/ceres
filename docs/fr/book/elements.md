# Éléments d'une application web

Les éléments qu'une application web prend à HTML, chacun dessiné par Ceres et complet sur chaque plateforme : à la
souris, au clavier, au doigt et au lecteur d'écran, dans le thème sombre et le thème clair, sur un téléphone et sur un
ordinateur. Chacun a sa page, avec une page qui s'en sert, les touches qu'il prend, ce qu'entend un lecteur d'écran, et
la façon dont il se compare à l'élément de HTML et au widget Material de Flutter.

| Élément | Ceres | HTML | Page |
|---|---|---|---|
| une case à cocher | `web.Checkbox` | `<input type=checkbox>` | [Case à cocher et interrupteur](checkbox.md) |
| un interrupteur | `web.Switch` | `<input type=checkbox switch>` (Safari seulement) | [Case à cocher et interrupteur](checkbox.md) |
| un choix parmi quelques-uns | `web.RadioGroup` | `<input type=radio>` | [Groupe de boutons radio](radio.md) |
| une valeur, une plage | `web.Slider`, `web.Range` | `<input type=range>` (une seule poignée) | [Curseur et plage](slider.md) |
| l'avancement d'une tâche | `web.Progress`, `web.Spinner` | `<progress>` | [Barre de progression et indicateur d'activité](progress.md) |
| un texte de plusieurs lignes | `web.TextArea` | `<textarea>` | [Zone de texte](textarea.md) |
| une boîte de dialogue | `web.Dialog` | `<dialog>` | [Boîte de dialogue](dialog.md) |
| un menu, un menu contextuel | `web.Menu`, `web.ContextMenu` | aucun (`<select>` n'en est pas un) | [Menu et menu contextuel](menu.md) |
| une infobulle | `web.Tooltip` | `title=""` | [Infobulle](tooltip.md) |
| une grille de données | `web.Grid` | `<table>`, sans touches | [Grille](grid.md) |
| des fichiers envoyés | `web.Upload` | `<input type=file>` | [Envoi de fichiers](upload.md) |
| une image | `web.Image` | `<img srcset loading=lazy>` | [Image](image.md) |
| un texte à copier | `web.Selectable` | tout texte | [Texte sélectionnable](selectable.md) |
| une recherche pendant qu'on tape | `web.SearchBox` | `<input list>` avec un `<datalist>` | [Champ de recherche](searchbox.md) |

## Ce que fait chacun

- **Le clavier** : chacun prend le focus avec Tab (un groupe de boutons radio une seule fois, à son choix) et répond aux
  touches que les [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) donnent à son rôle ; le focus se montre
  par un anneau de 2 pixels de la couleur d'accent quand c'est le clavier qui l'a déplacé, et pas après un clic, comme
  le `:focus-visible` d'un navigateur.
- **Un lecteur d'écran** : chacun est un nœud de l'arbre sémantique avec son rôle ARIA, son nom, sa valeur et son état,
  que le DOM caché du navigateur donne au lecteur d'écran (NVDA, JAWS, VoiceOver, Orca) sous forme de vrais éléments :
  `checkbox` avec `aria-checked`, `radio` avec sa place dans son groupe (`aria-posinset` et `aria-setsize`), `slider`
  avec `aria-valuenow` et `aria-valuetext`, `dialog` avec `aria-modal`, `grid` avec `aria-rowcount` et l'`aria-rowindex`
  de chaque ligne visible. [Les back-ends](backends.md) disent comment.
- **Un doigt** : un toucher est un clic, un glissement fait défiler, et la zone qui prend le doigt fait au moins
  24 pixels (WCAG 2.2, 2.5.8), même là où le dessin est plus petit, comme une case à cocher de 16.
- **Sombre et clair** : chacun prend ses couleurs dans le thème, `web.Dark`, `web.Light` ou le thème de base, et
  `web.System()` suit le réglage du système quand il change. Chaque paire d'un texte et de son fond est au moins à
  4,5:1, et chaque bord qu'une personne doit voir à 3:1 (WCAG 2.2 AA, 1.4.3 et 1.4.11), ce que vérifie
  `headless.Contrasts`, sur chaque surface de l'apparence : la page d'une application web (le fond de `web.Shell`), un
  panneau, une carte, une boîte de dialogue, et la page nue de `web.Light` ou de `web.Dark`, son *desk*, l'espace entre
  les panneaux d'un outil de bureau.
- **Moins de mouvement** : avec le réglage du système qui réduit les animations (`prefers-reduced-motion`), rien ne
  glisse ni ne tourne : un indicateur d'activité reste immobile, une barre de progression sans valeur montre une bande
  fixe.
- **Rien à payer sans eux** : les éléments sont le *kit* de `src/web/plus.ce`, chargé par le premier d'entre eux qu'une
  page monte. Une page qui n'en a aucun ne paie rien pour eux, ni en taille ni en temps : son module ne contient rien de
  leur code, et aucune frame ne les cherche.

## Ce sur quoi ils reposent

Chaque élément prend ses touches et ses rôles d'un modèle de l'ARIA Authoring Practices Guide (W3C), et son comportement
d'une bibliothèque du web dont le code est ouvert ; sa page en dit plus.

| Élément | Touches et rôles | Comportement |
|---|---|---|
| Case à cocher, interrupteur | [Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/), [Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) | Checkbox, Switch de Radix UI (MIT) |
| Groupe de boutons radio | [Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) | RadioGroup de Radix UI (MIT) |
| Curseur, plage | [Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/), [Slider (Multi-Thumb)](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/) | Slider de Radix UI (MIT) |
| Barre de progression, indicateur d'activité | `progressbar` de WAI-ARIA | Progress de Radix UI (MIT) |
| Zone de texte | `textbox` de WAI-ARIA, `aria-multiline` | le `<textarea>` caché de Monaco, l'historique de CodeMirror 6 (MIT) |
| Boîte de dialogue | [Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | Dialog de Radix UI (MIT) |
| Menu, menu contextuel | [Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/), [Menu and Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/) | DropdownMenu, ContextMenu de Radix UI (MIT) |
| Infobulle | [Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) | Tooltip de Radix UI (MIT) |
| Grille | [Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/), sa grille de données | Glide Data Grid (MIT) |
| Envoi de fichiers | `button`, `progressbar` de WAI-ARIA | react-dropzone, le Dashboard d'Uppy (MIT), tus |
| Image | `img` de WAI-ARIA | `<picture>` de HTML, BlurHash (MIT) |
| Texte sélectionnable | la sélection de texte du navigateur | `SelectionArea` de Flutter (BSD-3-Clause) |
| Champ de recherche | [Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/), sa liste qui complète | DocSearch d'Algolia, les combobox de Radix UI et de Headless UI (MIT) |

L'apparence est celle du thème, `web.Dark` ou `web.Light`, dense comme l'est la page d'une application web : une case à
cocher de 16 pixels dans une ligne de 24.

## Entendus par un lecteur d'écran

Orca 51.1 (AT-SPI 2.62) avec Firefox 160 sur le compositeur Wayland de GNOME (mutter 51.1), sur les pages de la galerie,
les touches tapées une à une. Orca parlait français, la langue du système : ses mots sont donnés ici tels qu'il les a
dits, et les textes de la galerie, en anglais, tels qu'ils sont écrits. Sur chaque page, il dit d'abord le titre de la
page, *Ceres — the elements*, que la page a un point de repère (et un tableau, sur celle de la grille), puis *contenu
principal*.

| Élément | Touches | Ce que dit Orca |
|---|---|---|
| Case à cocher | Tab, Espace, Tab, Espace, Tab | *Remember me, case à cocher, cochée*, puis sa note *On this computer only* ; *non cochée* ; *All rows, case à cocher, partiellement cochée* ; *cochée* ; *Remember me, case à cocher, non cochée* |
| Curseur, plage | Tab, Droite, Droite, Tab, Gauche | *Volume, curseur horizontal, 40 %* ; *41 %* ; *42 %* ; *Price, tableau de bord, Price minimum, curseur horizontal, 20 €, 25 pour cent* ; *15 €* |
| Menu | Tab, Entrée, Bas, Bas, Droite, Échap, Échap | *File, réduit, bouton, ouvre un menu* ; *File menu, Open, Ctrl+O* ; *Bold, élément de menu avec case à cocher, cochée* ; *Export, réduit, ouvre un menu* ; *étendu, File menu, PDF* ; *File menu, Export, réduit, ouvre un menu* ; *File, réduit, bouton, ouvre un menu* |
| Grille | Tab, Bas, Bas, Droite, Fin | *Invoices, Number, en-tête de colonne, F-1* ; *F-2, ligne 3* ; *F-3, ligne 4* ; *Client, en-tête de colonne, Garage Roux, colonne 2* ; *Total, en-tête de colonne, 123,50 EUR, colonne 3* |

Les lignes de la grille comptent sa ligne de titres : F-2 est la ligne 3 du tableau tel que le lit un lecteur d'écran,
son en-tête étant la ligne 1.

## Vérifiés par axe-core

Chaque page de la galerie est vérifiée par [axe-core](https://github.com/dequelabs/axe-core) dans Chrome, pour les
règles de WCAG 2.2 A et AA et les bonnes pratiques : son DOM caché tel que le trouve un lecteur d'écran, un menu ouvert
et une infobulle affichée sur les leurs. `tools/webshot.sh` le lance à côté des autres tests du navigateur et échoue à
la moindre violation ; il prend axe-core sur npm, sa somme de contrôle vérifiée.

## Galerie

Chaque élément dans Chrome, sombre et clair, tel que les prend `tools/docshots.sh`, sur la page d'une application web
(le fond de `web.Shell`).

| | Sombre | Clair |
|---|---|---|
| Case à cocher | ![Trois cases à cocher sur une page sombre : Remember me cochée, avec la note On this computer only en dessous ; All rows dans l'état mixte, un tiret dans sa case ; Locked grisée.](../../book/images/elements-checkbox-dark.png) | ![Les mêmes cases dans le thème clair.](../../book/images/elements-checkbox-light.png) |
| Interrupteur | ![Deux interrupteurs sur une page sombre : Dark mode activé, sa poignée à droite sur la couleur d'accent ; Send a weekly summary désactivé, avec sa note Mondays, 8:00.](../../book/images/elements-switch-dark.png) | ![Les mêmes interrupteurs dans le thème clair.](../../book/images/elements-switch-light.png) |
| Groupe de boutons radio | ![Le groupe Size : S, M et L, L choisi, sa marque ronde remplie de la couleur d'accent, l'anneau de focus autour.](../../book/images/elements-radio-dark.png) | ![Le même groupe dans le thème clair.](../../book/images/elements-radio-light.png) |
| Curseur, plage | ![Un curseur Volume à 41 %, sa valeur à sa droite, l'anneau de focus autour de sa poignée ; dessous, la plage Price de 20 € à 80 €, la piste entre ses deux poignées de la couleur d'accent.](../../book/images/elements-slider-dark.png) | ![Le même curseur et la même plage dans le thème clair.](../../book/images/elements-slider-light.png) |
| Barre de progression, indicateur d'activité | ![Une barre Upload à 45 %, une barre Sync dont la bande se déplace, et un indicateur d'activité Loading.](../../book/images/elements-progress-dark.png) | ![Les mêmes barres et le même indicateur dans le thème clair.](../../book/images/elements-progress-light.png) |
| Zone de texte | ![La zone de texte Notes de deux lignes, Call Ana about invoice 1017. et Send the reminder on Monday., avec le focus, son curseur à la fin.](../../book/images/elements-textarea-dark.png) | ![La même zone de texte dans le thème clair.](../../book/images/elements-textarea-light.png) |
| Boîte de dialogue | ![La boîte de dialogue Rename the file par-dessus la page assombrie : son titre, un bouton de fermeture en haut à droite, le champ New name qui contient invoice-1017.pdf avec le focus, et les boutons Cancel et Rename en bas.](../../book/images/elements-dialog-dark.png) | ![La même boîte de dialogue dans le thème clair.](../../book/images/elements-dialog-light.png) |
| Menu | ![Le menu File ouvert sous son bouton : Open avec son icône et sa touche Ctrl O, Bold coché, Export avec une flèche, son sous-menu ouvert à sa droite avec PDF et CSV, un trait, puis Delete grisé.](../../book/images/elements-menu-dark.png) | ![Le même menu dans le thème clair.](../../book/images/elements-menu-light.png) |
| Infobulle | ![Le bouton Save, et dessous son infobulle Save the file (Ctrl+S) sur la couleur d'un menu.](../../book/images/elements-tooltip-dark.png) | ![La même infobulle dans le thème clair.](../../book/images/elements-tooltip-light.png) |
| Grille | ![La grille Invoices de 100 000 lignes : Number, Client et Total, les lignes F-2 à F-4 choisies, de la couleur d'accent, après Maj et Bas deux fois, le focus sur une cellule de F-4.](../../book/images/elements-grid-dark.png) | ![La même grille dans le thème clair.](../../book/images/elements-grid-light.png) |
| Envoi de fichiers | ![La zone d'un envoi de fichiers, son bord en tirets, son icône, Drop files here or, et le bouton Choose files.](../../book/images/elements-upload-dark.png) | ![La même zone dans le thème clair.](../../book/images/elements-upload-light.png) |
| Image | ![Une image aux couleurs floues, de 240 pixels de large, à côté de la même image coupée en un carré de 120 aux coins arrondis.](../../book/images/elements-image-dark.png) | ![Les mêmes images dans le thème clair.](../../book/images/elements-image-light.png) |
| Texte sélectionnable | ![Invoice 1017, Atelier Brun, due on 13 December et Total 1,240.00 €, une partie sélectionnée par un glissement, surlignée de la couleur d'accent.](../../book/images/elements-selectable-dark.png) | ![Les mêmes textes dans le thème clair.](../../book/images/elements-selectable-light.png) |
| Champ de recherche | ![Le champ qui contient brun, et sous lui quatre factures trouvées, la deuxième éclairée, chacune avec une ligne de son texte dont le mot Brun est en gras ; sous elles, 4 of 11.](../../book/images/elements-searchbox-dark.png) | ![La même recherche dans le thème clair.](../../book/images/elements-searchbox-light.png) |

## Face à HTML et à Flutter

HTML donne la plupart de ces éléments pour rien, et un lecteur d'écran les connaît bien : Ceres doit faire aussi bien
avant de faire plus. Là où il fait plus, c'est que HTML le laisse à chaque application : un menu, une grille de données
de beaucoup de lignes, une plage à deux poignées, le focus d'une boîte de dialogue qui revient, un envoi qui reprend
après une coupure. Les widgets Material de Flutter font tout cela sur chaque plateforme, dessinés par Flutter, comme le
fait Ceres ; sur le web, Flutter donne son arbre sémantique au navigateur derrière un bouton, *Enable accessibility*,
sur lequel un lecteur d'écran doit d'abord appuyer, alors que Ceres tient son DOM caché dès la première frame.

Chaque page dit ce que coûte chacun : les octets de son module et le temps de sa frame, à côté de l'élément de HTML sur
la même machine, mesurés avec les traces de Chrome.
