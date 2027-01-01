// The check of the hidden DOM, for a test page whose address holds ceres-check: after every frame the page sends its
// whole semantics tree (web.Semantics, by ceres.js Check, as an event 'ceres-check' of the window), and here the tree
// that the hidden DOM keeps (ceres.js Tree) must be it, and each element of the hidden DOM must say what its node says:
// its tag, its role, its name, its text, its attributes, its place and size, its kids in their order, the focus.
// window.ceresChecks counts the frames checked, those that had a mistake, and keeps the first mistakes.
// The glue of the page checked: /ceres.js, or the one its address names, as check.js?glue=/tests/ceres.js for a page of
// tests/web served under /tests, so that the tree read is the page's own.
const { Tree, more } = await import(new URL(import.meta.url).searchParams.get('glue') || '/ceres.js')
// a text area is a real <textarea> (web/plus.js, which a page with one loads)
const TAGS = { heading: 'h2', button: 'button', link: 'a', textbox: 'input', list: 'ul', listitem: 'li', textarea: 'textarea', article: 'article', region: 'section', navigation: 'nav' }
const NAMED = { text: true, heading: true, cell: true, columnheader: true }
// a row's place (aria-rowindex), a table's rows (aria-rowcount), an item's place in its set and the set's size
// (aria-posinset, aria-setsize), by the node's role; no other role has any
const SET = { radio: true, option: true, listitem: true, menuitem: true, menuitemcheckbox: true, menuitemradio: true, tab: true, treeitem: true, article: true }
const places = role => [role === 'row' ? 'aria-rowindex' : SET[role] ? 'aria-posinset' : null, { table: 1, grid: 1, treegrid: 1 }[role] ? 'aria-rowcount' : SET[role] ? 'aria-setsize' : null]
// the fields that ceres.js itself writes as attributes, in a page without the controls' glue too (a heading's level is
// its tag)
const ATTRS = { Level: 'aria-level', Selected: 'aria-selected', Pressed: 'aria-pressed', Current: 'aria-current', Disabled: 'aria-disabled', Expanded: 'aria-expanded' }
// The address a link of the hidden DOM has, as ceres.js gives it: a route's under the canvas's data-base, or after a #;
// an address of the web or of mail as it is; none for any other scheme.
const WEB = /^(https?|mailto):/i
function hrefOf(href, base) {
  if (typeof href !== 'string') return null
  if (href.startsWith('/')) return base === null ? '#' + href : href === '/' && base !== '' ? base : base + encodeURI(href)
  try { return WEB.test(new URL(href, location.href).href) ? href : null } catch (e) { return null }
}
const checks = globalThis.ceresChecks = { frames: 0, bad: 0, first: [] }
const same = (a, b) => a === b || (a && b && typeof a === 'object' && typeof b === 'object' &&
  Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(k => same(a[k], b[k])))
// The layer of the hidden DOM: beside the page's canvas (hidden from a screen reader), not one of a scroller's tiles.
const layerOf = () => { const c = document.querySelector('canvas[aria-hidden=true]'); return c && c.parentNode.querySelector(':scope > div[role=main]') }
function mistakes(tree) {
  const bad = [], layer = layerOf(), box = layer.parentNode, l = layer.getBoundingClientRect(), dc = document.querySelector('canvas[aria-hidden=true]').dataset
  const base = dc.base === undefined ? null : dc.base.replace(/\/+$/, ''), plus = typeof more.put === 'function'
  let focus = null
  const walk = (n, el) => {
    const say = m => bad.push(n.Id + ' ' + n.Role + ': ' + m)
    if (n.Id !== 0) {
      // a heading is h1 to h6 by its level, h2 without one; a combobox that one types in a real input; a node with an
      // address (a row that goes to a route) a link of its own role; a text box of many lines that holds others (an
      // editor's) a <div role=textbox>
      const box = n.Role === 'textbox' && n.Lines === true
      const tag = n.Role === 'heading' ? 'h' + Math.min(6, Math.max(1, n.Level || 2)) : box ? 'div' : TAGS[n.Role] || (n.Role === 'combobox' && n.Auto ? 'input' : n.Href !== undefined ? 'a' : 'div')
      const r = el.getAttribute('role'), href = tag === 'a' ? hrefOf(n.Href, base) : null
      // a link it may not follow keeps its role, which an <a> without href has not
      const role = n.Role === 'link' ? (href === null ? 'link' : null) : box ? 'textbox' : TAGS[n.Role] || n.Role === 'text' || n.Role === 'scroller' ? null : n.Role
      if (el.tagName.toLowerCase() !== tag) say('tag ' + el.tagName)
      if (r !== role) say('role ' + r)
      // a text, and with the controls' glue a status, is named by its text alone
      const text = n.Role === 'text' || n.Role === 'status' && plus
      if ((el.getAttribute('aria-label') || '') !== (text ? '' : n.Name || '')) say('label ' + el.getAttribute('aria-label'))
      if ((NAMED[n.Role] || text) && el.textContent !== (n.Name || '')) say('text ' + el.textContent)
      if (tag === 'a' && el.getAttribute('href') !== href) say('href ' + el.getAttribute('href'))
      for (const f in ATTRS) if (!(f === 'Level' && n.Role === 'heading') && (n[f] === undefined ? null : String(n[f])) !== el.getAttribute(ATTRS[f])) say(ATTRS[f])
      if ((n.Invalid ? 'true' : null) !== el.getAttribute('aria-invalid')) say('invalid')
      if (tag === 'input' && el.type !== (n.Secret ? 'password' : 'text')) say('type ' + el.type)
      const [ia, ca] = places(n.Role)
      for (const a of ['aria-rowindex', 'aria-posinset']) if ((a === ia && n.Index ? String(n.Index) : null) !== el.getAttribute(a)) say(a)
      for (const a of ['aria-rowcount', 'aria-setsize']) if ((a === ca && n.Count !== undefined ? String(n.Count) : null) !== el.getAttribute(a)) say(a)
      if (n.W > 0) {
        // an element in a scroller moves as the browser scrolls it: its place in the tree is where it is in all of it
        let dx = 0, dy = 0
        for (let p = el.parentElement; p && p !== box; p = p.parentElement) { dx += p.scrollLeft; dy += p.scrollTop }
        const b = el.getBoundingClientRect(), x = b.left - l.left + dx, y = b.top - l.top + dy
        if (Math.abs(x - n.X) > 0.5 || Math.abs(y - n.Y) > 0.5 || Math.abs(b.width - n.W) > 0.5 || Math.abs(b.height - n.H) > 0.5)
          say('box ' + [x, y, b.width, b.height].join(',') + ' for ' + [n.X, n.Y, n.W, n.H].join(','))
      }
      if (n.Focused) focus = el
    }
    // a scroller's node is in the scroller the page painted; at its place a stand-in owns it (aria-owns)
    const els = Array.from(el.children, c => c.hasAttribute('aria-owns') ? document.getElementById(c.getAttribute('aria-owns')) || c : c)
    if (els.length !== n.Kids.length) say(els.length + ' elements for ' + n.Kids.length + ' kids')
    n.Kids.forEach((k, i) => els[i] && walk(k, els[i]))
  }
  walk(tree, layer)
  // An element that the browser can't focus (a table's) leaves the focus where it was.
  if (focus && document.activeElement !== focus && focus.matches('input, textarea, button, a[href], [role=combobox], [role=tree], [role=tablist]')) bad.push('focus not on ' + focus.getAttribute('aria-label'))
  return bad
}
addEventListener('ceres-check', ev => {
  const want = JSON.parse(ev.detail), got = JSON.parse(Tree())
  const bad = same(want, got) ? mistakes(got) : ['the kept tree differs from the tree']
  checks.frames++
  if (bad.length) { checks.bad++; if (!checks.first.length) checks.first = bad.slice(0, 5) }
})
