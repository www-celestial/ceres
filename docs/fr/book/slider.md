# Curseur et plage

Une valeur choisie sur une piste, là où sa place parmi les autres compte plus que son chiffre exact : un volume, un
zoom, un prix. Un chiffre qui doit être exact va dans un champ.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

## Curseur

`web.Slider(v, min = 0, max = 100, step = 1)` est lié à `v`, un signal d'un nombre. Un appui sur la piste y amène la
poignée, un glissement la déplace ; les touches la déplacent d'un pas, d'un dixième du chemin, ou jusqu'à ses
extrémités. `label` le nomme pour un lecteur d'écran ; `say(x)` donne le texte d'une valeur, "40 %", qui s'affiche à sa
droite (sauf avec `shown = false`) et que lit un lecteur d'écran ; `width` est sa largeur, 240 pixels par défaut.

```cesia
volume = web.Signal(5)
page = one(web.Slider(volume, min = 0, max = 10, label = "Volume"))
page = headless.Press("right", headless.ClickOn("Volume", page))
page = headless.Press("end", page)
web.Get(volume) --> 10
```

## Plage

`web.Range(low, high)` tient deux valeurs, chacune liée à son signal, `low` jamais au-delà de `high` : un filtre de
prix, les heures d'une journée. Ses deux poignées partagent une même piste ; Tab va de la première à la seconde, et un
appui sur la piste y amène la poignée la plus proche.

```cesia
low = web.Signal(20)
high = web.Signal(80)
page = one(web.Range(low, high, min = 0, max = 100, step = 5, label = "Price"))
page = headless.Press("end", headless.ClickOn("Price minimum", page))
web.Get(low) --> 80
```

La première poignée s'arrête à la seconde : la plage n'est jamais à l'envers.

![Un curseur Volume à 41 %, sa valeur à sa droite, l'anneau de focus autour de sa poignée ; dessous, la plage Price de 20 € à 80 €, la piste entre ses deux poignées de la couleur d'accent.](../../book/images/elements-slider-dark.png)

## Touches

| Touche | Ce qu'elle fait |
|---|---|
| Droite, Haut | un pas de plus |
| Gauche, Bas | un pas de moins |
| Page préc., Page suiv. | un dixième du chemin de plus, de moins (un pas au moins) |
| Maj avec une flèche | comme Page préc., Page suiv. |
| Début, Fin | au minimum, au maximum |
| Tab | de la première poignée d'une plage à la seconde |

## Ce qu'entend un lecteur d'écran

Un nœud `slider` avec `aria-valuenow`, `aria-valuemin`, `aria-valuemax` et `aria-valuetext` (le texte de `say`) ; une
plage en est deux, nommés par son libellé suivi de "minimum" et de "maximum".

```cesia
headless.Tree(one(web.Range(web.Signal(20), web.Signal(80), label = "Price"))) -->
```

## Face à HTML et à Flutter

`<input type=range>` a une seule poignée ; deux poignées demandent deux inputs posés l'un sur l'autre, et les touches de
chacun restent les siennes. Les `Slider` et `RangeSlider` Material de Flutter sont ces deux widgets.

Ses touches et ses rôles sont ceux des modèles [Slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider/) et
[Slider (Multi-Thumb)](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/) des ARIA Authoring Practices, et il
se comporte comme le Slider de [Radix UI](https://www.radix-ui.com/primitives) (MIT) : Maj avec une flèche saute comme
le font Page préc. et Page suiv.
