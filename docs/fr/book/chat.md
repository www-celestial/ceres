# Chat

Les messages d'une conversation : la liste se tient à sa fin, garde sa place quand des messages arrivent, et charge les
plus anciens quand on atteint son haut. Ses lignes viennent en direct de l'application, par un écran à elle pour la
conversation ouverte.

## Une liste ancrée à sa fin

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

rows = web.Signal([{Id: k, Text: "Message $k"} for k in 1..40])
page = _ -> web.Stack([web.Chat(rows, m -> m.Id, m -> web.Text(m.Text), height = 200)])
p = headless.Open(web.App([web.Route("/", page)]), width = 400, height = 300)
p = web.Update(headless.Wheel(100, 150, 6, p))
web.Set(rows, [{Id: k, Text: "Message $k"} for k in 1..43])
p = web.Update(p)
text.Contains("↓ 3 new", headless.Tree(p)) --> true
```

`web.Chat(rows, key, item)` est un `web.Each` du signal `rows` dans une zone qui défile de `height` pixels, ou de celle
de son panneau. Elle s'ouvre sur la ligne dont la clé est `start` (le premier message non lu), en haut, sinon à sa fin.
À sa fin, elle y reste quand des lignes arrivent. Quand on lit plus haut, la ligne du haut reste où elle est, que des
lignes arrivent en dessous ou que des plus anciennes s'ajoutent au-dessus, et un bouton dit combien sont arrivées en
dessous : `say(n)` donne ses mots, comme `n -> "↓ $n nouveaux"` ; un appui y descend. Rien ne saute sous les yeux.

`older()` est appelée quand on atteint le haut, une fois pour chaque nombre de lignes, pour charger les lignes
d'avant : si aucune n'est venue, elle n'est plus appelée. `seen(key)` reçoit la clé de la dernière ligne vue en entier
chaque fois qu'elle change, pour marquer ce qui a été lu. Les deux sont appelées une fois la page mise en page, et
peuvent changer des signaux.

## Un écran pour la conversation ouverte

`web.Live` lit les affichages que `web.App(..., live = "/live")` a demandés à l'ouverture de la page. Une conversation
a besoin des siens, demandés avec son identifiant : `web.Screen(p, slot, shows)` ouvre un écran de l'application pour
une partie de la page, chaque affichage `{Show, Args}`, et `web.Live` et `web.Act` le prennent comme ils prennent une
page. L'emplacement, un nom, garde un seul écran : les mêmes affichages donnent le même écran, car une partie vivante
tourne souvent ; d'autres le ferment et en ouvrent un nouveau ; aucun le ferme. Le serveur les lit dans `shows` de la
requête de l'écran, comme le fait `/live?shows=...` de Centauri.

```cesia norun
use deps/www-celestial/ceres/src/web

defn Conversation(p, id, unread)
  room = web.Screen(p, "conversation", [{Show: "messages", Args: {Conversation: id}},
    {Show: "reads", Args: {Conversation: id}}])
  rows = web.Live("messages", room)
  web.Chat(rows, m -> m.Id, m -> web.Text(m.Body), start = unread,
    seen = m -> web.Act("read", {Conversation: id, Message: m}, room))
end
```
