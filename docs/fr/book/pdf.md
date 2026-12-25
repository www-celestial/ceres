# Pdf

Les pages d'un PDF dans une page : un plan, un contrat, une facture. On le lit, on s'en approche et on le télécharge sans
quitter la page.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

`web.Pdf(src)` prend une adresse, ou un fichier que la page a reçu (`"file:12"`, voir [Fichiers](files.md)). `height` est
toute sa hauteur, barre comprise ; `name` et `size` s'affichent dans la barre, `download` et `items` sont ceux d'une
[carte](files.md). `page`, un nombre ou un signal, est la page lue : un signal suit la lecture, et le changer y mène.
`zoom` vaut 1 pour la taille sur papier ; sans lui, les pages prennent la largeur qu'il y a.

```cesia
at = web.Signal(1)
page = one(web.Stack([web.Button("The kitchen", () -> web.Set(at, 2)), web.Pdf("/files/plan.pdf", page = at, name = "Plan.pdf", size = 210000)]))
page = headless.Settle(headless.ClickOn("The kitchen", page))
web.Get(at) --> 2
```

![Le plan d'une cuisine dans un cadre, sa barre au-dessus : le nom du fichier, la page 1 sur 2, 82 %, un téléchargement, toute la fenêtre et un menu.](../../book/images/elements-pdf-dark.png)

Un PDF qui demande un mot de passe le demande, et un PDF illisible est une carte qui le dit et le télécharge.

## Touches

| Touche | Ce qu'elle fait |
|---|---|
| Page haut, Page bas | la page d'avant, la page d'après |
| Début, Fin | la première, la dernière |
| les flèches | déplacent la page |
| +, -, ou Ctrl + et Ctrl - | plus près, plus loin |
| 0 | la largeur qu'il y a |
| Échap | quitte la vue sur toute la fenêtre |

La souris ou un doigt qui glisse déplace la page. On ne peut pas sélectionner son texte, et ses liens et ses formulaires
ne répondent pas : téléchargez le fichier pour cela.

## Ce qu'entend un lecteur d'écran

Les boutons de la barre, puis chaque page proche de celle qu'on lit, une région "Page 1", avec ses mots.

## Ce que cela coûte, et ce que cela demande à l'application

Les pages sont lues par [PDF.js](https://mozilla.github.io/pdf.js/) (Apache 2.0), dont les fichiers sont à côté de
`ceres.js`. Il pèse 1,7 Mo, chargés quand le premier PDF se montre et jamais avant : une page sans PDF n'en charge rien.
Les polices et les tables dont peu de fichiers ont besoin ne viennent que pour ceux-là. PDF.js travaille dans un
worker, un thread à lui ; quand la `Content-Security-Policy` de l'application refuse les workers, il travaille dans la
page. Les programmes qu'un PDF peut contenir ne s'exécutent jamais.
