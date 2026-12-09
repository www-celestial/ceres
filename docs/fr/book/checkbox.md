# Case à cocher et interrupteur

Une case à cocher dit oui ou non à une chose, un choix sur lequel un bouton ou un formulaire agira plus tard ; un
interrupteur change un réglage qui prend effet tout de suite, comme le mode sombre. Les deux sont liés à un signal, que
change un clic, Espace ou (pour un interrupteur) Entrée.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

(* A page of one widget, opened in a window of 600 by 300 pixels. *)
one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

## Case à cocher

`web.Checkbox(v, label)` est liée à `v`, un signal de `true`, `false` ou `"mixed"` : mixte quand une partie de ce
qu'elle représente est cochée et l'autre non, comme la case au-dessus des lignes d'une liste. Un clic la coche ou la
décoche ; une case mixte devient cochée. `note` met une ligne sous son libellé, atténuée, qu'un lecteur d'écran lit
comme sa description ; `disabled`, vrai ou un signal qui le dit, la grise, et elle ne prend plus ni la souris ni le
focus.

```cesia
remember = web.Signal(false)
page = one(web.Checkbox(remember, "Remember me", note = "On this computer only"))
page = headless.ClickOn("Remember me", page)
web.Get(remember) --> true
page = headless.Press("space", page)
web.Get(remember) --> false
```

Toute la ligne prend la souris et le doigt, la case et son libellé, sur 24 pixels de haut au moins (WCAG 2.2, 2.5.8),
bien que la case soit dessinée sur 16 pixels de large.

![Trois cases à cocher sur une page sombre : Remember me cochée, avec la note On this computer only en dessous ; All rows dans l'état mixte, un tiret dans sa case ; Locked grisée.](../../book/images/elements-checkbox-dark.png)

## Interrupteur

`web.Switch(v, label)` est lié à un signal de `true` ou `false` ; un clic, Espace ou Entrée le bascule. Le reste est
comme pour une case à cocher.

```cesia
dark = web.Signal(true)
page = headless.Press("enter", headless.ClickOn("Dark mode", one(web.Switch(dark, "Dark mode"))))
web.Get(dark) --> true
```

Le clic l'a éteint, et Entrée l'a rallumé.

![Deux interrupteurs sur une page claire : Dark mode activé, sa poignée à droite sur la couleur d'accent ; Send a weekly summary désactivé, avec sa note Mondays, 8:00.](../../book/images/elements-switch-light.png)

## Touches

| Touche | Case à cocher | Interrupteur |
|---|---|---|
| Tab, Maj+Tab | prend le focus, le quitte | prend le focus, le quitte |
| Espace | coche ou décoche | bascule |
| Entrée | (l'action propre au formulaire) | bascule |

## Ce qu'entend un lecteur d'écran

Une case à cocher est un nœud de rôle `checkbox`, son `aria-checked` à `true`, `false` ou `mixed` ; un interrupteur est
de rôle `switch`, son `aria-checked` à `true` ou `false`. Son nom est son libellé, sa description sa note, et
`aria-disabled` dit qu'il est grisé. Dans un navigateur, chacun est un élément du DOM caché sur lequel le lecteur
d'écran peut cliquer.

```cesia
headless.Tree(one(web.Checkbox(web.Signal("mixed"), "All rows"))) -->
```

## Face à HTML et à Flutter

`<input type=checkbox>` est le même élément, et `indeterminate` son état mixte, que seul un script peut mettre ; un
interrupteur est `<input type=checkbox switch>` dans Safari seulement, ailleurs une case à cocher stylée avec
`role=switch`. Les `Checkbox` et `Switch` Material de Flutter sont les mêmes widgets, avec `tristate` pour l'état mixte.

Ses touches et ses rôles sont ceux des modèles [Checkbox](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/) et
[Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) des ARIA Authoring Practices, et il se comporte comme le
Checkbox et le Switch de [Radix UI](https://www.radix-ui.com/primitives) (MIT) : Entrée ne coche jamais une case, comme
le demande ARIA, et un interrupteur, qui est un bouton, bascule avec Espace ou Entrée.
