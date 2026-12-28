# Zone de texte

Un champ de plusieurs lignes : une note, une adresse, le texte d'un message. Son texte passe à la ligne entre les mots à
sa largeur, défile dans ses lignes, et s'édite comme un champ d'une application de bureau.

```cesia
use deps/www-celestial/ceres/src/doc
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/list
use std/math
use std/text
use std/value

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

## Grandir

`grows` laisse le champ grandir avec son texte, comme celui d'un message : il a autant de lignes que son texte, une
longue ligne comptant pour les lignes où elle passe, de `rows` (le moins : un `grows` plus petit que `rows` vaut `rows`)
jusqu'à `grows` lignes, et au-delà son texte défile comme il le fait au-delà de `rows`. Sans `grows`, il a `rows`
lignes, comme avant. Ce qui est dessous le suit.

```cesia
message = web.Signal("")
page = headless.Type("one", headless.ClickOn("Message", one(web.TextArea(message, label = "Message", rows = 1, grows = 8))))
page = headless.Type("two", headless.Press("enter", page, shift = true))
web.Get(message) --> "one\ntwo"
```

Le champ avait une ligne de haut, il en a deux.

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

Une lettre est ce qu'on voit comme une : un émoji de plusieurs points de code (❤️, 👍🏽, 👨‍👩‍👧, un drapeau) ou une lettre avec
ses accents combinants se traverse, se sélectionne et s'efface d'un bloc, et ni un clic, ni la `selection` de la page,
ni une ligne trop étroite pour une longue suite d'émojis ne mettent jamais le curseur au milieu.

## Des touches pour la page

`keys` donne des touches à la page, pour un champ qui envoie ce qu'il tient, comme celui d'un message : un dictionnaire
de touches nommées comme celle d'un bouton (`enter`, `up`, `down`, `escape`, `tab`, `"C-enter"`) vers des fonctions du
texte de la zone. Une fonction a pris sa touche sauf si elle donne `false`, et la zone n'en fait alors rien de plus ;
une touche qu'aucune fonction n'a prise fait ce que fait la zone. Maj+Entrée fait toujours une nouvelle ligne, et
chaque touche avec Maj est celle de la zone. Une page qui prend Tab le rend (`false`) dès qu'elle n'en a plus besoin,
pour que le clavier ne reste jamais coincé.

```cesia
draft = web.Signal("")
last = web.Signal("")
defn send(t)
  web.Set(last, t)
  web.Set(draft, "")
end
defn editLast()
  web.Set(draft, web.Get(last))
  true
end
page = one(web.TextArea(draft, label = "Message", keys = {enter: send, up: t -> t == "" and editLast()}))
page = headless.Type("See you", headless.ClickOn("Message", page))
page = headless.Type("Friday", headless.Press("enter", page, shift = true))
page = headless.Press("enter", page)
web.Get(last) --> "See you\nFriday"
web.Get(draft) --> ""
page = headless.Type("!", headless.Press("up", page))
web.Get(draft) --> "See you\nFriday!"
```

Entrée a envoyé le message, quoi que `send` ait donné ; Haut, dans la zone vide, l'y a remis pour le modifier, et avec
un texte dans la zone il donne `false` et le curseur monte d'une ligne. Quand la page change le texte, le curseur reste
avant ce qui a changé, suit son texte après, et va après ce qui a été mis là où il était : à la fin d'un texte vidé une
fois envoyé, après un mot remplacé par une mention, après un message remis pour être modifié.

## La sélection et le focus, pour la page

`selection` est un signal de `[from, to]`, le nombre de lettres avant chaque bout de la sélection : `to` au curseur,
`from` à l'autre bout (`from == to` : le curseur seul). La zone le tient à jour quand son curseur bouge, et la page le
change pour placer le curseur ou sélectionner, comme le fait un bouton qui met une paire de signes autour de la
sélection ou un émoji au curseur. Changée avec le texte, la sélection donnée gagne sur l'endroit où le curseur irait
avec le texte, et ce changement est un pas que Ctrl+Z annule. Un changement du texte que la page fait sans elle (la
zone vidée une fois envoyée) s'annule comme avant.

```cesia
draft = web.Signal("")
chosen = web.Signal([0, 0])
page = one(web.TextArea(draft, label = "Message", selection = chosen))
page = headless.Type("Call Ana", headless.ClickOn("Message", page))
page = headless.Press("left", page, shift = true, ctrl = true)
web.Get(chosen) --> [8, 5]
web.Set(draft, "Call *Ana*")
web.Set(chosen, [6, 9])
page = headless.Type("Bo", page)
web.Get(draft) --> "Call *Bo*"
page = headless.Press("z", headless.Press("z", page, ctrl = true), ctrl = true)
web.Get(draft) --> "Call Ana"
```

Ctrl+Maj+Gauche a sélectionné "Ana", de sa fin à son début ; la page a mis une étoile à chaque bout et gardé "Ana"
sélectionné, où "Bo" est allé. Ctrl+Z a retiré "Bo", puis les étoiles.

`focus` est un signal de n'importe quoi : chaque changement de lui donne le focus à la zone, son curseur à la fin de son
texte, ou à la sélection que la page a changée avec lui, comme le fait un bouton Répondre ou Modifier. La valeur qu'il a
quand la zone s'affiche pour la première fois n'en donne pas.

```cesia
note = web.Signal("See you")
wake = web.Signal(0)
page = one(web.Stack([web.TextArea(note, label = "Note", focus = wake), web.Button("Edit", () -> web.Set(wake, web.Get(wake) + 1))]))
page = headless.Type(" soon", headless.ClickOn("Edit", page))
web.Get(note) --> "See you soon"
```

Une barre de boutons au-dessus de la zone, comme Gras et Italique au-dessus d'un message, doit laisser le focus dans
la zone, là où sont le curseur et la sélection : `keepFocus = true` sur un `web.Button` ou un `web.IconButton` fait que
son appui lance sa fonction et rien d'autre. La zone garde le focus, son curseur et sa sélection, et dans un navigateur
le clavier d'un téléphone reste ouvert. Tab atteint toujours un tel bouton, et Entrée ou Espace l'appuie alors.

```cesia
bolds = web.Signal(0)
note = web.Signal("See you")
page = one(web.Stack([web.TextArea(note, label = "Note"), web.IconButton("save", "Bold", () -> web.Set(bolds, web.Get(bolds) + 1), keepFocus = true)]))
page = headless.Type(" soon", headless.ClickOn("Bold", headless.Type("!", headless.ClickOn("Note", page))))
web.Get(note) --> "See you! soon"
web.Get(bolds) --> 1
```

Ctrl+I, comme Ctrl+Z, va à `keys` (`"C-i"`) avant l'action propre du navigateur.

## Des propositions

`suggest(text, caret)` propose des mots pendant que l'on tape : elle donne `missing`, ou `{From, To, Options}`, un menu de
[`web.Command`](menu.md) sous la ligne. Bas et Haut le parcourent, Entrée ou Tab met l'`insert` du choix à la place des lettres de
`From` à `To`, Échap le ferme. Quand les mots sont encore en route depuis un serveur, donnez une fonction des
propositions : elle s'exécute de nouveau quand un signal qu'elle a lu change, et le menu s'ouvre de lui-même.

```cesia
people = web.Signal([])
to = web.Signal("")
named = (t, caret) -> () -> {From: 0, To: caret, Options: [web.Command(x, insert = x) for x in web.Get(people) if text.StartsWith(t, x)]}
page = headless.Settle(headless.Type("Bo", headless.ClickOn("To", one(web.TextArea(to, label = "To", rows = 1, suggest = named)))))
text.Contains("option", headless.Tree(page)) --> false
web.Set(people, ["Ana", "Bob", "Boris"])
page = headless.Settle(page)
text.Contains("option \"Boris\"", headless.Tree(page)) --> true
page = headless.Press("enter", headless.Press("down", page))
web.Get(to) --> "Boris"
```

« Bo » a été tapé avant qu'aucun nom soit là ; les noms sont arrivés, le menu s'est ouvert, Bas est allé à Boris et
Entrée l'a écrit.

## Dessinée en segments

`runs` est une fonction du texte de la zone qui donne ses segments, comme les prend un [texte en segments](text.md) :
chacun un texte ou `{Text, Font, Strike, Color}`, `Color` 0xRRGGBB ou un rôle du thème. La zone dessine chaque segment
dans son style et sa couleur, et coupe ses lignes, place son curseur et sa sélection, monte et descend et suit la souris
avec le style de chacun ; son texte reste celui qu'on a tapé. Ainsi le champ d'un message montre `*gras*` en gras
pendant qu'on tape, ses étoiles pâles :

```cesia
defn stars(s)
  parts = text.Split("*", s)
  k = value.Len(parts)
  out = []
  for i in 1..k
    if math.Mod(i, 2) == 1
      out = list.Append(parts[i], out)
    else if i < k
      out = list.Concat(out, [{Text: "*", Color: "Muted"}, {Text: parts[i], Font: "strong"}, {Text: "*", Color: "Muted"}])
    else
      out = list.Append("*$(parts[i])", out)
    end
  end
  out
end
draft = web.Signal("")
page = one(web.TextArea(draft, label = "Message", runs = stars))
page = headless.Type("Call *Ana* now", headless.ClickOn("Message", page))
web.Get(draft) --> "Call *Ana* now"
text.Contains("\"Ana\" 14 strong", headless.Draw(page)) --> true
```

Le texte entre deux étoiles est en gras, les étoiles dans le Muted du thème, une étoile sans sa paire telle quelle ; la
zone tient "Call *Ana* now", étoiles comprises, et c'est ce qui est envoyé, copié, annulé et lu par un lecteur d'écran.
La fonction est appelée une fois pour chaque texte, jamais pour une image où le texte reste le même : un long brouillon
coûte ce que coûtent ses mots. Des segments dont les textes mis bout à bout ne redonnent pas le texte de la zone sont
une erreur de la page, et la zone dessine son texte simple.

## Un titre : sans cadre

`bare = true` dessine le texte seul : ni bord, ni fond, ni anneau autour, ni marge, le texte depuis le coin de la boîte
sur toute sa largeur. Le curseur, toujours entier même au bout d'une ligne pleine, montre le focus. C'est le titre d'une
page, écrit là où il se lit. Avec `runs`, les lettres de la zone sont celles du premier segment que donne `runs(" ")`,
son `Size` et son `Font` : le texte d'attente est dessiné avec elles, et une ligne vide est aussi haute qu'une ligne
pleine, `lineHeight` fois cette taille. Sur un téléphone aussi : un segment qui a un `Size` le garde, là où un autre
champ passe à 16 pixels.

```cesia
name = web.Signal("")
title = web.TextArea(name, label = "Title", placeholder = "Untitled", rows = 1, grows = 9, bare = true, lineHeight = 1.2,
  runs = s -> [{Text: s, Size: 40, Font: "strong"}])
page = one(title)
text.Contains("\"Untitled\" 40 strong", headless.Draw(page)) --> true
page = headless.Type("Visit at Atelier Brun", headless.ClickOn("Title", page))
web.Get(name) --> "Visit at Atelier Brun"
```

![Le titre Visit at Atelier Brun en lettres grasses de 40, sans cadre, son curseur à la fin, au-dessus d'une ligne de texte.](../../book/images/elements-textarea-bare-dark.png)

### Entrée va au texte

Sous un titre, `web.Editor` tient le texte de la page, un document fait de blocs. Son `focus` est un signal, comme
celui de la zone : chacun de ses changements donne le focus à l'éditeur, le curseur au début de son premier texte, amené
à la vue. Posé par le `enter` du titre, il fait qu'Entrée passe du titre au texte. L'éditeur ne prend pas le focus quand
il apparaît.

```cesia
name = web.Signal("")
into = web.Signal(0)
text1 = web.Signal(doc.New())
title = web.TextArea(name, label = "Title", rows = 1, bare = true, keys = {enter: t -> web.Set(into, web.Get(into) + 1)})
page = one(web.Stack([title, web.Editor(text1, "Page", "me", focus = into)]))
page = headless.Type("Visit", headless.ClickOn("Title", page))
page = headless.Type("At nine", headless.Press("enter", page))
[web.Get(name), doc.TextOf(web.Get(text1).Blocks[1])] --> ["Visit", "At nine"]
```

## Refaite

La partie d'une page qui tient un champ peut être refaite : une colonne se replie, la largeur de la fenêtre change. Le
nouveau widget sur le même signal prend la place de l'ancien : `web.TextArea` et `web.Editor` gardent le curseur, la
sélection et ce que Ctrl+Z annule, `web.Input` son curseur, et celui qui avait le focus le garde. Un champ sur un autre
signal est un autre champ, et repart de zéro.

## Dans un navigateur

Un vrai `<textarea>` du DOM caché, sous le canvas, tient le texte et la sélection : le navigateur y tape, un IME y
compose du chinois ou du japonais avec sa propre fenêtre de candidats, le correcteur orthographique, le remplissage
automatique et la dictée du navigateur fonctionnent, et un lecteur d'écran le lit comme n'importe quel champ. La page
dessine ce que tient l'élément, et l'élément suit ce que la page change ; quand il prend le focus, d'un clic ou de
`focus`, il prend avec lui la sélection de la page. Une zone dessinée en segments ne montre pas la sélection propre de
l'élément, dans un seul style : la page dessine la sienne, sous les lettres dans les leurs.

## Ce qu'entend un lecteur d'écran

Un nœud `textbox` avec `aria-multiline`, nommé par `label`, sa valeur le texte, sa sélection celle de l'élément.

## Sources

Elle s'édite par-dessus son propre dessin comme l'éditeur de VS Code,
[Monaco](https://github.com/microsoft/monaco-editor) (MIT) : un `<textarea>` caché prend la frappe et la composition
d'un IME ; ses modifications s'annulent par groupes comme l'historique de [CodeMirror 6](https://codemirror.net) (MIT)
les groupe, une frappe d'affilée en un seul.
