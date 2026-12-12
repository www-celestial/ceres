# Les bases

Les choses les plus simples d'abord, une à une : une page, un bouton, un champ, une liste, des lignes et des colonnes,
une page qui remplit la fenêtre, une deuxième page, la même page dans un navigateur et dans une fenêtre, et un test.
Chaque exemple est une page entière, ouverte sans fenêtre sur le back-end headless, comme un test l'ouvre ; ce qu'il
affiche sous lui est ce que tient la page, chaque widget avec sa place en pixels.

Chaque exemple prend ces deux paquets. `web` fait les widgets, `headless` ouvre une page sans fenêtre :

```cesia
use deps/www-celestial/ceres/src/headless
use deps/www-celestial/ceres/src/web
```

## Une page avec un texte

Une application est une liste de routes. Une route donne à un chemin sa page, et une page est une fonction qui donne
des widgets : ici un texte. `headless.Open` ouvre l'application à `/`, et `headless.Tree` montre ce que tient la page.

```cesia
app = web.App([web.Route("/", p -> web.Text("Hello, world"))])
page = headless.Open(app, width = 400, height = 100)
headless.Tree(page) -->
```

## Un bouton et un clic

Les données qui changent vivent dans un *signal* : `web.Signal(0)` en fait un, `web.Get` le lit, `web.Set` le change.
Un clic sur un bouton lance sa fonction. Une fonction donnée là où va un widget est redessinée chaque fois qu'un signal
qu'elle a lu change : le texte suit le compte.

```cesia
n = web.Signal(0)
counter = p -> web.Stack([
  web.Button("Add one", () -> web.Set(n, web.Get(n) + 1)),
  () -> web.Text("Clicked $(web.Get(n)) times"),
])
page = headless.Open(web.App([web.Route("/", counter)]), width = 400, height = 100)
page = headless.ClickOn("Add one", headless.ClickOn("Add one", page))
web.Get(n) --> 2
headless.Tree(page) -->
```

## Un champ de texte et sa valeur

`web.Input` est un champ lié à un signal de texte : ce que vous tapez va dans le signal, et la valeur du signal est ce
que tient le champ. `label` nomme le champ, pour un lecteur d'écran et pour un test.

```cesia
name = web.Signal("")
greet = p -> web.Stack([
  web.Input(name, label = "Name"),
  () -> web.Text(if web.Get(name) == "" "Type your name." else "Hello, $(web.Get(name))!" end),
])
page = headless.Open(web.App([web.Route("/", greet)]), width = 400, height = 100)
page = headless.Type("Ana", headless.ClickOn("Name", page))
web.Get(name) --> "Ana"
headless.Tree(page) -->
```

## Une liste à partir de données

Une liste de widgets est une liste comme une autre, un widget pour chaque ligne :

```cesia
clients = [{Id: 1, Name: "Atelier Brun", City: "Lyon"}, {Id: 2, Name: "Cave Lemoine", City: "Nice"}]
names = p -> web.Stack([web.Text("$(c.Name), $(c.City)") for c in clients])
headless.Tree(headless.Open(web.App([web.Route("/", names)]), width = 400, height = 100)) -->
```

Quand les lignes changent, gardez-les dans un signal et donnez-les à `web.Each`, avec la clé d'une ligne et son
widget : la liste suit le signal.

```cesia
rows = web.Signal(clients)
page = headless.Open(web.App([web.Route("/", p -> web.Each(rows, c -> c.Id, c -> web.Text(c.Name)))]), width = 400, height = 100)
web.Set(rows, [{Id: 3, Name: "Ferme Roux", City: "Brest"}, clients[1]])
headless.Tree(web.Update(page)) -->
```

## Lignes et colonnes

`web.Stack` met les widgets l'un sous l'autre, `web.Row` côte à côte. `gap` est l'espace entre eux, `pad` l'espace à
l'intérieur, et `web.Spacer()` prend la place qui reste dans une ligne, ce qui pousse ce qui le suit à droite.

```cesia
form = p -> web.Stack([
  web.Title("New client"),
  web.Row([web.Text("Name"), web.Input(web.Signal(""), label = "Name", width = 200)], gap = 8),
  web.Row([web.Spacer(), web.Button("Save", () -> missing)]),
], gap = 12, pad = 8)
headless.Tree(headless.Open(web.App([web.Route("/", form)]), width = 400, height = 200)) -->
```

## Une page qui remplit la fenêtre

Une page est aussi haute que ce qu'elle tient, et la fenêtre la fait défiler comme un document. Une conversation veut
l'inverse : chaque colonne aussi haute que la fenêtre, son champ en bas, et seuls les messages qui défilent. `web.Fill`
fait remplir à la page la fenêtre d'un bord à l'autre, et elle ne défile jamais en entier : son widget reçoit la
hauteur de la fenêtre. Une ligne qui reçoit une hauteur la donne à ses enfants qui remplissent : une pile dont
`web.Grow` marque une partie, qui prend ce que les autres laissent, un `web.Scroll` ou un `web.Chat`. Une colonne qui
n'en tient aucun garde sa propre hauteur. `web.Wide(item, phone = x)` montre `item` sur une fenêtre de 760 pixels et
plus, et `x` à sa place sur un téléphone ; sans `phone`, rien à cet endroit.

```cesia
messages = web.Signal([{Id: 1, Text: "Hello"}, {Id: 2, Text: "The invoice is paid"}])
talk = web.Stack([web.Title("Atelier Brun"), web.Grow(web.Chat(messages, m -> m.Id, m -> web.Text(m.Text))), web.Input(web.Signal(""), label = "Message")])
page = p -> web.Fill(web.Row([web.Wide(web.Text("Spaces"), phone = web.Text("Back")), web.Grow(talk)], align = "start"))
headless.Tree(headless.Open(web.App([web.Route("/", page)]), width = 800, height = 300)) -->
```

Dans une application de plusieurs pages, le cadre qui les entoure remplit la fenêtre, et chaque page prend la hauteur
qui reste : `web.App(routes, frame = (p, page) -> web.Fill(web.Row([web.Wide(rail), list, web.Grow(page)])))`.

## Une deuxième page et un lien

Chaque page d'une application est une route. Une partie du chemin écrite `:id` arrive à la page dans `p.Params`.
`web.Link` va à une autre route, comme `web.Go(path, p)` le fait depuis le code.

```cesia
home = p -> web.Stack([web.Title("Clients"), web.Link("Atelier Brun", "/clients/1")])
client = p -> web.Title("Client $(p.Params.id)")
app = web.App([web.Route("/", home), web.Route("/clients/:id", client)])
page = headless.ClickOn("Atelier Brun", headless.Open(app, width = 400, height = 100))
web.Path(page) --> "/clients/1"
headless.Tree(page) -->
```

## Dans un navigateur et dans une fenêtre

La même application tourne dans un navigateur, compilée en WebAssembly, et dans une fenêtre du bureau. Seule la ligne
qui la lance change. Dans un navigateur, `browser.Run`, dans un fichier `web/hello.ce` de votre projet :

```cesia norun
use deps/www-celestial/ceres/src/browser
use deps/www-celestial/ceres/src/web

browser.Run(web.App([web.Route("/", p -> web.Text("Hello, world"))], title = "Hello"))
```

`cesia build --target wasm web/hello.ce` écrit `hello.wasm` à côté, avec `hello.js`, son chargeur, et les scripts de
Ceres qu'il appelle. Une page qui tient un canvas et le chargeur l'affiche, `web/index.html` :

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Hello</title>
<style>html, body { margin: 0; height: 100%; } #page { width: 100%; height: 100%; }</style>
<div id="page"><canvas></canvas></div>
<script type="module" src="hello.js"></script>
```

Un navigateur ne lance un module que depuis un serveur, comme celui-ci, `serve.ce`, qui sert le dossier `web` sur le
port 8080 :

```cesia norun
use std/http

http.Serve(http.App() then http.Get("/", r -> http.FileResponse("web/index.html", request = r)) then http.Static("", "web"))!
```

```bash
cesia build --target wasm web/hello.ce
cesia run --allow net=:8080,read=web serve.ce
```

Ouvrez ensuite http://127.0.0.1:8080/. Dans une fenêtre, `sdl.Run` prend la même application, dans un fichier
`window.ce` :

```cesia norun
use deps/www-celestial/ceres/src/sdl
use deps/www-celestial/ceres/src/web

sdl.Run(web.App([web.Route("/", p -> web.Text("Hello, world"))], title = "Hello"))
```

```bash
cesia run --allow ffi=SDL3,ffi=SDL3_ttf,read=deps/www-celestial/ceres/src/sdl/fonts window.ce
```

La fenêtre a besoin de SDL3 et SDL3_ttf sur la machine, et des polices de Ceres, que `read=` permet de lire. Elle reste
ouverte jusqu'à ce que vous la fermiez. [Ceres dans une page web](web.md) et [Sous le capot](backends.md) en disent plus
sur les deux.

## Un test

Un test est une fonction dont le nom commence par `is`, dans un fichier dont le nom finit par `.test.ce` ; elle donne
`true` quand la page fait ce qu'elle doit. `tests/hello.test.ce` :

```cesia
use deps/www-celestial/ceres/src/headless
use deps/www-celestial/ceres/src/web
use std/text

defn isGreetedByName()
  name = web.Signal("")
  greet = p -> web.Stack([web.Input(name, label = "Name"), () -> web.Text("Hello, $(web.Get(name))!")])
  page = headless.Type("Ana", headless.ClickOn("Name", headless.Open(web.App([web.Route("/", greet)]))))
  text.Contains("Hello, Ana!", headless.Tree(page))
end
```

`cesia test` le lance, sans fenêtre ni navigateur :

```bash
cesia test tests
```

```text
1 passed, 0 failed
```

Le [tutoriel](guide.md) assemble tout cela : une liste de clients avec un formulaire, en direct depuis le serveur de
l'application, et son test.
