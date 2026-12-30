# Embed et Bookmark

Un autre site dans une page : montré dans un cadre, pour une carte ou une vidéo, ou comme une carte qui y mène.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

## Un cadre

`web.Embed(src, title)` montre la page `src`, sur toute la largeur et haute de `height` (400 par défaut) ; `title` dit ce
que c'est, pour un lecteur d'écran. L'adresse doit commencer par `https://` : toute autre devient un signet.

```cesia
web.Embed("https://maps.example/embed?at=47.5", "Where it is", height = 320).Is --> "embed"
web.Embed("http://maps.example/", "Where it is").Is --> "bookmark"
```

Le site est enfermé dans son cadre (`sandbox`) : il exécute ses propres programmes, mais ne lit rien de la page, ne peut
pas l'envoyer ailleurs et n'apprend pas son adresse. Il n'a pas non plus de cookies et ne garde rien. Un site qui a
besoin des siens pour marcher, comme beaucoup de sites de vidéos, reçoit `trusted = true`, ou la liste des autres
adresses par lesquelles il passe, `["https://www.videos.example"]`. `trusted` donne
cela : ses propres cookies, ce qu'il garde, et l'adresse de votre site, pas celle de la page. Le cadre ne montre alors
que ces adresses, jamais celle de l'application.

```cesia
web.Embed("https://videos.example/embed/12", "The visit", trusted = true).Trusted --> ["https://videos.example/embed/12"]
```

Certains sites refusent d'être montrés dans d'autres. Un navigateur
ne le dit pas à la page : le serveur de l'application le lit (`X-Frame-Options`, `frame-ancestors`), et l'application
montre alors un signet.

## Ce que dit le serveur de l'application

Deux en-têtes du serveur de l'application vont avec un cadre. Une `Content-Security-Policy`, la liste de ce qu'une page
peut charger, nomme les sites qu'elle peut montrer, sinon le navigateur n'en montre aucun :

```text
Content-Security-Policy: default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; img-src 'self' blob: data:; frame-src https://maps.example https://videos.example
```

Et un fichier que des gens ont envoyé à l'application est servi de façon à ne jamais agir comme une page de
l'application : avec `Content-Security-Policy: sandbox`, et pour une page web ou un SVG avec `Content-Disposition:
attachment` aussi, qui le fait télécharger. Rien dans une page ne remplace cet en-tête. Un site de confiance peut contenir
un cadre à lui, ou ouvrir une fenêtre au clic, comme le font les sites de vidéos ; s'il y montrait une page web que
quelqu'un a envoyée à votre application, sans l'en-tête, cette page lirait la session et changerait la page. Avec lui, elle
n'exécute rien. Un site sans cette confiance ne peut rien de tel.

## Une carte

`web.Bookmark(url)` est un lien sur une carte : `title`, `about` (deux lignes), `image` et `site`, par défaut le nom que
dit l'adresse. Sans titre, il tient sur une ligne, l'adresse, avec `note` dessous. Chacun peut être un signal : la carte
se remplit pendant que l'application lit le site ; `items` ajoute un menu « … ».

```cesia
title = web.Signal(missing)
page = one(web.Bookmark("https://wood.example/prices", title = title, note = "Reading the page…"))
web.Set(title, "Prices of rosewood")
page = headless.Settle(page)
web.SiteOf("https://www.wood.example/prices") --> "wood.example"
```

![Deux signets : l'un avec son titre, deux lignes sur lui, son site et l'image d'un port ; l'autre sur une ligne, l'adresse wood.example/prices et Reading the page.](../../book/images/elements-bookmark-dark.png)

Une adresse qui n'est ni du web, ni un courriel, ni de l'application, comme `javascript:`, ne mène nulle part.

## Touches

| Touche | Ce qu'elle fait |
|---|---|
| Tab | au cadre ou à la carte, puis après |
| Entrée | entre dans le cadre ; suit la carte |
| Ctrl+Entrée, Ctrl et un clic, le bouton du milieu | ouvre le lien de la carte dans un nouvel onglet |

## Ce qu'entend un lecteur d'écran

Le cadre est celui du navigateur, nommé par `title` ; la carte est un seul `link`.
