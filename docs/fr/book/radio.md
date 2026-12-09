# Groupe de boutons radio

Un choix parmi quelques-uns, chacun visible avec sa marque ronde : la taille d'une chemise, la façon dont une facture
est envoyée. Parmi plus de cinq ou six, un [Select](widgets.md#select) prend moins de place.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

`web.RadioGroup(v, options, key, label)` est lié à `v`, un signal qui tient la clé de l'option choisie, ou `missing` :
`options` est une liste ou un signal d'une liste, `key(o)` donne la clé d'une option et `label(o)` son texte, comme pour
`web.Select`. `name` nomme le groupe pour un lecteur d'écran ; `row = true` met les options côte à côte, à la ligne
suivante quand elles ne tiennent pas ; `note(o)` met une ligne atténuée sous le texte d'une option.

```cesia
size = web.Signal("M")
page = one(web.RadioGroup(size, ["S", "M", "L"], o -> o, o -> "Size $o", name = "Size"))
page = headless.ClickOn("Size S", page)
web.Get(size) --> "S"
page = headless.Press("down", page)
web.Get(size) --> "M"
page = headless.Press("up", headless.Press("up", page))
web.Get(size) --> "L"
```

Les flèches font le tour : Haut depuis la première option choisit la dernière.

![Le groupe Size : S, M et L, L choisi, sa marque ronde remplie de la couleur d'accent, l'anneau de focus autour.](../../book/images/elements-radio-dark.png)

## Touches

Le groupe prend le focus une seule fois, à son option choisie (à la première quand il n'y en a aucune) : Tab passe les
autres, comme le dit le [radio group des ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/radio/).

| Touche | Ce qu'elle fait |
|---|---|
| Tab, Maj+Tab | entre dans le groupe, à son choix ; en sort |
| Bas, Droite | choisit l'option suivante, la première après la dernière |
| Haut, Gauche | choisit l'option d'avant, la dernière avant la première |
| Espace | choisit l'option qui a le focus |

## Ce qu'entend un lecteur d'écran

Un nœud `radiogroup` nommé par `name`, et dedans un nœud `radio` pour chaque option, `aria-checked` sur celle qui est
choisie : le lecteur d'écran dit « Size M, bouton radio, coché, 2 sur 3 ».

```cesia
headless.Tree(one(web.RadioGroup(web.Signal("M"), ["S", "M", "L"], o -> o, o -> "Size $o", name = "Size"))) -->
```

## Face à HTML et à Flutter

`<input type=radio name=size>` dans un `<fieldset>` fait la même chose, et le navigateur déplace le choix avec les
flèches. Les `Radio` et `RadioListTile` Material de Flutter, dans un `RadioGroup` qui tient la valeur comme le fait `v`
ici, sont les mêmes.

Ses touches et ses rôles sont ceux du modèle [Radio Group](https://www.w3.org/WAI/ARIA/apg/patterns/radio/) des ARIA
Authoring Practices, et il se comporte comme le RadioGroup de [Radix UI](https://www.radix-ui.com/primitives) (MIT) :
les flèches déplacent le choix et font le tour aux extrémités, et Tab entre dans le groupe à son choix.
