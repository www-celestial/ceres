# Barre de progression et indicateur d'activité

L'avancement d'une tâche : une barre qui se remplit quand la tâche peut le dire, une bande qui se déplace quand elle ne
le peut pas, un anneau qui tourne pendant qu'une partie de la page se charge.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 300)
```

`web.Progress(v, max = 1)` montre `v` de 0 à `max` : un nombre, un signal ou une fonction qui en donne un ; `missing`
tant que la tâche ne peut pas dire où elle en est. `label` la nomme pour un lecteur d'écran, `say(x)` donne ce qu'il
lit, "45 %" par défaut. `web.Spinner(label = "Loading", size = 16)` est un anneau qui tourne.

```cesia
done = web.Signal(0.25)
page = one(web.Stack([web.Progress(done, label = "Upload"), web.Progress(missing, label = "Sync"), web.Spinner()]))
web.Set(done, 0.5)
headless.Tree(web.Update(page)) -->
```

Une bande qui se déplace et un anneau qui tourne demandent leur pas suivant à une minuterie de la page, 30 fois par
seconde, et seulement tant qu'ils sont dans la page : une page au repos ne se réveille pour rien. Avec le réglage du
système qui réduit les animations, ils restent immobiles.

![Une barre Upload à 45 %, une barre Sync dont la bande se déplace, et un indicateur d'activité Loading.](../../book/images/elements-progress-dark.png)

## Ce qu'entend un lecteur d'écran

Un nœud `progressbar` avec `aria-valuenow`, `aria-valuemin`, `aria-valuemax` et `aria-valuetext` ; sans valeur, aucun
d'eux, ce qu'un lecteur d'écran annonce comme une attente. Un indicateur d'activité est un `progressbar` nommé par son
libellé.

## Face à HTML et à Flutter

`<progress value max>` est la barre, et `<progress>` sans valeur celle qui bouge ; un indicateur d'activité est une
image avec `role=progressbar`. Les `LinearProgressIndicator` et `CircularProgressIndicator` de Flutter sont les mêmes.

Son rôle est le `progressbar` de WAI-ARIA, et elle se comporte comme le Progress de
[Radix UI](https://www.radix-ui.com/primitives) (MIT) : pas d'`aria-valuenow` tant que la tâche ne peut pas dire où elle
en est.
