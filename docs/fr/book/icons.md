# Des icônes à deux tons

Une app où l'on donne une icône à une page, à un client ou à un dossier en demande des centaines, et une page qui les porterait toutes s'ouvrirait
plus tard. Un *pack*, c'est ces icônes comme données : des fichiers que l'app sert à côté de sa page, lus quand une icône est dessinée pour la
première fois. La page se dessine tout de suite, la place de chaque icône gardée, et les dessins y arrivent un instant après.

```cesia norun
use deps/www-celestial/ceres/src/web

pack = web.IconPack("two-tone.js")

web.Row([web.TwoTone("calendar", pack), web.Text("Meetings")], align = "center")
```

![Une page avec un champ, à côté le calendrier que son titre a donné, et dessous trois icônes trouvées, un graphique, un calendrier et une
boîte.](../../book/images/twotone-light.png)

`examples/twotone` est cette page : `cesia build --target wasm examples/twotone/twotone.ce`, puis `cesia do twotone`.

## Le pack

`web.IconPack(file = "two-tone.js", themes = missing)` nomme le pack. Faites-en un pour toute l'app, comme une valeur de son module. `themes` est la liste
des ids des thèmes voulus, pour une app qui n'en veut que quelques-uns ; les autres ne sont alors ni dessinés ni trouvés.

Les icônes sont rangées par *thèmes*, pour qu'une page ne lise que ce qu'elle montre :

- `two-tone.js` dit ce que sont les icônes : leurs noms, leurs mots, leur thème et leur teinte ;
- `two-tone-office.js`, `two-tone-home.js`… portent les dessins, un fichier par thème.

`cesia build --target wasm` ne les copie pas : mettez-les dans le dossier de la page, celui que le serveur donne. Un test les lit dans `web/` (ajoutez `read=web` à son
`allow`), ou dans ce qu'il met dans `page.Disk`.

## Une icône

`web.TwoTone(id, pack, size = 20, tint = missing, colors = missing, label = "")` en dessine une, un carré de `size` pixels, nette à toute taille :

- `tint` est le nom d'une teinte du pack ou de `web.TwoTints` (`orange`, `violet`, `sand`, `green`, `blue`, `rose`, `navy`, `teal`, `gray`) ; sans lui, celle de
  l'icône ;
- `colors = [foncé, clair]` donne deux couleurs à vous, comme `[0x111111, 0xcccccc]` ;
- `label` est ce qu'un lecteur d'écran en dit ; sans lui, c'est un ornement, qu'il passe.

`web.TwoToneShapes(id, pack, tint, colors)` donne ses formes seules, pour un `web.Vector` dont `view` est `[0, 0, 20, 20]` : pour l'icône d'une option de menu, par
exemple. Une icône que le pack n'a pas, ou qui n'est pas encore là, est vide.

`web.PackIcon(id, pack, lang)` dit ce qu'elle est, `{Id, Name, Tint, Theme}`, ou `missing` ; `web.PackThemes(pack, lang)` donne les thèmes, `{Id, Name}` ; `web.PackCame(pack)`
dit si le pack est là. Elles lisent son signal : une partie vivante qui les appelle se refait quand il arrive.

## Trouvée par un mot

`web.FindIcons(query, pack, lang = "en")` donne les icônes qui ont les mots de `query`, dans toutes les langues du pack à la fois : `marteau` et `hammer` trouvent la
même. Les noms qui commencent ainsi viennent d'abord, puis les mots, puis ce qui les contient seulement. Une recherche vide les donne toutes, pour les montrer par thème.

## Donnée par un titre

`web.TitleIcon(title, pack)` donne l'id de l'icône qu'un titre appelle de lui-même, ou `missing` :

- des mots entiers, au singulier ou au pluriel, sans regarder majuscules ni accents : `Travaux`, `travail`. Un accent compte là où il fait un autre mot : `Dé` est un dé,
  `de` n'est rien ; `Thé` est du thé, `The` n'est rien ;
- un petit mot ne donne aucune icône : articles, prépositions, pronoms, mois, jours (`Fin de mois`, `The end of May`) ;
- le mot qui porte le titre l'emporte : le premier en français (`Contrat de travail` est un contrat), le dernier de son groupe en anglais (`Team meeting` est une réunion, et
  `Meeting with the team` aussi) ;
- un mot qui dit seulement quelle sorte de page c'est, une liste, un fichier, un rapport, laisse la place aux autres : `Liste des ventes` parle de ventes, `Liste` seul est une liste ;
- des mots qu'une icône a ensemble l'emportent sur chacun d'eux : avec `clé de voiture` parmi les mots d'une voiture, `Clé de voiture` est une voiture, et non une clé ;
- les mots d'une icône passent avant le nom d'une autre, et une icône sans mot n'est donnée par aucun titre ;
- la langue d'un titre est celle dont il a le plus de mots, la première du pack quand deux sont à égalité ; l'autre est regardée ensuite. Ces règles sont connues pour `fr` et `en` ;
  dans une autre langue chaque mot compte, et le premier l'emporte.

Elle ne dépend que du titre, jamais de qui lit : deux personnes voient la même icône.

`web.TitleCame(title, pack)` dit si cela est connu, qu'un titre n'en donne aucune aussi : demandez-le d'abord là où une planète montrée un instant, avant l'icône, se remarquerait.

## Dite par votre serveur

Une application dont le serveur connaît les titres de son premier écran peut dire leurs icônes avec eux. La page les dessine alors dans sa première image, et ne lit aucun
pack avant qu'un titre soit tapé ou que des icônes soient cherchées.

Sur le serveur, `doc` lit les mêmes fichiers et trouve les mêmes icônes, sans aucune interface :

```cesia norun
use deps/www-celestial/ceres/src/doc
use std/sys

known = doc.ReadIcons(sys.Read("icons/two-tone.txt")!)                (* the text of Data of two-tone.js, kept in a file, read once *)
office = doc.ReadDrawings(sys.Read("icons/two-tone-office.txt")!)
ids = doc.IconsOf(["Meeting on Monday", "Untitled"], known)   (* ["calendar", missing] *)
drawn = doc.DrawingOf("calendar", known, office)              (* one text, to send *)
```

Sur la page, `web.GiveIcons(pack, titles = {}, icons = [])` prend ce qui est venu : l'icône de chaque titre (`""` pour aucune) et les dessins.

```cesia norun
web.GiveIcons(pack, titles = {"Meeting on Monday": "calendar", "Untitled": ""}, icons = [drawn])
```

Un serveur qui démarre souvent lit un index à la place du pack, en un cinquième du temps : écrivez `doc.WriteIndex(known)` dans un fichier quand vous faites le pack, et lisez-le
avec `doc.ReadIndex(text)`, un Ok du même `known` pour `doc.IconOf`, `doc.IconsOf` et `doc.DrawingOf`.

Ce qui n'est pas donné est lu dans le pack comme avant. Envoyez chaque dessin une seule fois : une ligne qui montre une icône déjà envoyée n'a besoin que de son id.

## Une planète pour le reste

`web.Planet(id, size = 20, tint = missing, colors = missing, label = "")` dessine la planète d'un id, un nombre ou un texte : sa forme, sa couleur et son inclinaison viennent
de l'id, toujours les mêmes, sur chaque machine et dans chaque version. Elle ne demande pas de pack. `web.PlanetOf(id)` la dit, `{Form, Tint, Tilt}`, `Form` une de `web.PlanetForms` ;
`web.Planet` prend aussi une telle planète, pour qu'on puisse en choisir une.

```cesia norun
use std/value

defn mark(row)
  icon = web.TitleIcon(row.Title, pack)
  if value.IsSome(icon) web.TwoTone(icon, pack) else web.Planet(row.Id) end
end
```

## Votre propre pack

Un fichier de pack est un module JavaScript dont `Data` est un texte, une chose par ligne, ses champs entre des tabulations :

```text
lang	en	fr
tint	orange	c2541a	f8c9a8
theme	office	Office	Bureau
i	calendar	blue	Calendar	meeting|calendar	Agenda	réunion|agenda
```

Une ligne `i` est une icône du thème qui la précède : son id, sa teinte, puis dans chaque langue son nom et ses mots. Les dessins sont des lignes d'un id et de ses parties, chacune un ton, `a` le
foncé ou `b` le clair, puis les données d'un tracé SVG dans un carré de 20 unités, peintes dans l'ordre :

```text
calendar	bM4 4H16V18H4Z	aM4 4H16V8H4Z
```

Un fichier dont le nom n'est pas simple (lettres, chiffres, `.`, `-` et `_`) ou qu'on ne peut pas avoir laisse ses icônes vides, et rien d'autre ne s'arrête.
