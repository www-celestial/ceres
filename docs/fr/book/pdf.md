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
`zoom` vaut 1 pour la taille sur papier ; sans lui, les pages prennent la largeur qu'il y a, une page bien plus large que
les autres dépassant du bord. Sans `name`, la barre dit le nom que porte l'adresse, et "PDF" pour un fichier de la page.

```cesia
at = web.Signal(1)
page = one(web.Stack([web.Button("The kitchen", () -> web.Set(at, 2)), web.Pdf("/files/plan.pdf", page = at, name = "Plan.pdf", size = 210000)]))
page = headless.Settle(headless.ClickOn("The kitchen", page))
web.Get(at) --> 2
```

![Le plan d'une cuisine dans un cadre, sa barre au-dessus : le nom du fichier, la page 1 sur 2, 82 %, un téléchargement, toute la fenêtre et un menu.](../../book/images/elements-pdf-dark.png)

Son texte se choisit comme dans un texte : en glissant, par deux appuis pour un mot, trois pour une ligne, par un doigt
tenu immobile sur un mot. Ctrl+C le copie, et aussi le bouton qui se montre dans la barre tant que quelque chose est
choisi. À côté du texte, glisser déplace la page. Le numéro de la page est un champ : tapez-en un autre, et Entrée y mène.

Ses liens se suivent : un lien vers une adresse du web (`http` ou `https`) s'ouvre dans un autre onglet, un lien vers une
page du document y mène. Un lien vers autre chose, un script, un fichier du disque, ne fait rien.

Un PDF qui demande un mot de passe le demande, et un PDF illisible est une carte qui le dit et le télécharge.

## Ses mots, pour une recherche

`onWords(words)` donne à l'application le texte de tout le document, pour qu'un serveur le retrouve par ce qu'il dit.
`words` est `{Pages, Whole}` : le texte de chaque page dans une liste, 2 Mo en tout au plus, et `Whole` vaut `false`
quand il y en avait plus, ou quand une page n'a pas pu être lue. Une page scannée n'a pas de texte : le sien est `""`.

```cesia
kept = web.Signal([])
page = one(web.Pdf("/files/plan.pdf", onWords = words -> web.Set(kept, words.Pages)))
web.Get(kept) --> []
```

Le texte vient une fois le document lu ; sans navigateur, comme ici, il ne vient jamais. Les pages sont lues une à une,
entre deux images de l'écran, et rien n'est lu pour une application qui ne demande rien. Pour demander plus tard, donnez
un signal : il contient `missing`, puis la fonction quand l'application veut les mots, `web.Set(ask, words -> ...)`.

## Touches

| Touche | Ce qu'elle fait |
|---|---|
| Page haut, Page bas | la page d'avant, la page d'après |
| Début, Fin | la première, la dernière |
| les flèches | déplacent la page |
| +, -, ou Ctrl + et Ctrl - | plus près, plus loin |
| 0 | la largeur qu'il y a |
| Tab | d'un lien au suivant ; Entrée le suit |
| Ctrl + A, Ctrl + C | choisit tout le texte, copie ce qui est choisi |
| Maj + Gauche, Droite, Début, Fin | étend le choix |
| Échap | abandonne le choix, puis quitte la vue sur toute la fenêtre ; dans le champ de la page, oublie ce qu'on a tapé |

Un doigt qui glisse déplace la page. Les formulaires d'un PDF ne répondent pas : téléchargez le fichier pour cela.

## Ce qu'entend un lecteur d'écran

Les boutons de la barre et le champ "Go to page", décrit par la page lue, puis chaque page proche de celle-ci, une
région "Page 1", avec ses mots et ses liens. Après la dernière, un lien "Go to page 6" mène à la suivante et met la lecture
à son début ; avant la première, un autre ramène à la précédente. On va ainsi d'un bout à l'autre d'un document de dix mille
pages, dont la page ne tient que quelques-unes à la fois. Une copie se dit : "Copied".

## Ce que cela coûte, et ce que cela demande à l'application

Les pages sont lues par [PDF.js](https://mozilla.github.io/pdf.js/) (Apache 2.0), dont les fichiers sont à côté de
`ceres.js`. Il pèse 1,7 Mo, chargés quand le premier PDF se montre et jamais avant : une page sans PDF n'en charge rien.
Les polices et les tables dont peu de fichiers ont besoin ne viennent que pour ceux-là. PDF.js travaille dans un
worker, un thread à lui ; quand la `Content-Security-Policy` de l'application refuse les workers, il travaille dans la
page. Les programmes qu'un PDF peut contenir ne s'exécutent jamais.

Seules les pages proches de ce qui se voit sont dessinées : un long document ne prend pas plus qu'un court. C'est le fichier
qui dit combien il a de pages, et quelques lignes peuvent en annoncer des millions : au-delà de 50 000, il reste sur sa
carte, "can't be shown here", à télécharger.
