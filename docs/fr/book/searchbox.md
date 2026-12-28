# Champ de recherche

Un champ de recherche trouve pendant qu'on tape : des factures, des clients, des pages de l'application. Les résultats
viennent dans une liste sous le champ, les mots trouvés en gras, et le clavier les parcourt sans quitter le champ.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/text

one(w) = headless.Open(web.App([web.Route("/", _ -> w)]), width = 600, height = 400)
```

`web.SearchBox(search)` est un champ avec une loupe. `search(q)` donne les résultats du texte `q` : une liste, une page
`{Rows, Total}`, un résultat de l'une d'elles, un signal de l'une d'elles qui vient plus tard, comme le donne `web.Act`,
ou une fonction de l'une d'elles, exécutée de nouveau quand un signal qu'elle a lu change. Un résultat est un dictionnaire `{Title, Snippet, Label}` : son titre, une ligne de son texte et ce qu'il est ;
le titre et la ligne sont chacun un texte, dont les mots de `q` sont trouvés et dessinés en gras, ou `{Text, Marks}`,
les marques que la recherche a données (les plages d'octets des mots trouvés, comme les donne `data.Highlight` de
Centauri). `choose(hit)` s'exécute quand un résultat est choisi, avec Entrée ou un clic. Le texte est demandé une fois que
la frappe se repose un quart de seconde (`wait`), pas à chaque lettre ; la liste montre les résultats qui tiennent dans
la fenêtre sous le champ, au plus `most` (8), et combien il y en a quand elle ne montre que les premiers.

```cesia
invoices = [{Title: "Invoice 1017", Snippet: "Atelier Brun, due on 13 December", Label: "Invoice"},
  {Title: "Atelier Brun", Snippet: "Client since 2019", Label: "Client"}]
find = q -> [x for x in invoices if text.Contains(text.Lower(q), text.Lower("$(x.Title) $(x.Snippet)"))]
opened = web.Signal("")
page = headless.Press("tab", one(web.SearchBox(find, choose = hit -> web.Set(opened, hit.Title))))
page = headless.Pass(0.3, headless.Type("brun", page))
text.Contains("status \"2 results\"", headless.Tree(page)) --> true
page = headless.Press("enter", headless.Press("down", headless.Press("down", page)))
web.Get(opened) --> "Atelier Brun"
```

Tab a amené le focus dans le champ, « brun » a été tapé et demandé une fois la frappe reposée ; deux résultats sont
venus, ce que le statut a dit. Bas est allé au premier, Bas encore au second, et Entrée l'a choisi : la liste s'est
fermée, le texte est resté.

![Le champ qui contient brun, et sous lui la liste des résultats : Invoice F-1, Invoice F-7 éclairé, Invoice F-13 et Invoice F-19, chacun avec ce qu'il est à sa droite, Invoice, et une ligne de son texte dessous dont le mot Brun est en gras ; sous eux, 4 of 11.](../../book/images/elements-searchbox-dark.png)

## Des résultats qui arrivent après les lettres

Quand la liste où l'on cherche est encore en route, ou change pendant que le champ est ouvert, `search` donne une
fonction des résultats : ils s'affichent quand ils arrivent, sans une lettre de plus.

```cesia
clients = web.Signal([])
later = q -> () -> [{Title: x} for x in web.Get(clients) if text.Contains(q, x)]
page = headless.Pass(0.3, headless.Type("Bo", headless.Press("tab", one(web.SearchBox(later)))))
text.Contains("option", headless.Tree(page)) --> false
web.Set(clients, ["Bob Lee", "Ana Roux"])
text.Contains("option \"Bob Lee\"", headless.Tree(headless.Settle(page))) --> true
```

## Ce que montre un champ vide

`start` donne les résultats du champ tant que rien n'est tapé, comme les dernières pages ouvertes : une liste, un signal
ou une fonction qui en donne une. Ils s'affichent dès que le champ a le focus, les mêmes touches les parcourent, et ils
reviennent quand le champ est vidé. Sans `start`, la liste reste fermée tant que rien n'est tapé. Un résultat peut avoir
une `Icon`, le nom d'une icône ou n'importe quel widget, comme un `web.IconTile` ou le `web.Avatar` d'une personne ; une
`Note`, un texte court à sa droite ; et une `Key`, les touches d'une commande. Un lecteur d'écran lit la ligne, la note
et la touche comme la description du résultat.

```cesia
last = [{Title: "Quotes", Icon: web.IconTile("folder", size = 20), Note: "Opened today"}, {Title: "Ana Roux", Icon: web.Avatar("Ana Roux", size = 20), Note: "Client"}]
page = headless.Settle(headless.Press("tab", one(web.SearchBox(find, start = last, choose = hit -> web.Set(opened, hit.Title)))))
text.Contains("option \"Quotes\"", headless.Tree(page)) --> true
page = headless.Press("enter", headless.Press("down", headless.Press("down", page)))
web.Get(opened) --> "Ana Roux"
```

![Le champ vide avec le focus, et sous lui les résultats du départ : Quotes avec un petit dossier sur sa tuile et Opened today à sa droite, puis Ana Roux avec ses initiales sur un cercle et Client.](../../book/images/elements-searchbox-start-dark.png)

## La recherche d'une application Centauri

Une application Centauri qui déclare `app.Search` sert `GET /search`, qui trouve les choses du tenant de la personne que
son rôle peut lire, les classe et marque les mots trouvés. Une ligne y relie un champ de recherche :

```cesia norun hide=code
(* For the check of this page: the page of the example, unknown here. *)
use std/json
p = json.Parse("{}")!
```

```cesia norun
web.SearchBox(web.Searching(p))
```

`web.Searching(p, action, kinds)` demande à l'application avec `web.Act`, un texte à la fois une fois la frappe reposée,
et un résultat choisi va à son `Path`, une route de la page (`web.Go`). `kinds` restreint la recherche à certaines
sortes, comme `["invoice", "client"]` ; `action = "GET /admin/search"` est la recherche de l'admin, dans toute
l'application. L'application vérifie chaque texte demandé et chaque droit : la page n'est jamais crue. Tant que la
réponse n'est pas venue, la liste dit *Searching…* ; une recherche refusée (trop en une minute) ou échouée le dit, dans
la liste et à un lecteur d'écran.

## Touches

Comme le dit la [combobox des ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) d'une
combobox modifiable dont la liste complète :

| Touche | Ce qu'elle fait |
|---|---|
| une lettre | tape dans le champ ; le texte est demandé une fois la frappe reposée |
| Bas | ouvre la liste sur son premier résultat, ou va au suivant, en boucle |
| Haut | ouvre la liste sur son dernier résultat, ou va au précédent, en boucle |
| Alt+Bas | ouvre la liste telle qu'elle est |
| Entrée | ouvre le résultat actif, ou le premier |
| Échap | ferme la liste ; un second Échap vide le champ ; dans un dialogue (`inline = true`), un champ vide laisse la touche au dialogue, qui se ferme |
| Tab | ferme la liste et continue |
| `/` | amène le focus au champ de n'importe où dans la page, avec `hint = "/"` |

Le focus reste dans le champ pendant que Bas et Haut parcourent les résultats, si bien qu'on peut continuer à taper. La
souris sur un résultat le rend actif, un clic l'ouvre, et un appui hors de la liste la ferme.

## Des résultats qui en disent plus

Un résultat peut avoir plus que son titre et sa ligne : `Icon` ; `Note`, quelques mots à sa droite ; `Near`, quelques-uns
plus pâles juste après son titre, comme le dossier où il est ; et `Skip` : la page où l'on est déjà est dans la liste,
mais Entrée ouvre la suivante.

`search` peut répondre `{Rows, Says}`, `Says` une phrase au-dessus des résultats : rien n'a été trouvé, et le seul
résultat propose de le créer.

```cesia
use std/value

defn findPage(q)
  found = [x for x in ["Kitchen", "Meeting of Monday"] if text.Contains(text.Lower(q), text.Lower(x))]
  if value.IsEmpty(found) {Rows: [{Title: "Make the page « $q »", Icon: "plus"}], Says: "No page has these words."} else found end
end

page = headless.Press("tab", one(web.SearchBox(findPage, inline = true, wait = 0)))
page = headless.Settle(headless.Type("oven", page))
text.Contains("No page has these words.", headless.Draw(page)) --> true
```

Quand `search` donne un signal, les résultats d'avant restent en vue jusqu'à la réponse. Si le signal change plus tard,
le résultat où l'on est allé reste l'actif, où qu'il aille dans la liste : il est retrouvé par son `Path`, sinon par son
titre et sa sorte ; donnez donc un `Path` aux résultats qui peuvent avoir le même titre. S'il est parti, le résultat à
son numéro est actif. Entrée, pressée entre-temps, ouvre le premier résultat de cette réponse une fois venue, jamais un
résultat du texte d'avant.

Dans un petit dialogue où l'on choisit une place ou une personne, `inline = "menu"` dessine la boîte comme un menu : le
champ dans son cadre, haut de 34, et les résultats dessous comme les lignes d'un menu, avec les mêmes touches. Le
dialogue donne la place autour :

```cesia
places = [{Title: "Clients", Label: "Under a page"}, {Title: "The team", Label: "Elsewhere"}]
box = web.SearchBox(q -> places, start = places, inline = "menu", label = "Move to", width = 344)
box.Kids[1].Tall --> 34
```

## Ce qu'entend un lecteur d'écran

Le champ est un vrai `<input>` de rôle `combobox`, avec `aria-autocomplete="list"`, `aria-expanded` tant que la liste
s'affiche, et `aria-controls` qui nomme la liste, une `listbox`. Chaque résultat est une `option`, nommée par son titre
et ce qu'il est, sa ligne de texte pour description, avec sa place dans la liste (`aria-posinset`, `aria-setsize`) ; le
résultat actif est `aria-selected` et l'`aria-activedescendant` du champ, qu'un lecteur d'écran lit à mesure que le focus
bouge. Un `status`, poli, dit combien de résultats sont venus, *2 results*, *No results*, ou *Search failed* et pourquoi :
un lecteur d'écran entend le compte sans quitter le champ.

## Sources

Ses touches et ses rôles sont ceux de
l'[Editable Combobox With List Autocomplete](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/)
des ARIA Authoring Practices. Il se comporte comme [DocSearch](https://github.com/algolia/docsearch) d'Algolia (MIT) : le texte demandé une fois la
frappe reposée, les derniers résultats gardés pendant que viennent les suivants, les mots trouvés en gras comme les donne
la mise en évidence de la recherche ; et comme les combobox de
[Radix UI](https://www.radix-ui.com/primitives) et de [Headless UI](https://headlessui.com) (MIT) : la souris rend actif
le résultat qu'elle survole.
