# Zone de texte

Un champ de plusieurs lignes : une note, une adresse, le texte d'un message. Son texte passe à la ligne entre les mots à
sa largeur, défile dans ses lignes, et s'édite comme un champ d'une application de bureau.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

`web.TextArea(v, label = "", rows = 4)` est liée à `v`, un signal d'un texte : la frappe le change, et un changement de
lui s'affiche. `label` la nomme pour un lecteur d'écran, `placeholder` s'affiche atténué tant qu'elle est vide, `rows`
est sa hauteur en lignes et `width` sa largeur ; `most` est le plus grand nombre de lettres qu'elle prend ;
`readOnly = true` laisse choisir et copier son texte, pas le changer ; `disabled` la grise.

```cesia
notes = web.Signal("")
page = headless.Type("one", headless.ClickOn("Notes", one(web.TextArea(notes, label = "Notes", rows = 3))))
page = headless.Type("two", headless.Press("enter", page))
web.Get(notes) --> "one\ntwo"
page = headless.Press("z", page, ctrl = true)
web.Get(notes) --> "one\n"
```

Une frappe d'affilée s'annule d'un coup : Ctrl+Z a retiré "two", et laisse la ligne qu'Entrée a commencée.

![La zone de texte Notes de deux lignes, Call Ana about invoice 1017. et Send the reminder on Monday., avec le focus, son curseur à la fin.](../../book/images/elements-textarea-dark.png)

## Touches

| Touche | Ce qu'elle fait |
|---|---|
| Gauche, Droite | le curseur une lettre en arrière, en avant ; avec Ctrl, un mot |
| Haut, Bas | une ligne plus haut, plus bas, au même endroit en largeur |
| Début, Fin | le début, la fin de la ligne ; avec Ctrl, du texte |
| Page préc., Page suiv. | ce que montre le champ, plus haut, plus bas |
| Maj avec l'une de celles-ci | étend la sélection |
| Ctrl+A | sélectionne tout |
| Ctrl+Z ; Ctrl+Y ou Ctrl+Maj+Z | annule ; refait |
| Ctrl+C, Ctrl+X, Ctrl+V | copie, coupe, colle, par le presse-papiers du système |
| Tab | quitte le champ (une tabulation ne s'y tape pas, pour que le clavier ne reste jamais coincé) |

La souris place le curseur, tire une sélection, choisit un mot d'un double clic et une ligne d'un triple.

## Dans un navigateur

Un vrai `<textarea>` du DOM caché, sous le canvas, tient le texte et la sélection : le navigateur y tape, un IME y
compose du chinois ou du japonais avec sa propre fenêtre de candidats, le correcteur orthographique, le remplissage
automatique et la dictée du navigateur fonctionnent, et un lecteur d'écran le lit comme n'importe quel champ. La page
dessine ce que tient l'élément, et l'élément suit ce que la page change.

## Ce qu'entend un lecteur d'écran

Un nœud `textbox` avec `aria-multiline`, nommé par `label`, sa valeur le texte, sa sélection celle de l'élément.

## Face à HTML et à Flutter

`<textarea>` est le même champ, avec l'apparence propre au navigateur ; sa hauteur ne suit pas son texte sans script. Le
`TextField` de Flutter avec `maxLines` est le même, son IME passant par la saisie du navigateur comme ici.

Elle s'édite par-dessus son propre dessin comme l'éditeur de VS Code,
[Monaco](https://github.com/microsoft/monaco-editor) (MIT) : un `<textarea>` caché prend la frappe et la composition
d'un IME ; ses modifications s'annulent par groupes comme l'historique de [CodeMirror 6](https://codemirror.net) (MIT)
les groupe, une frappe d'affilée en un seul.
