# Envoi de fichiers

Des fichiers choisis ou déposés, et envoyés à l'application : la photo d'un client, la facture d'un fournisseur. Les
fichiers partent dès qu'ils sont choisis, chacun avec la barre de ce qui a été envoyé et un bouton pour l'arrêter.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/list
```

`web.Upload(url)` envoie chaque fichier à `url`, une route d'envoi d'une application Centauri (`api.Upload`, dont
images.Upload se sert pour les images) : `done(file)` s'exécute quand l'application en a reçu un, `file` étant
`{Name, Size, Type, Status, Body}`, `Body` la réponse de l'application. `accept` est ce que prend un
`<input type=file>`, `"image/*"` ou `".pdf,.txt"` ; `multiple` (vrai par défaut) prend plus d'un fichier à la fois ;
`most` est le plus grand nombre de fichiers que tient sa liste, `biggest` le plus grand nombre d'octets d'un fichier, un
fichier plus gros étant refusé dans sa ligne ; `headers` accompagnent chaque requête ; `label` et `button` sont les mots
de la zone.

```cesia
sent = web.Signal([])
up = web.Upload("/api/files", done = f -> web.Set(sent, list.Append(f.Name, web.Get(sent))))
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([up], pad = 10))]), width = 600, height = 300)
page = headless.Tell(["dropped", 0, 100, 40, [[1, "a.pdf", 2048, "application/pdf"]]], page)
page = headless.Tell(["done", 0, 1, 201, "{}"], page)
web.Get(sent) --> ["a.pdf"]
```

Un test donne ce que dirait le navigateur : un fichier déposé en 100, 40, puis la réponse de l'application au fichier
1, 201.

![La zone d'un envoi de fichiers, son bord en tirets, son icône, Drop files here or, et le bouton Choose files.](../../book/images/elements-upload-dark.png)

## L'envoi

Chaque fichier part comme avec le client de Centauri (`client.Upload`) : un `POST` de ses octets avec une
`Idempotency-Key`, son `Upload-Length` et son `Upload-Offset`. Après une coupure du réseau, une erreur du serveur ou un
429, il attend un moment (un temps au hasard jusqu'à un quart de seconde, puis deux fois plus à chaque fois, 8 secondes
au plus : le *full jitter* de Brooker, 2015), demande à l'application avec `HEAD` jusqu'où elle en est, et envoie le
reste : un fichier d'un gigaoctet coupé en son milieu n'envoie que sa seconde moitié. Le bouton de sa ligne l'arrête ;
après un échec, le même bouton le renvoie ; une fois l'envoi fini, il le retire de la liste.

## Touches

| Touche | Ce qu'elle fait |
|---|---|
| Tab | au bouton de la zone, puis aux boutons des fichiers |
| Entrée, Espace | ouvre la boîte de dialogue de fichiers du système, ou fait ce que dit le bouton d'un fichier |
| Haut, Bas | d'un bouton au suivant |

## Ce qu'entend un lecteur d'écran

La zone est un `group` nommé par ses mots, son bouton un `button` avec `aria-haspopup=dialog` ; chaque fichier un
`progressbar` nommé par son nom et sa taille, sa valeur ce qui a été envoyé ("45 %", "Sent", "Failed: HTTP 413"), et un
`button` nommé par ce qu'il fait et le nom du fichier, "Stop a.pdf".

## Face à HTML et à Flutter

`<input type=file>` choisit ; la page écrit le reste, le dépôt, les barres, la reprise, ou prend une bibliothèque (Uppy,
avec tus pour la reprise). Le web de Flutter n'a pas de widget d'envoi : un package choisit les fichiers
(`file_picker`), et l'application les envoie.

Sa zone ouvre la boîte de dialogue du système sur un clic, Entrée ou Espace comme le fait la zone de
[react-dropzone](https://github.com/react-dropzone/react-dropzone) (MIT) ; sa liste, ses barres, son arrêt et sa reprise
après un échec sont ceux du Dashboard d'[Uppy](https://uppy.io) (MIT), et il reprend un envoi comme le fait
[tus](https://tus.io), à partir des octets que tient l'application (`Upload-Offset`).
