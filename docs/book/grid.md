# Grid

A data grid: many rows, a hundred thousand and more, read and chosen from the keys as in a spreadsheet, sorted by a
title, copied to a spreadsheet as cells. A [Table](widgets.md#table-and-column) shows rows; a grid is for working on
them.

```cesia
use deps/www-celestial/ceres/src/web
use deps/www-celestial/ceres/src/headless
use std/dict
```

`web.Grid(source, columns, key)`: `source` is a list of rows or a signal of one, `columns` are `web.Column` (its title,
its cell, `sort` to sort by it, `align`, `width`), and `key(row)` tells its rows apart. `picked`, a signal of a
dictionary of the keys of the rows chosen, is the app's to read and to set (one is made when it is missing); `open(row)`
runs on Enter or a double click on a row. `label` names it for a screen reader, `height` is its height with its titles,
`width` its width.

```cesia
rows = [{N: k, Name: "Row $k"} for k in 1..100000]
picked = web.Signal(dict.Dict())
grid = web.Grid(rows, [web.Column("N", r -> r.N), web.Column("Name", r -> r.Name)], r -> r.N, picked = picked, label = "Rows", height = 300)
page = headless.Open(web.App([web.Route("/", _ -> web.Stack([grid], pad = 10))]), width = 600, height = 400)
page = headless.Press("space", headless.Press("down", headless.ClickOn("Row 1", page)))
dict.Keys(web.Get(picked)) --> [2]
page = headless.Press("end", page, ctrl = true)
```

Only the rows in sight are drawn, and given to a screen reader, each with its place among all: a grid of a hundred
thousand rows costs as one of twenty, at its start, at its end, and at each turn of the wheel.

![The grid Invoices of 100,000 rows: Number, Client and Total, the rows F-2 to F-4 chosen in the accent's color after Shift and Down twice, the focus on a cell of F-4.](images/elements-grid-dark.png)

## Keys

As the [ARIA Authoring Practices' data grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/) says, the focus moves from
cell to cell:

| Key | What it does |
|---|---|
| Left, Right, Up, Down | the cell beside, above, under |
| Home, End | the first, the last cell of the row |
| Ctrl+Home, Ctrl+End | the first, the last row |
| Page Up, Page Down | a page of rows up, down |
| Space | chooses the row in focus alone |
| Ctrl+Space | adds the row in focus to the rows chosen, or takes it away |
| Shift with a move | chooses the run from the row where it started |
| Ctrl+A, Escape | chooses all the rows, none |
| Enter | on a title, sorts by it; on a row, opens it |
| Ctrl+C | copies the rows chosen as text, a tab between cells, which a spreadsheet pastes as cells |

The mouse chooses a row with a click, adds one with Ctrl, a run with Shift; a click on a title sorts, a second the
other way; the edge of a title, dragged, resizes its column.

## What a screen reader hears

A node `grid` with `aria-multiselectable`, `aria-rowcount` (all its rows and its titles) and `aria-colcount`; a `row`
for each row in sight with its `aria-rowindex` and `aria-selected`, a `gridcell` for each cell; the titles are
`columnheader`. The screen reader says "Row 2, row 3 of 100,001, selected".

## Beside HTML and Flutter

`<table>` shows rows, without keys, choice or sorting: a grid of HTML is a library (AG Grid, the grid of MUI), which
also draws only the rows in sight. Flutter's `DataTable` lays out every row; a grid of many rows is a package there
too (`two_dimensional_scrollables`, `pluto_grid`).

Its keys and its roles are those of the data grid of the ARIA Authoring Practices' [Grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/)
pattern, and it behaves as [Glide Data Grid](https://github.com/glideapps/glide-data-grid) (MIT), a grid drawn on a
canvas too: its rows virtual, its cells in sight in a hidden DOM for a screen reader, the rows chosen copied as text
apart by tabs.
