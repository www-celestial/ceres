# EmojiButton et Emojis

Un bouton qui ouvre un panneau d'émojis, pour la zone de saisie d'un message : un champ de recherche, les derniers
choisis, un onglet par groupe et une grille. La page reçoit l'émoji choisi et le met où elle veut.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/value

picked = web.Signal("")
recent = web.Signal([])
button = web.EmojiButton(e -> web.Set(picked, e), recent = recent, lang = "fr")
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([button], pad = 10))]), width = 600, height = 400)
page = headless.ClickOn("Emoji", page)
page = headless.Press("enter", headless.Type("pouce", page))
web.Get(picked) --> "👍"
web.Get(recent) --> ["👍"]
```

Un clic sur le bouton a ouvert le panneau sous lui, le focus dans son champ de recherche. « pouce » a été tapé, et
Entrée a choisi le premier émoji trouvé, 👍 : `onPick` l'a reçu, le panneau s'est fermé, le focus est revenu au bouton,
et `recent` le garde.

![Le panneau sous son bouton : le champ qui contient coeur, les neuf onglets des groupes, et les cœurs trouvés, le
deuxième éclairé, son nom sous la grille, cœur avec ruban.](../../book/images/emoji-picker-dark.png)

![Le même panneau dans le thème clair.](../../book/images/emoji-picker-light.png)

## Le bouton

`web.EmojiButton(onPick, label = "Emoji", recent = missing, lang = "en")` :

- `onPick(emoji)` s'exécute avec l'émoji choisi, un texte (`❤️`, entier, avec son sélecteur) ; le panneau est alors
  fermé et le focus est sur le bouton. La page met l'émoji dans son texte et le focus où elle veut : une zone de
  saisie le met dans son `web.TextArea` au curseur (`selection` et `focus` de la zone disent où).
- `label` est ce qu'un lecteur d'écran dit du bouton et ce que dit son infobulle ; le panneau est un dialogue de ce nom.
- `recent` est un signal d'une liste d'émojis que la page garde où elle veut (dans le stockage du navigateur, sur son
  serveur). Chaque émoji choisi y passe en tête, une seule fois, 16 au plus, et s'affiche comme une ligne *Récents*
  au-dessus des groupes. Sans `recent`, pas de cette ligne.
- `lang` est la langue des noms que la recherche trouve, `"en"` ou `"fr"` (toute autre vaut `"en"`).

Le bouton est un bouton d'icône, un sourire. Le panneau s'ouvre sous lui, ou au-dessus quand il n'y a pas de place
dessous ; Entrée, Espace ou Bas l'ouvrent au clavier. Ses textes (*Search emoji*, *Recent*, les noms des groupes, *No
emoji found*) sont en anglais et passent par le `say` de l'application, comme les autres textes de Ceres.

## Les touches

| Touche | Ce qu'elle fait |
|---|---|
| une lettre | se tape dans la recherche ; tapée quand la grille a le focus, elle va à la recherche |
| Entrée, dans la recherche | choisit le premier émoji trouvé |
| Bas, dans la recherche | va dans la grille, sur son premier émoji |
| les flèches, dans la grille | déplacent l'émoji actif ; Haut depuis la première ligne revient à la recherche ; Début, Fin, Page précédente et Page suivante vont plus loin |
| Entrée ou Espace, dans la grille | choisit l'émoji actif |
| Gauche, Droite, sur les onglets | choisissent le groupe d'avant ou d'après ; Début et Fin le premier et le dernier |
| Tab, Maj+Tab | font le tour du champ, des onglets et de la grille |
| Échap, ou un appui dehors | ferme le panneau sans rien choisir |

Un clic sur un émoji le choisit, et un lecteur d'écran entend la grille comme une liste d'options nommées par le nom de
l'émoji (*grinning face*). Les émojis sont dessinés en couleur sur tous les moteurs. Seules les lignes en vue sont
dessinées : un panneau s'ouvre aussi vite avec tous les émojis qu'avec quelques-uns.

## La recherche

Elle trouve par les noms et les mots-clés de la langue `lang`, sans tenir compte des majuscules ni des accents : en
français, `coeur` et `COEUR` trouvent le *cœur rouge* et ses proches. Les noms qui commencent par ce qui a été tapé
viennent d'abord, puis ceux où un mot commence ainsi, puis les mots-clés ; à égalité, l'émoji qu'Unicode a depuis le
plus longtemps, dans l'ordre d'Unicode. Plusieurs mots doivent tous être trouvés.

## Emojis

`web.Emojis(lang = "en")` est la liste que lit le panneau, un signal de `{Emoji, Name, Words, Group}` (`Group` : l'un
de `"smileys"`, `"people"`, `"nature"`, `"food"`, `"travel"`, `"activities"`, `"objects"`, `"symbols"`, `"flags"`),
dans l'ordre d'Unicode, sans les teintes de peau. Elle vaut `[]` tant que le fichier de sa langue n'est pas arrivé ;
le premier appel le demande. Une page s'en sert pour proposer des émojis pendant qu'on tape `:coeur`, par exemple.

```cesia
use std/list
use std/value

list.FindFirst(r -> r.Emoji == "❤️", web.Get(web.Emojis("fr"))).Name --> "cœur rouge"
```

## Comment une page obtient les données

Les noms et mots-clés sont dans un fichier par langue, `web/emoji-en.js` et `web/emoji-fr.js` (environ 100 et 120 ko,
un tiers de cela sur le réseau une fois compressés). Une page qui n'en demande jamais, c'est-à-dire qui n'a aucun
`web.EmojiButton` et n'appelle pas `web.Emojis`, ne les charge jamais, et se dessine et se comporte comme avant.

- Dans un navigateur, `web/plus.js` importe le fichier de la langue la première fois qu'il est demandé : au premier
  appui sur le bouton, qui ouvre le panneau quand le fichier est arrivé. `cesia build --target wasm` met les deux
  fichiers à côté de la page, comme `icons.js` ; servez-les du même dossier.
- Avec le moteur headless (`headless.Open`) et dans une fenêtre SDL3 (`sdl.Run`, `sdl.Shot`), le même fichier est lu
  sur le disque, dans `web/` ou dans `deps/www-celestial/ceres/web/` pour un projet qui prend Ceres. Un programme ne
  lit que ce que `cesia.toml` lui permet : ajoutez `read=web`, ou `read=deps/www-celestial/ceres/web`, à `allow` de
  `[test]` ou de la tâche. Quand il ne peut pas lire le fichier, la liste reste vide et le panneau ne s'ouvre pas, la
  raison est affichée.

## La licence des données

Les émojis, leurs noms et leurs mots-clés viennent d'[emojibase-data](https://github.com/milesj/emojibase) 18.0.0
(MIT, © Miles Johnson), dont les noms et mots-clés sont ceux d'[Unicode CLDR](https://cldr.unicode.org) (licence
Unicode v3). `tools/emoji.sh` refait les deux fichiers depuis ce paquet, pris avec `npm pack` à une version fixée et
vérifié contre sa somme : il garde les neuf groupes, retire les teintes de peau, les composants et les émojis
postérieurs à Emoji 15.1 (une police de système qui ne connaît pas un plus récent dessine un carré), et écrit la
notice MIT en tête de chaque fichier. Pour prendre une autre version, changez la version et la somme dans le script et
lancez-le.
