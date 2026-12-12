# Chat

A conversation's messages: the list stands at its end, keeps its place as messages come, and loads the older ones
when one reaches its top. Its rows come live from the app, through a screen of its own for the conversation open.

## A list anchored at its end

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

`web.Chat(rows, key, item)` is a `web.Each` of the signal `rows` in a scroll of `height` pixels, or of its panel's. It
opens at the row whose key is `start` (the first message not read), at its top, or else at its end. At its end it stays
there as rows come. Read above, the row at its top stays where it is, whether rows come below or older ones are added
above, and a button tells how many came below: `say(n)` gives its words, as `n -> "↓ $n nouveaux"`; a press there goes
down to them. Nothing jumps under the eyes.

`older()` is called when the top is reached, once for each count of rows, to load the rows before: when none came, it
isn't called again. `seen(key)` gets the key of the last row wholly in sight each time it changes, to mark what was
read. Both are called once the page is laid out, and may set signals.

## The tools of a row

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

`tools(row)` gives the buttons of a row, a list of widgets: `web.IconButton`s, and a `web.Menu` for a choice among
several, as the reactions. They show on a small raised strip at the top right of the row under the pointer, over the
rows: nothing moves, and the list keeps its place. `tools` is called for that row alone, when the pointer comes to it,
and again when the row changes; the rows the pointer only crosses aren't made again.

The keyboard reaches them too. Tab gives the chat the focus, on the last row wholly in sight; Up and Down move it to
the row above or under, Home and End to the first and the last, each scrolled into sight and lit, its text what a
screen reader reads. Tab goes into the row's tools, then into the widgets of that row; Escape comes back to the row. A
menu among the tools opens from there as anywhere, and the strip stays while it is open.

A touch screen has no pointer that hovers: a tap on a row, not on a button in it, shows its tools. Ceres doesn't tell a
finger from a mouse, so a click on a row does the same, where the mouse showed them already. Without `tools`, the chat
is as it was.

## A screen for the conversation open

`web.Live` reads the shows that `web.App(..., live = "/live")` asked when the page opened. A conversation needs its own,
asked with its id: `web.Screen(p, slot, shows)` opens a screen of the app for a part of the page, each show
`{Show, Args}`, and `web.Live` and `web.Act` take it as they take a page. The slot, a name, holds one screen: the same
shows give the same screen, as a live part runs often; other shows end it and open a new one; none end it. The server
reads them in `shows` of the query of the screen's request, as Centauri's `/live?shows=...` does. The screen a slot
let go ends once the actions asked on it have their replies: a message sent while offline, then another conversation
opened, still goes. The browser's words on its network, and `web.Again` of the page's screen, reach these screens too.

`web.Live` keeps no order (an edited message comes last), so the page sorts the rows, here by their `Id`, in a
`web.Memo` made with the page. A chat knows its place by its signal of rows: made again by a live part around it, it
keeps its place.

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
