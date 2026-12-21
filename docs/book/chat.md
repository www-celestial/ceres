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

## Feeds

A screen reader reads a list of many rows that grows as one reads it (a conversation, the comments of a page, its
history, the hits of a search) best as a *feed* (WAI-ARIA's `feed` role): each row an *article* that says who and
when, then what, with its place among all the rows. `web.Feed` is such a list, anchored at its start; `web.Chat` with
a `label` is the same anchored at its end.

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

`web.Feed(rows, key, item, label, title, place, count, more, height, gap)` opens at its first row. A screen reader
hears a feed named `label` whose articles are named by `title(row)`, the author and the time, then by the row's texts.
`place(row)` is the row's number among all the rows (`aria-posinset`), `missing` for a row that has none yet;
`count()` how many there are in all (`aria-setsize`), -1 when it is missing. `more()` is called when the feed is
scrolled within one screen of its end, once for each count of rows, to load the next ones; the feed is *busy*
(`aria-busy`) from that call until the rows change, so a reader waits for them. A `more()` that asks a server for
rows that come later returns `true`; one that returns anything else having changed nothing, as at the last page where
nothing more comes, leaves the feed no longer busy. Rows that come below a feed are not news: no button counts them.

`web.Chat(..., label, title, place, count)` gives a conversation the same: its `older()` makes it busy until the older
rows come, by the same rule. Without a label a chat is a list, as before.

The keys of a feed, as WAI-ARIA's feed pattern has them: Tab enters it on a row (a feed's first row in sight, a chat's
last), Up and Down, PgDn and PgUp go to the row under or above, Home and End to the first and the last, each scrolled
into sight; Ctrl+End and Ctrl+Home leave it for the widget after it or before it. When the row in focus goes (deleted
by someone else), the focus goes to the row that takes its place, or to the one before when it was the last: it is
never lost.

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
