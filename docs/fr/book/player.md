# Vidéo et son

Une vidéo ou un son dans une page, sous une même barre et les mêmes touches partout. Le navigateur lit le fichier ; Ceres
dessine la barre, aux couleurs du thème.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

one(w) = headless.Settle(headless.Open(web.App([web.Route("/", _ -> web.Stack([w], pad = 20))]), width = 900, height = 600))
```

`web.Video(src)` prend toute la largeur qu'elle a, ou `width`, aux proportions de son fichier. `poster` est l'image
montrée jusqu'à la lecture, `label` ce qu'elle montre, pour un lecteur d'écran. `web.Audio(src, title)` tient sur une
ligne : son titre, sa forme en barres, sa vitesse et, avec `items`, un menu « … ». Le navigateur trouve la forme d'un son
de 4 Mo et dix minutes au plus ; `peaks`, une liste de volumes de 0 à 1, donne celle d'un son plus long. `play = "Listen"` nomme son bouton.

```cesia
page = one(web.Stack([web.Video("/visit.webm", poster = "/visit.jpg", label = "The visit", width = 480),
  web.Audio("/call.ogg", "The call with the mason", peaks = [0.2, 1, 0.6, 0.3])], gap = 12))
web.Clock(190) --> "3:10"
```

![Une vidéo dont la barre a un bouton de lecture, le temps et le plein écran, et dessous un son sur une ligne, sa forme en barres, sa vitesse et son menu.](../../book/images/elements-player-dark.png)

`caption` est le texte sous une vidéo : un texte, ou un signal, qui s'écrit alors là, sauf avec `readOnly = true`. Vide, rien ne
se voit ; `write`, un signal, montre son champ avec le curseur à chaque changement, comme depuis une ligne d'un menu.

```cesia
words = web.Signal("The kitchen, in October")
page = one(web.Video("/visit.webm", label = "The visit", caption = words, onEnter = () -> missing))
text.Contains("The kitchen, in October", headless.Tree(page)) --> true
```

En lire un met les autres de la page en pause. Un fichier que le navigateur ne sait pas lire devient une
[carte](files.md) qui le dit et le télécharge : `name`, `size` et `download` sont ceux de cette carte.

## Touches

| Touche | Ce qu'elle fait |
|---|---|
| Espace, K | lecture, pause |
| Gauche, Droite | 5 secondes en arrière, en avant |
| J, L | 10 secondes en arrière, en avant |
| Début, Fin | au début, à la fin |
| Haut, Bas | plus fort, moins fort |
| M | coupe le son |
| <, > | moins vite, plus vite, de 0,5 à 2 |
| F | le plein écran, pour une vidéo |

## Ce qu'entend un lecteur d'écran

Un groupe nommé "Video" ou "Sound" et son `label`, un bouton qui lance ou met en pause, et un `slider` dont la valeur est
le temps.

## Ce que cela coûte

Le code qui lit (`web/media.js`, 8 ko) se charge quand le premier lecteur se montre, et le navigateur lit un fichier
quand on s'en approche. Une page sans lecteur n'en charge rien.
