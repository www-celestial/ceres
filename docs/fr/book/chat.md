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

## Les outils d'une ligne

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

rows = web.Signal([{Id: k, Text: "Message $k"} for k in 1..40])
replied = web.Signal(missing)
tools = m -> [web.IconButton("reply", "Reply", () -> web.Set(replied, m.Id)),
  web.IconButton("smile-plus", "React", () -> missing), web.IconButton("forward", "Forward", () -> missing)]
page = _ -> web.Stack([web.Chat(rows, m -> m.Id, m -> web.Text(m.Text), tools = tools, height = 200)])
p = headless.Open(web.App([web.Route("/", page)], theme = web.Dark), width = 400, height = 300)
p = headless.Press("tab", p)
text.Contains("listitem \"Message 40\" focused", headless.Tree(p)) --> true
p = headless.Press("enter", headless.Press("tab", headless.Press("up", p)))
web.Get(replied) --> 39
```

`tools(row)` donne les boutons d'une ligne, une liste de widgets : des `web.IconButton`, et un `web.Menu` pour un choix
parmi plusieurs, comme les réactions. Ils s'affichent sur une petite bande en relief en haut à droite de la ligne sous
le pointeur, par-dessus les lignes : rien ne bouge, et la liste garde sa place. `tools` est appelée pour cette seule
ligne, quand le pointeur y arrive, et de nouveau quand la ligne change ; les lignes que le pointeur ne fait que
traverser ne sont pas refaites.

Le clavier les atteint aussi. Tab donne le focus à la conversation, sur la dernière ligne vue en entier ; Haut et Bas le
déplacent sur la ligne du dessus ou du dessous, Début et Fin sur la première et la dernière, chacune amenée en vue et
éclairée, son texte ce que lit un lecteur d'écran. Tab entre dans les outils de la ligne, puis dans les widgets de
cette ligne ; Échap revient à la ligne. Un menu parmi les outils s'ouvre de là comme ailleurs, et la bande reste tant
qu'il est ouvert.

Un écran tactile n'a pas de pointeur qui survole : un appui sur une ligne, pas sur un bouton dedans, montre ses outils.
Ceres ne distingue pas un doigt d'une souris, donc un clic sur une ligne fait de même, là où la souris les montrait
déjà. Sans `tools`, la conversation est comme avant.

## Feeds

Un lecteur d'écran lit le mieux une liste de nombreuses lignes qui grandit à mesure qu'on la lit (une conversation, les
commentaires d'une page, son historique, les résultats d'une recherche) comme un *feed* (le rôle `feed` de WAI-ARIA,
un fil) : chaque ligne un *article* qui dit qui et quand, puis quoi, avec sa place parmi toutes les lignes. `web.Feed`
est une telle liste, ancrée à son début ; `web.Chat` avec un `label` est la même, ancrée à sa fin.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

edits = web.Signal([{N: k, Text: "Edit $k"} for k in 1..20])
feed = web.Feed(edits, r -> r.N, r -> web.Text(r.Text), "History", title = r -> "Ana, day $(r.N)", place = r -> r.N,
  count = () -> 40, more = () -> missing, height = 200)
p = headless.Open(web.App([web.Route("/", _ -> web.Stack([feed]))]), width = 400, height = 300)
text.Contains("article \"Ana, day 1 Edit 1\" of 40 rows #1", headless.Tree(p)) --> true
```

`web.Feed(rows, key, item, label, title, place, count, more, height, gap)` s'ouvre sur sa première ligne. Un lecteur
d'écran entend un feed nommé `label` dont les articles sont nommés par `title(row)`, l'auteur et l'heure, puis par les
textes de la ligne. `place(row)` est le numéro de la ligne parmi toutes (`aria-posinset`), `missing` pour une ligne
qui n'en a pas encore ; `count()` combien il y en a en tout (`aria-setsize`), -1 quand il manque. `more()` est appelé
quand le feed défile à moins d'un écran de sa fin, une fois par nombre de lignes, pour charger les suivantes ; le feed
est *busy* (`aria-busy`, occupé) de cet appel jusqu'à ce que les lignes changent, et un lecteur les attend. Un
`more()` qui demande à un serveur des lignes qui viendront plus tard rend `true` ; un `more()` qui rend autre chose sans
rien avoir changé, comme à la dernière page où rien de plus ne vient, laisse le feed qui n'est plus busy. Des lignes qui
arrivent sous un feed ne sont pas des nouvelles : aucun bouton ne les compte.

`web.Chat(..., label, title, place, count)` donne la même chose à une conversation : son `older()` la rend busy jusqu'à
ce que les lignes plus anciennes arrivent, par la même règle. Sans label, une conversation est une liste, comme avant.

Les touches d'un feed, comme le motif feed de WAI-ARIA les donne : Tab y entre sur une ligne (la première en vue d'un
feed, la dernière d'une conversation), Haut et Bas, Page suivante et Page précédente vont à la ligne du dessous ou du
dessus, Début et Fin à la première et à la dernière, chacune amenée en vue ; Ctrl+Fin et Ctrl+Début en sortent vers le
widget d'après ou d'avant. Quand la ligne qui a le focus s'en va (supprimée par quelqu'un d'autre), le focus va à la
ligne qui prend sa place, ou à celle d'avant quand c'était la dernière : il n'est jamais perdu.

## Un écran pour la conversation ouverte

`web.Live` lit les affichages que `web.App(..., live = "/live")` a demandés à l'ouverture de la page. Une conversation
a besoin des siens, demandés avec son identifiant : `web.Screen(p, slot, shows)` ouvre un écran de l'application pour
une partie de la page, chaque affichage `{Show, Args}`, et `web.Live` et `web.Act` le prennent comme ils prennent une
page. L'emplacement, un nom, garde un seul écran : les mêmes affichages donnent le même écran, car une partie vivante
tourne souvent ; d'autres le ferment et en ouvrent un nouveau ; aucun le ferme. Le serveur les lit dans `shows` de la
requête de l'écran, comme le fait `/live?shows=...` de Centauri. L'écran qu'un emplacement quitte se ferme une fois
que les actions demandées sur lui ont leur réponse : un message envoyé hors ligne, puis une autre conversation ouverte,
part quand même. Les mots du navigateur sur son réseau, et `web.Again` de l'écran de la page, atteignent aussi ces
écrans.

`web.Live` ne garde pas d'ordre (un message modifié passe à la fin), donc la page trie les lignes, ici par leur `Id`,
dans un `web.Memo` fait avec la page. Une conversation connaît sa place par son signal de lignes : refaite par une
partie vivante autour d'elle, elle garde sa place.

```cesia norun
use deps/www-celestial/ceres/src/web
use std/list

defn Conversation(p, id, unread)
  room = web.Screen(p, "conversation", [{Show: "messages", Args: {Conversation: id}},
    {Show: "reads", Args: {Conversation: id}}])
  live = web.Live("messages", room)
  rows = web.Memo(() -> list.SortBy(m -> m.Id, web.Get(live)))
  web.Chat(rows, m -> m.Id, m -> web.Text(m.Body), start = unread,
    seen = m -> web.Act("read", {Conversation: id, Message: m}, room))
end
```
