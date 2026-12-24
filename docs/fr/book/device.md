# Ce qu'une page lit et garde sur l'appareil

Une page de Ceres vit en mémoire : quand on la recharge, tout ce qu'elle tenait a disparu, sauf ce qui a été mis
quelque part où cela reste. Ce chapitre dit exactement ce qu'une page peut lire sur l'appareil où elle tourne, et ce
qu'elle peut y garder. Cela tient en deux choses, qui ne se mélangent jamais : **Disk lit, Store garde.** Un *appareil*
(*device*) est la machine sur laquelle la page tourne : un téléphone, un portable, un onglet de navigateur.

## Disk lit

`page.Disk(name)` donne le texte d'un fichier propre à Ceres, de ceux qui sont dans son dossier `web/`, comme
`"emoji-en.js"`, les noms et mots-clés des emoji que montrent `web.Emojis` et `web.EmojiButton`. Il donne `missing`
quand le fichier n'existe pas. Il lit, et rien d'autre : il n'écrit rien, et une page ne peut pas lui demander un
fichier à elle.

Qui met `page.Disk` en place :

- `headless.Open` le fait, pour qu'un test trouve les emoji, et le back-end SDL3 aussi, dans sa fenêtre et dans l'image
  qu'il dessine sans écran (`src/sdl/sdl.ce`) ;
- une application qui monte sa page elle-même avec `web.Start` met `page.Disk` elle-même, de la même façon ;
- dans un navigateur, il vaut `missing` : le *glue* (le code de liaison) `ceres.js` va chercher ces fichiers par le
  réseau, la première fois qu'une page les demande, donc une page qui ne les demande jamais ne télécharge rien.

Un test ou un programme qui lit ces fichiers doit en avoir le droit : `read=web` dans la table `[test]` de son
`cesia.toml` (ou `read=deps/www-celestial/ceres/web` quand il prend Ceres comme dépendance).

## Store garde

`page.Store` est l'endroit où une page garde des textes sur cet appareil, sous la forme `{Get, Put, Names}` :

- `Get(name)` est le texte gardé sous `name`, ou `missing` ;
- `Put(name, words)` garde `words` sous `name` ; un texte vide oublie le nom ;
- `Names(start)` liste les noms qui commencent par `start`, dans l'ordre.

Une page l'appelle rarement elle-même. Elle passe par `web.Keep(page, name, words)`, `web.Kept(page, name)` et
`web.KeptNames(page, start)`, et par ce qui garde tout seul : `web.SetLook` garde le thème et la densité qu'une
personne a choisis (sous `look theme` et `look density`), et un `web.Dock` garde sa disposition (sous `dock` et sa
clé). Choisissez vos propres noms pour qu'ils ne commencent pas comme ceux-là ; un brouillon, par exemple, peut être
gardé sous `draft 12`.

Où il se trouve :

| Back-end | `page.Store` |
|---|---|
| un navigateur | le `localStorage` du navigateur, chaque nom sous le préfixe `ceres ` |
| un test | `headless.Store()`, un store en mémoire, que l'on donne à `headless.Open(app, store = ...)` |
| une fenêtre SDL3 | aucun : `web.Keep` ne garde rien, `web.Kept` trouve `missing`, `web.KeptNames` donne `[]` |

Une page ne garde là que ce qui appartient à cet appareil : l'endroit où était le curseur d'un brouillon, le thème, la
taille d'un panneau. Ce qui appartient à une personne ou à l'entreprise va au serveur de l'application, jamais ici.

## Un exemple

Le même store donné à deux pages, c'est l'appareil qui reste quand on recharge une page. La première page choisit le
thème clair et garde un texte ; la seconde, ouverte plus tard sur le même store, trouve les deux.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/list
use std/value

routes = [web.Route("/", p -> web.Stack([web.Button("Light", () -> web.SetLook(p, theme = "light")),
  web.Button("Keep", () -> web.Keep(p, "note", "buy bread"))], pad = 12))]
app = web.App(routes, theme = web.PageDark, look = "page")

defn isSecondPageFindingWhatTheFirstKept()
  kept = headless.Store()
  first = headless.Open(app, store = kept)
  first = headless.ClickOn("Light", first)
  first = headless.ClickOn("Keep", first)
  second = headless.Open(app, store = kept)
  list.All([first.Theme.Name == "light", second.Theme.Name == "light", web.Kept(second, "note") == "buy bread",
    value.Equal(web.KeptNames(second, "no"), ["note"])])
end
```

Une troisième page ouverte sur un autre `headless.Store()` ne trouve rien, et garde le thème sombre par lequel l'application commence :

```cesia
defn isAnotherStoreFindingNothing()
  kept = headless.Store()
  first = headless.ClickOn("Keep", headless.Open(app, store = kept))
  other = headless.Open(app, store = headless.Store())
  list.All([web.Kept(first, "note") == "buy bread", value.IsMissing(web.Kept(other, "note")), other.Theme.Name == "dark"])
end
```

`tests/device-chapter.test.ce` fait tourner les deux tels qu'ils sont écrits ici.
