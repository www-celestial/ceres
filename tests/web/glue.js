// The glue of ceres.js that runs without a browser (run: node tests/web/glue.js). ceres.js is a browser module, so each
// part is cut out of it: listed, the events as lists (the form of src/browser); touch, a finger on the canvas, driven
// with a canvas, a clock and frames of this test's own; opens, the links a new tab may open; hrefOf, the links of the
// hidden DOM a screen reader may follow.
const fs = require('fs'), path = require('path')
const src = fs.readFileSync(path.join(__dirname, '../../web/ceres.js'), 'utf8')
const cut = (re, name) => { const m = src.match(re); if (!m) { console.log('FAILED: ' + name + ' not found'); process.exit(1) } return m[0] }
const listed = new Function(cut(/^const listed = e => [^\n]*(\n  [^\n]*)*/m, 'listed') + '; return listed')()
const touchOf = new Function('performance', 'requestAnimationFrame', 'cancelAnimationFrame', 'setTimeout', 'clearTimeout', cut(/^function touch\(canvas, at, send, scrolls\) \{[\s\S]*?^\}$/m, 'touch') + '; return touch')
const opens = new Function(cut(/^const WEB = .*$/m, 'WEB') + '\n' + cut(/^const opens = .*$/m, 'opens') + '; return opens')()
const hrefOf = (base, at) => new Function('base', 'location', [cut(/^const addressOf = .*$/m, 'addressOf'), cut(/^const WEB = .*$/m, 'WEB'),
  cut(/^const hrefOf = href => \{[\s\S]*?^\}$/m, 'hrefOf')].join('\n') + '; return hrefOf')(base, { href: at })

let bad = 0, count = 0
const check = (name, got, want) => { count++; if (JSON.stringify(got) !== JSON.stringify(want)) { bad++; console.log('FAIL', name, JSON.stringify(got), '!=', JSON.stringify(want)) } }

// listed: a mouse's event has Touch, Across, Ctrl and Shift false; a finger's says so, a press with Ctrl too; the other
// kinds as before
const mouse = { Kind: 'mouse', Action: 'wheel', X: 100, Y: 30, Button: 0, Amount: -1 }
check('mouse wheel', listed(mouse), ['mouse', 'wheel', 100, 30, 0, -1, false, false, false, false])
check('mouse down', listed({ ...mouse, Action: 'down', Button: 1, Amount: 0 }), ['mouse', 'down', 100, 30, 1, 0, false, false, false, false])
check('mouse down with Ctrl', listed({ ...mouse, Action: 'down', Button: 1, Amount: 0, Ctrl: true, Shift: false }), ['mouse', 'down', 100, 30, 1, 0, false, false, true, false])
check('finger down', listed({ ...mouse, Touch: true }), ['mouse', 'wheel', 100, 30, 0, -1, true, false, false, false])
check('finger across', listed({ ...mouse, Touch: true, Across: true }), ['mouse', 'wheel', 100, 30, 0, -1, true, true, false, false])
check('key', listed({ Kind: 'key', Key: 'enter', Ctrl: false, Alt: false, Shift: true }), ['key', 'enter', false, false, true])
check('resize', listed({ Kind: 'resize', Width: 390, Height: 760 }), ['resize', 390, 760])
check('prefs', listed({ Kind: 'prefs', Contrast: 'more', Colors: [0, 16777215, 255, 65280, 0, 0, 16777215, 8355711], Text: 125 }), ['prefs', 'more', [0, 16777215, 255, 65280, 0, 0, 16777215, 8355711], 125])
check('prefs off', listed({ Kind: 'prefs', Contrast: 'no-preference', Colors: null, Text: 100 }), ['prefs', 'no-preference', null, 100])

// touch: a finger dragged on a canvas, at times of this test's clock, its fling run frame by frame
function dragged(moves, scroller = null) {
  let now = 0, frames = []
  const sent = [], handlers = {}
  const canvas = { addEventListener: (name, f) => { handlers[name] = f } }
  const touch = touchOf({ now: () => now }, f => { frames.push(f); return frames.length }, () => { frames = [] }, () => 0, () => { })
  touch(canvas, ev => [ev.x, ev.y], e => sent.push(e), { at: () => scroller, sync: () => { } })
  const ev = (x, y) => ({ pointerType: 'touch', x, y, target: null })
  handlers.pointerdown(ev(...moves[0]))
  for (const [x, y] of moves.slice(1)) { now += 10; handlers.pointermove(ev(x, y)) }
  handlers.pointerup(ev(...moves[moves.length - 1]))
  const moved = sent.length
  for (let i = 0; i < 1000 && frames.length; i++) { const f = frames.shift(); now += 16; f(now) }
  return { moved: sent.slice(0, moved), flung: sent.slice(moved) }
}
const wheel = (amount, more = {}) => ({ Kind: 'mouse', Action: 'wheel', X: 100, Y: 30, Button: 0, Amount: amount, Touch: true, ...more })
// down: each move as the wheel, Touch, no Across (as before Across, with Touch)
const down = dragged([[100, 30], [102, 6], [102, -18]])
check('finger down', down.moved, [wheel(-24 / 48), wheel(-24 / 48)])
check('finger down flings down', down.flung.length > 0 && down.flung.every(e => e.Amount < 0 && e.Touch && !('Across' in e)), true)
// across: its part down as before, its part across with Across, the part down first
const across = dragged([[100, 30], [76, 32], [52, 34]])
check('finger across', across.moved, [wheel(2 / 48), wheel(-24 / 48, { Across: true }), wheel(2 / 48), wheel(-24 / 48, { Across: true })])
check('finger across flings across', across.flung.some(e => e.Across === true && e.Amount < 0), true)
check('finger across flings its down as before', across.flung.filter(e => !e.Across).every(e => e.Amount > 0), true)
// over a scroller of the browser, the part across alone: it pans down by itself, and nothing across
const over = dragged([[100, 30], [76, 32], [52, 34]], {})
check('finger across a scroller', over.moved, [wheel(-24 / 48, { Across: true }), wheel(-24 / 48, { Across: true })])
check('finger down a scroller', dragged([[100, 30], [102, 6]], {}), { moved: [], flung: [] })
// drawn across more than 60 pixels: told once, from where it began, whichever way (web.Drawn)
const told = moves => dragged(moves).moved.filter(e => e.Kind !== 'mouse')
check('drawn to the left', told([[200, 30], [150, 30], [130, 30], [60, 30]]), [{ Kind: 'drawn', Way: 'left', X: 200, Y: 30 }])
check('drawn to the right', told([[200, 30], [250, 30], [270, 30]]), [{ Kind: 'drawn', Way: 'right', X: 200, Y: 30 }])
check('drawn from the left edge', told([[10, 30], [60, 30], [90, 30]]).map(e => e.Key), ['edge-right'])
check('drawn listed', listed({ Kind: 'drawn', Way: 'left', X: 200, Y: 30 }), ['drawn', 'left', 200, 30])
// a finger that barely moves is a tap: a press and its release where it went down
const tap = dragged([[100, 30], [103, 32]])
check('tap', tap.moved.map(e => e.Action), ['down', 'up'])
// a finger's press and release say so (Touch): the page shows a finger what a mouse finds by hovering
check('tap says a finger', tap.moved.every(e => e.Touch === true), true)

// a finger held still 300 ms asks the page (a press with Hold); only when the page says it lifted something (lifted) is
// the finger the mouse; else it still pans, and a lift said after the pan is put back (Escape, the button let go)
function held(lift, moves) {
  let timer = null
  const sent = [], handlers = {}
  const canvas = { addEventListener: (name, f) => { handlers[name] = f } }
  const touch = touchOf({ now: () => 0 }, () => 0, () => { }, f => { timer = f; return 1 }, () => { timer = null })
  const t = touch(canvas, ev => [ev.x, ev.y], e => sent.push(e), { at: () => null, sync: () => { } })
  const ev = (x, y) => ({ pointerType: 'touch', x, y, target: null })
  handlers.pointerdown(ev(100, 30))
  timer()
  if (lift === 'before') t.lifted()
  for (const [x, y] of moves) handlers.pointermove(ev(x, y))
  if (lift === 'after') t.lifted()
  handlers.pointerup(ev(...moves[moves.length - 1]))
  return sent.map(e => e.Kind === 'key' ? e.Key : e.Action + (e.Hold ? ' hold' : ''))
}
check('hold, nothing lifted: the finger pans', held('never', [[100, 10], [100, -10]]), ['down hold', 'wheel', 'wheel'])
check('hold, a widget lifted: the finger drags', held('before', [[100, 10], [100, -10]]), ['down hold', 'move', 'move', 'move', 'up'])
check('hold, lifted once the finger panned: put back', held('after', [[100, 10], [100, -10]]), ['down hold', 'wheel', 'wheel', 'escape', 'up'])

// opens: a new tab opens a route of the page, a web address or a mail; never a script or data
const href = raw => { try { return new URL(raw, 'https://example.org/app/page.html').href } catch (e) { return raw } }
for (const raw of ['/users/42', '#/users/42', 'https://example.org/a', 'http://example.org/b', 'mailto:ana@example.org', 'other.html'])
  check('opens ' + raw, opens(raw, href(raw)), true)
for (const raw of ['javascript:alert(1)', 'JavaScript:alert(1)', ' javascript:alert(1)', 'data:text/html,<p>x</p>', 'vbscript:x', 'file:///etc/passwd', null])
  check('opens not ' + raw, opens(raw, href(raw)), false)

// hrefOf: a link of the hidden DOM has a route's address, a web address or a mail (a relative one too); a script, data
// or any other scheme has none, so that a screen reader can't follow it
const paths = hrefOf('', 'https://example.org/app/page'), hashes = hrefOf(null, 'https://example.org/app/')
check('href of a route', [paths('/users/42'), paths('/a b'), hashes('/users/42')], ['/users/42', '/a%20b', '#/users/42'])
for (const raw of ['https://example.org/a', 'http://example.org/b', 'mailto:ana@example.org', 'other.html', '#top'])
  check('href ' + raw, paths(raw), raw)
for (const raw of ['javascript:alert(1)', 'JavaScript:alert(1)', ' javascript:alert(1)', 'java\tscript:alert(1)', 'data:text/html,<p>x</p>',
  'vbscript:x', 'file:///etc/passwd', null, undefined])
  check('no href ' + raw, paths(raw), null)

// copied: what Copy puts in the clipboard: a route's address (its own, or the page's with the route after its #), an
// address of the web or a mail as it is
const copiedOf = (b, at) => new Function('base', 'location', [cut(/^const addressOf = .*$/m, 'addressOf'), cut(/^const WEB = .*$/m, 'WEB'),
  cut(/^const copied = .*$/m, 'copied')].join('\n') + '; return copied')(b, at)
const page = { origin: 'https://app.example', pathname: '/', search: '' }
check('copied routes', [copiedOf(null, page)('/users/42'), copiedOf('', page)('/users/42')], ['https://app.example/#/users/42', 'https://app.example/users/42'])
for (const raw of ['https://exemple.fr/a', 'http://exemple.fr', 'mailto:ana@exemple.fr'])
  check('copied ' + raw, copiedOf(null, page)(raw), raw)

// area (web/plus.js): a Tab that the IME lets through while it composes sends what it composes, once, then the key, whether the
// browser says that the composition ends or not; the IME's own keys (229) send nothing
const plus = fs.readFileSync(path.join(__dirname, '../../web/plus.js'), 'utf8')
const cutPlus = (re, name) => { const m = plus.match(re); if (!m) { console.log('FAILED: ' + name + ' not found'); process.exit(1) } return m[0] }
function composed(key, code, says) {
  const sent = [], on = {}
  const el = { style: {}, value: 'bb', selectionStart: 2, selectionEnd: 2, classList: { toggle: () => { } }, addEventListener: (n, f) => { on[n] = f },
    blur: () => { if (says) on.compositionend({}) }, focus: () => { }, setSelectionRange: () => { } }
  const area = new Function('tell', 'field', 'document', 'macKey', [cutPlus(/^function units.*$/m, 'units'), cutPlus(/^function points[\s\S]*?^\}$/m, 'points'), cutPlus(/^const KEYS = [\s\S]*?\}$/m, 'KEYS'),
    cutPlus(/^const HOW = .*$/m, 'HOW'), cutPlus(/^function keyOf[\s\S]*?^\}$/m, 'keyOf'), cutPlus(/^function selected[\s\S]*?^\}$/m, 'selected'), cutPlus(/^function area[\s\S]*?^\}$/m, 'area')].join('\n') + '; return area')(
    (...m) => sent.push(m[0] + ' ' + (m[0] === 'edit' ? m[2] + ' ' + m[6] : '')), (e, name) => name === 'Editor' ? true : undefined, { activeElement: null }, () => null)
  const ev = { key, keyCode: code, isComposing: true, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, stopPropagation: () => { }, preventDefault: () => sent.push('held') }
  area(el, [7, 'textarea', '', 'bb'], { event: k => sent.push('key ' + k.Key) })
  check('a text area shows no scrollbar of the browser', el.style.scrollbarWidth, 'none')
  on.compositionstart({}); el.value = 'bb\u00ea'; el.selectionStart = el.selectionEnd = 3
  on.keydown(ev)
  return sent
}
for (const says of [true, false]) for (const [key, code] of [['Tab', 9], ['Enter', 13]])
  check('composed then ' + key + ' ' + says, composed(key, code, says), ['edit bb\u00ea composed', 'held', 'key ' + key.toLowerCase()])
check('the IME\'s own key', composed('Tab', 229, false), [])
check('an arrow in what is composed', composed('ArrowLeft', 37, false), [])

// the focus that the page gives to a choice (web.Select, a <div role=combobox>) reaches it in the browser too: without a
// tabindex the browser left it where it was, and a screen reader said nothing; a field that one types in needs none
const glue = fs.readFileSync(path.join(__dirname, '../../web/ceres.js'), 'utf8')
const needsTab = new Function(glue.match(/^const FOCUSED = .*$/m)[0] + '\n' + glue.match(/^const needsTab = .*$/m)[0] + '\nreturn needsTab')()
check('what needs a tabindex', [['combobox', 'div'], ['combobox', 'input'], ['tree', 'div'], ['text', 'div'], ['button', 'button']].map(x => needsTab(...x)), [true, false, true, false, false])

console.log(bad ? 'FAILED' : 'ok ' + count)
process.exit(bad ? 1 : 0)
