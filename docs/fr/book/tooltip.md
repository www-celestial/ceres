# Infobulle

Un court texte sur un widget, comme le nom et la touche d'un bouton qui ne montre que son icône. Une infobulle ne dit
rien dont une personne a besoin pour agir : ce qui doit être lu reste visible.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
```

`web.Tooltip(item, tip)` montre `tip`, un texte, un signal ou une fonction qui en donne un, sous `item` une fois que la
souris s'y est posée 0,7 s (tout de suite dans les 0,3 s qui suivent une autre infobulle), ou tout de suite quand le
clavier y amène le focus. Elle reste pendant que la souris passe dessus ; un appui la cache, et Échap aussi, sans
déplacer le focus (WCAG 2.2, 1.4.13 : rejetable, survolable, persistant). Elle ne dépasse jamais le bord de la fenêtre :
sous le widget, ou au-dessus quand il n'y a pas de place en dessous.

```cesia
save = web.Tooltip(web.Button("Save", () -> missing), "Save the file (Ctrl+S)")
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([save], pad = 10))]), width = 400, height = 200)
page = headless.Pass(0.8, headless.Move(30, 24, page))
headless.Tree(page) -->
```

![Le bouton Save, et dessous son infobulle Save the file (Ctrl+S) sur la couleur d'un menu.](../../book/images/elements-tooltip-dark.png)

## Ce qu'entend un lecteur d'écran

L'infobulle est la description de son widget (`aria-describedby`) : le lecteur d'écran dit « Save, bouton, Save the file
(Ctrl+S) ». Tant qu'elle s'affiche, c'est aussi un nœud `tooltip`.

## Face à HTML et à Flutter

`title=""` montre l'infobulle propre au navigateur après une pause, jamais depuis le clavier, jamais sur un téléphone,
et un lecteur d'écran la lit ou non. Le `Tooltip` de Flutter est celle-ci, un appui long la montrant sur un téléphone.

Ses touches et ses rôles sont ceux du modèle [Tooltip](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/) des ARIA
Authoring Practices, et ses délais ceux du Tooltip de [Radix UI](https://www.radix-ui.com/primitives) (MIT) : 700 ms de
repos, aucun dans les 300 ms qui suivent une autre infobulle ; elle s'affiche tout de suite avec le focus, et un appui
la cache.
