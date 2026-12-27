# Fichiers : cartes, dépôts et envois

Un fichier dans une page est une carte qui l'ouvre ou le télécharge ; on en dépose, colle ou choisit d'autres n'importe
où dans la page, et chacun montre où en est son envoi. [`web.Upload`](upload.md) est la zone toute prête d'un
formulaire ; voici les pièces d'une page à soi.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

## Une carte

`web.FileCard(name)` montre un fichier sur une ligne : l'icône de son genre, son nom, sa taille `size` en octets.
`download` est son adresse, ou une fonction qui l'enregistre ; `open` s'exécute quand on appuie sur la carte, qui
télécharge sans lui ; `items` sont les lignes de son menu « … ». `reason` dit ce qu'on ne peut pas en faire, `note`
remplace la taille, et `kind = "lock"` est un fichier qu'on ne peut pas avoir. `web.FileKind(name)` donne le genre,
`web.FileSize(bytes)` les mots de la taille, `web.FileTile(kind)` le carré seul d'un genre, et `web.Download(url, name)` enregistre un fichier depuis n'importe quel
bouton.

```cesia
opened = web.Signal(false)
page = one(web.FileCard("Quote.xlsx", size = 46000, open = () -> web.Set(opened, true), download = "/files/12"))
page = headless.Settle(headless.ClickOn("Quote.xlsx, Spreadsheet · 46 kB", page))
web.Get(opened) --> true
web.FileSize(1234567) --> "1.2 MB"
web.FileKind("Plan.pdf") --> "pdf"
```

![Quatre fichiers sur leurs cartes : un tableur avec son téléchargement et son menu, un PDF, une vidéo qui dit qu'elle ne se lit pas ici, et un fichier indisponible, sous un cadenas.](../../book/images/elements-files-dark.png)

## Les fichiers qui arrivent

`web.Files(item, onFiles)` fait de n'importe quelle partie d'une page un endroit où déposer des fichiers, ou en coller
quand le focus y est : `onFiles(files)` reçoit `{N, Name, Size, Type}` pour chacun. `accept` dit lesquels il prend
(`"image/*,.pdf"`), les autres vont à `refused(files)` ; `words` et `icon` s'affichent dessus pendant que des fichiers
le survolent. `web.Squared(file, side, then)` coupe une image au carré de son milieu avant qu'elle parte, pour un portrait ou une icône. `web.ChooseFiles(onFiles)` ouvre la boîte de dialogue du système depuis un bouton.

```cesia
got = web.Signal([])
page = one(web.Files(web.Text("Drop pictures here"), files -> web.Set(got, files), accept = "image/*"))
page = headless.Settle(headless.Tell(["dropped", 0, 100, 50, [[1, "wall.jpg", 1000, "image/jpeg"]]], page))
web.Get(got)[1].Name --> "wall.jpg"
```

Un test donne ce que dirait le navigateur, ici un fichier déposé en 100, 50. Une image se montre avant d'être envoyée :
`web.Image("file:1", "The wall")`, 1 étant son `N`.

## Les envoyer

`web.Sends(url)` dit où vont les fichiers, un endpoint d'envoi de l'application, ou une fonction d'un fichier qui le
donne ; `done(file)` s'exécute quand l'application en a un, sa réponse dans `file.Body` ; `biggest` et `accept`
refusent un fichier avant qu'il parte. `web.Send(to, file)` en envoie un, et `web.SendCard(one)` ou
`web.SendPicture(one)` le montre en chemin.
`together = 1` les envoie l'un après l'autre, dans leur ordre ; les autres attendent et le disent. `unitOnce = true` dit "100 MB at most. It has 340." d'un fichier trop gros.

```cesia
to = web.Sends("/api/files", biggest = 5000000)
one1 = web.Send(to, {N: 1, Name: "film.mov", Size: 9000000, Type: "video/quicktime"})
web.SendState(one1).Kind --> "refused"
web.SendState(one1).Why --> "big"
```

L'état est un signal : `"waiting"`, `"sending"`, `"cut"` quand le réseau est perdu, `"resumed"`, `"sent"`,
`"failed"`, `"refused"` ou `"stopped"`. Un fichier coupé en chemin repart seul des octets que l'application a déjà,
comme le dit [Envoi de fichiers](upload.md) ; `web.SendStop(one)` l'arrête, `web.SendAgain(one)` réessaie tout de
suite.

Un SVG est un fichier à télécharger, comme une page web, jamais une image de la page : quelques lignes suffisent à figer la page
qui le dessine ([Image](image.md) dit pourquoi). Une application dont tous les fichiers viennent d'elle-même peut les faire
montrer, avec `svg = "image"`.

```cesia
web.FileKind("Plan.svg") --> "code"
web.FileKind("Plan.svg", svg = "image") --> "image"
drawings = web.Sends("/api/drawings", svg = "image")
```

## Touches

| Touche | Ce qu'elle fait |
|---|---|
| Tab | à la carte, à son téléchargement, à son menu |
| Entrée, Espace | ouvre le fichier, ou fait ce que dit le bouton |
| Ctrl+V | donne les fichiers copiés à l'endroit qui a le focus, dans un de ses champs de texte aussi |

## Ce qu'entend un lecteur d'écran

Une carte est un `button` nommé par le fichier et décrit par la ligne du dessous, sa sorte et sa taille ; son téléchargement "Download Quote.xlsx". Un fichier en chemin dit son
nom et où il en est, et annonce quand il est envoyé, coupé ou refusé.
