// The glue of the controls of Ceres in a browser (src/web/plus.ce): only a page that has one of them loads it. It adds
// to the hidden DOM of web/ceres.js what their nodes say to a screen reader (aria-checked, aria-valuenow...), and a
// screen reader's click on one; a real <textarea> for web.TextArea, where the browser's typing, IME, dictation and
// paste happen; pictures drawn by the page's WebGL; files chosen or dropped, and sent to a Centauri app with their
// progress, resumed after a cut; the emoji of web.Emojis, fetched at the first ask. What happens comes to the page as
// [kind, node, ...] on the channel that Link gives, and wakes it.
import { more, TAGS, EXTRAS, macKey } from './ceres.js'

const tell = (...m) => { if (more.tell) more.tell(m) }
const textOf = b => typeof b === 'string' ? b : new TextDecoder().decode(b)

// The attributes that the controls' nodes give, by the field of the node: [attribute, its value from the field's].
const ARIA = { Checked: 'aria-checked', Disabled: 'aria-disabled', Now: 'aria-valuenow', Min: 'aria-valuemin', Max: 'aria-valuemax', Says: 'aria-valuetext',
  Desc: 'aria-description', Busy: 'aria-busy', Modal: 'aria-modal', Popup: 'aria-haspopup', Keys: 'aria-keyshortcuts', Multi: 'aria-multiselectable',
  Col: 'aria-colindex', Cols: 'aria-colcount', Sort: 'aria-sort', ReadOnly: 'aria-readonly', Required: 'aria-required', Orientation: 'aria-orientation',
  Live: 'aria-live', Current: 'aria-current', Pressed: 'aria-pressed', Auto: 'aria-autocomplete', Controls: 'aria-controls', Active: 'aria-activedescendant',
  RoleDesc: 'aria-roledescription', Lines: 'aria-multiline' }
// The roles whose element takes the focus (the page moves it there) and that a screen reader's click acts on.
const FOCUS = { checkbox: 1, figure: 1, switch: 1, radio: 1, slider: 1, document: 1, menuitem: 1, menuitemcheckbox: 1, menuitemradio: 1, menu: 1, dialog: 1, alertdialog: 1,
  grid: 1, gridcell: 1, row: 1, columnheader: 1, option: 1, listbox: 1, region: 1, group: 0 }
const ACTS = { checkbox: 1, switch: 1, radio: 1, menuitem: 1, menuitemcheckbox: 1, menuitemradio: 1, option: 1, gridcell: 1, columnheader: 1 }
const field = (e, name) => e[9] ? e[9][name] : undefined
// Cesia counts the letters of a text as code points, the browser as UTF-16 units (an emoji is one and two): a place in a
// text, from one count to the other.
function units(s, n) { let i = 0; while (n > 0 && i < s.length) { i += s.codePointAt(i) > 0xFFFF ? 2 : 1; n-- } return i }
function points(s, i) {
  let n = 0
  for (let j = 0; j < i && j < s.length; j++) { const c = s.charCodeAt(j); if (c >= 0xD800 && c <= 0xDBFF && j + 1 < s.length) j++; n++ }
  return n
}

// The keys a text area sends to the page, as web/ceres.js names them; the others type in it.
const KEYS = { Enter: 'enter', Escape: 'escape', Backspace: 'backspace', Tab: 'tab', Delete: 'delete', Home: 'home', End: 'end', PageUp: 'pageup',
  PageDown: 'pagedown', ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }
// An editor (web.Editor) takes more: Ctrl+U, E, K, D and /, Ctrl+Shift+S, and the menu key, which opens the menu of its
// blocks; while its node says SpaceKey (blocks selected whole, or one lifted by the keys), Space too, which lifts and
// drops.
function keyOf(ev, editor, space, ended, yields) {
  if (ev.isComposing && !ended || ev.keyCode === 229) return null
  let k = KEYS[ev.key] || (/^F\d\d?$/.test(ev.key) ? ev.key.toLowerCase() : null) || (editor && ev.key === 'ContextMenu' ? 'menu' : null)
  if (!k && space && ev.key === ' ' && !ev.ctrlKey && !ev.metaKey && !ev.altKey) k = 'space'
  const l = ev.key.length === 1 ? ev.key.toLowerCase() : ''
  const more = editor && ('uekd/'.includes(l) || l === 's' && ev.shiftKey)
  if (!k && yields && l === 'k' && (ev.ctrlKey || ev.metaKey) && !ev.altKey && !ev.shiftKey) k = l // the search of the app, from any field
  if (!k && l && (ev.ctrlKey || ev.metaKey) && !ev.altKey && ('azybi'.includes(l) || more)) k = l
  return k ? { Kind: 'key', Key: k, Ctrl: ev.ctrlKey || ev.metaKey, Alt: ev.altKey, Shift: ev.shiftKey } : null
}

// A node of the hidden DOM given to its element, after web/ceres.js wrote its role, name and place: the controls'
// attributes, a letter typed on a menu's item (to find an item), a screen reader's click, and a text area's text.
function put(el, e, o, host) {
  const role = e[1]
  el._id = e[0]
  if (role !== o[1]) {
    if (FOCUS[role]) el.tabIndex = -1
    if (ACTS[role] && !el._acts) { el._acts = true; el.addEventListener('click', ev => { if (ev.isTrusted && ev.detail === 0) tell('act', el._id) }) }
    if (role.startsWith('menu') && !el._types) {
      el._types = true
      el.addEventListener('keydown', ev => {
        // the letter of an item, which may give the focus to a text at once: the browser doesn't type it there too
        if (ev._typed) return // told by the item, which its menu holds
        ev._typed = true; if (ev.key.length === 1 && ev.key !== ' ' && !ev.ctrlKey && !ev.metaKey && !ev.altKey) { ev.preventDefault(); host.event({ Kind: 'text', Text: ev.key }) }
      })
    }
  }
  if (e[9] || o[9]) for (const f in ARIA) {
    const v = field(e, f)
    if (v !== field(o, f)) { if (v === undefined || v === null) el.removeAttribute(ARIA[f]); else el.setAttribute(ARIA[f], v) }
  }
  // a search box's list and its hits, and the rows of a tree, have ids, which its field's (or the tree's) aria-controls and aria-activedescendant name; the
  // field takes no suggestion of the browser's own; its status is told by its text, which a screen reader reads as it
  // changes (a live region, polite); one without words of its own is read by what it holds
  if (role === 'listbox' || role === 'option' || role === 'treeitem') { if (el.id !== 'ceres-' + e[0]) el.id = 'ceres-' + e[0] }
  if (role === 'combobox' && el.tagName === 'INPUT' && role !== o[1]) el.setAttribute('autocomplete', 'off')
  if (role === 'status' && (e[2] || o[2])) { el.removeAttribute('aria-label'); if (el.textContent !== (e[2] || '')) el.textContent = e[2] || '' }
  if (el.tagName === 'TEXTAREA') area(el, e, host)
  if (field(e, 'Grab') !== field(o, 'Grab')) grabbing(el, field(e, 'Grab'), host)
  // a link of a PDF (web/pdf.js): to another site it opens apart; one to a page of its document has no address, so
  // it is made a link that takes the focus here, and a screen reader's click on it is the page's
  if (field(e, 'Away') !== field(o, 'Away')) { if (field(e, 'Away')) { el.target = '_blank'; el.rel = 'noopener noreferrer' } else { el.removeAttribute('target'); el.removeAttribute('rel') } }
  if (e[8] && role === 'region') el.tabIndex = -1 // the page of a PDF that a screen reader went on to has the focus, at its start
  if (field(e, 'Jump') && !el._acts) { el._acts = true; el.setAttribute('role', 'link'); el.tabIndex = -1; el.addEventListener('click', ev => { if (ev.isTrusted && ev.detail === 0 && !el.target) tell('act', el._id) }) }
  // what the browser alone shows, a video's pictures or another site's frame, is in its node (web/media.js)
  const show = field(e, 'Show')
  if (show !== field(o, 'Show')) withMedia(m => m.Show(el, show ? JSON.parse(show) : null))
}
// ---- What a finger drags at once, where elsewhere it pans or is first held still (web/ceres.js): the nodes that say
// Grab, true, as the corners of what one cuts of a picture, or the parts of them it lists, [[x, y, w, h]]. The finger is the mouse from its press there, and nothing scrolls
// under it. The page is listened to only while it has one of them: a finger pans as fast as before in the others.
const grabs = new Set()
let finger = null // the pointer that drags one
function grabbing(el, on, host) {
  el._grab = on
  if (on) grabs.add(el); else grabs.delete(el)
  if (on && !grabs.host) {
    grabs.host = host
    addEventListener('touchstart', still, { capture: true, passive: false })
    for (const k of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) addEventListener(k, fingered, true)
  }
}
function grabbed(x, y) {
  for (const el of grabs) {
    if (!el.isConnected) { grabs.delete(el); continue }
    const r = el.getBoundingClientRect()
    if ((el._grab === true ? [[0, 0, r.width, r.height]] : el._grab).some(g => x >= r.left + g[0] && x < r.left + g[0] + g[2] && y >= r.top + g[1] && y < r.top + g[1] + g[3])) return true
  }
  if (!grabs.size && finger === null) {
    grabs.host = null
    removeEventListener('touchstart', still, { capture: true })
    for (const k of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) removeEventListener(k, fingered, true)
  }
  return false
}
function still(ev) { if (ev.touches.length === 1 && grabbed(ev.touches[0].clientX, ev.touches[0].clientY)) ev.preventDefault() }
function fingered(ev) {
  if (ev.pointerType !== 'touch') return
  const down = ev.type === 'pointerdown'
  if (down ? finger !== null || !grabbed(ev.clientX, ev.clientY) : ev.pointerId !== finger) return
  finger = down || ev.type === 'pointermove' ? ev.pointerId : null
  ev.stopImmediatePropagation()
  const c = more.canvas.getBoundingClientRect()
  grabs.host.event({ Kind: 'mouse', Action: down ? 'down' : finger === null ? 'up' : 'move', X: Math.floor(ev.clientX - c.left), Y: Math.floor(ev.clientY - c.top), Button: 1, Amount: 0, Touch: true })
}

// ---- Videos, sounds and frames: web/media.js, imported the first time the page has one.
let media = null
const withMedia = f => { media = media || import('./media.js'); media.then(f, () => { media = null }) }
export function Media(id, what, x, y) { const w = textOf(what), a = typeof x === 'number' ? x : textOf(x || ''), b = textOf(y || ''); withMedia(m => m.Act(id, w, a, b, tell)) }

// ---- PDFs: web/pdf.js, and pdf.js with it, imported the first time the page has one.
let pdfs = null
const forPdf = { tell, file: held, picture: (n, id, bm) => pics.set(n, { id, bm, tex: new Map() }) }
export function Pdf(id, what, x) { const w = textOf(what), a = textOf(x || ''); pdfs = pdfs || import('./pdf.js'); pdfs.then(m => m.Act(id, w, a, '', forPdf), () => { pdfs = null; tell('pdf', id, 'failed') }) }

// A text area: the whole text and its selection are the page's, kept here so that a screen reader reads them and the
// browser's IME writes at the right place; what the browser types or pastes goes back to the page whole, with the
// selection after it. The keys that move or edit go to the page, which does them as on every back-end.
function area(el, e, host) {
  if (!el._area) {
    el._area = true
    el.style.resize = 'none'
    el.style.scrollbarWidth = 'none' // the page draws its own where the text goes on; the browser's would show for letters a little taller than their line
    el.style.whiteSpace = 'pre-wrap'
    el.spellcheck = true
    // with the text the page last gave it, or that went to the page: a page that changed it since sees what was typed;
    // and how: 'typed', a letter of a key, 'composed', the end of a composition, or nothing for the rest (a deletion, a
    // correction, dictation). A page that already moved the focus takes a letter there, and leaves a composition here
    // and where: the selection before it, when it was where the page had put it. The keys and the clicks since may have moved
    // the page's caret, which this element is told a moment later: what is typed then is for that caret, and the page puts
    // it there; a caret that the browser moved by itself (handles, a screen reader) is the element's own word
    const before = () => {
      const a = el._at, same = a && el.selectionStart === a[0] && el.selectionEnd === a[1]
      el._from = same ? [points(el.value, a[0]), points(el.value, a[1])] : [null, null]
    }
    const sent = how => {
      tell('edit', el._id, el.value, points(el.value, el.selectionStart), points(el.value, el.selectionEnd), el._base, how, ...(el._from || [null, null]))
      el._base = el.value; el._at = [el.selectionStart, el.selectionEnd]; el._from = null
    }
    el.addEventListener('beforeinput', ev => { if (!ev.isComposing && !el._composing) before() })
    // an editor draws what an IME composes where it goes, underlined, before it is committed: it is told each change
    el.addEventListener('input', ev => {
      if (!ev.isComposing) sent(HOW[ev.inputType] || null)
      else if (el._editor) tell('compose', el._id, el.value, points(el.value, el.selectionStart), points(el.value, el.selectionEnd), el._base, null, ...(el._from || [null, null]))
    })
    // while an IME composes, the frames that come (an editor draws the composition) leave its text and selection alone
    el.addEventListener('compositionstart', () => { before(); el._composing = true })
    // an editor's copy and cut put its own three forms on the clipboard (plain text, HTML, its document as JSON), and
    // what is pasted goes to it whole, files with it, for it to read the best form
    const put = ev => { const c = el._clip; ev.preventDefault(); ev.clipboardData.setData('text/plain', c[0]); ev.clipboardData.setData('text/html', c[1]); ev.clipboardData.setData('application/x-ceres-doc', c[2]) }
    el.addEventListener('copy', ev => { if (el._editor && el._clip) put(ev) })
    el.addEventListener('cut', ev => { if (el._editor && el._clip) { put(ev); tell('cut', el._id) } })
    el.addEventListener('paste', ev => {
      if (!el._editor) return
      ev.preventDefault()
      pasted(el._id, ev.clipboardData)
    })
    const end = () => { if (el._composing) { el._composing = false; sent('composed') } }
    el.addEventListener('compositionend', end)
    el.addEventListener('keydown', ev => {
      ev.stopPropagation()
      if (host.yielded && host.yielded(ev, true)) return
      // a plain area: the keys of a Mac that move by words and to the ends (an editor has its own)
      // a Tab or an Enter that the IME lets through (its own are 229) ends what it composes: its text goes to the page
      // before the key. The browser would leave the element without a word, that text and what is typed next lost
      const ends = ev.isComposing && ev.keyCode !== 229 && (ev.key === 'Tab' || ev.key === 'Enter')
      if (ends) { el.blur(); end(); el.focus() }
      const own = el._editor || ev.isComposing || ev.keyCode === 229 ? null : macKey(KEYS[ev.key] || (ev.key.length === 1 ? ev.key.toLowerCase() : null), ev)
      const k = own || keyOf(ev, el._editor, el._space, ends, host.yielded && host.yielded.on)
      if (k) { ev.preventDefault(); host.event(k) }
    })
    // the focus that the page gives (a click on the area, its focus option) comes after the frame that says where its
    // caret is: the element takes that selection with it, so that what is typed next goes there
    el.addEventListener('focus', () => selected(el))
  }
  el._editor = field(e, 'Editor') === true
  el._space = field(e, 'SpaceKey') === true
  el._clip = field(e, 'Clip')
  const v = e[3] === null || e[3] === undefined ? '' : String(e[3])
  const font = field(e, 'Font')
  if (!el._composing) {
    if (el.value !== v) el.value = v
    el._base = v
    el._sel = field(e, 'Sel')
    if (document.activeElement === el) selected(el)
  }
  if (font && el._font !== font.join()) {
    el._font = font.join()
    // its padding inside its box, which is the area's own: the letters where the page draws them
    Object.assign(el.style, { fontSize: font[0] + 'px', lineHeight: font[1] + 'px', padding: font[2] + 'px ' + font[3] + 'px', fontFamily: font[4] || 'sans-serif', boxSizing: 'border-box' })
  }
  // an area drawn in runs (bold, italic...): the browser's own selection, in one face, would not sit on the letters
  // that the page draws in theirs, with its own selection under them; it doesn't show
  const runs = field(e, 'Runs') === true
  if (el._runs !== runs) { el._runs = runs; if (runs) unselectable(); el.classList.toggle('ceres-runs', runs) }
}
// The rule that hides the browser's selection in the text areas drawn in runs, once: a sheet made in script, which a
// Content-Security-Policy that allows no inline style still lets in (as CSSOM, not markup).
let unselected = null
function unselectable() {
  if (unselected || !document.adoptedStyleSheets) return
  unselected = new CSSStyleSheet()
  unselected.replaceSync('textarea.ceres-runs::selection { color: transparent; background: transparent }')
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, unselected]
}
// A text area's element given the selection that the page last gave it.
function selected(el) {
  const sel = el._sel
  if (!sel) return
  const a = units(el.value, sel[0]), b = units(el.value, sel[1])
  if (el.selectionStart !== a || el.selectionEnd !== b) el.setSelectionRange(a, b)
  el._at = [a, b]
}
// What a clipboard holds, given to the page for the node id; 0, no field had the browser's focus yet: the page's has it.
const pasted = (id, c) => tell('paste', id, c.getData('text/plain'), c.getData('text/html'), c.getData('application/x-ceres-doc'), listed(c.files))
more.pasted = c => pasted(0, c)
// How a text area was changed, by the browser's name for it: a letter typed or a paste, for where the focus and the
// caret are; the letter before the caret taken away.
const HOW = { insertText: 'typed', insertFromPaste: 'typed', deleteContentBackward: 'erased' }

// ---- Pictures: each a texture, drawn by op 10 of the draw list [10, x, y, w, h, n, radius, alpha] in the WebGL of the
// painter that draws it (the page's, or the one of a scroller's tiles), at its place among the other items; n is the
// picture's number, which Load gave. Op 19 is a 10 with the part of the picture shown after it, its left, top, right
// and bottom as fractions of the picture (web.Image's crop and at).
const pics = new Map() // n -> {id, bm, tex: Map(gl -> texture), url, file} once loaded; bm, its pixels, let go once they are in a texture;
// file, its bytes, kept while it is shown smaller than it is, for a larger one of it
const kits = new Map() // gl -> the program that draws pictures in it
const VS = `#version 300 es
in vec2 p; in vec2 t; uniform vec2 s; out vec2 vt; out vec2 vp;
void main() { vt = t; vp = p; gl_Position = vec4(p.x / s.x * 2.0 - 1.0, 1.0 - p.y / s.y * 2.0, 0.0, 1.0); }`
const FS = `#version 300 es
precision mediump float;
in vec2 vt; in vec2 vp; uniform sampler2D a; uniform vec4 b; uniform vec2 r; out vec4 o;
void main() {
  vec2 q = abs(vp - b.xy) - b.zw + r.x;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r.x;
  vec4 c = texture(a, vt);
  o = vec4(c.rgb, c.a * r.y * clamp(0.5 - d, 0.0, 1.0));
}`
function setup(gl) {
  const prog = gl.createProgram()
  for (const [kind, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const sh = gl.createShader(kind); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh)
  }
  gl.linkProgram(prog)
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao)
  const vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
  for (const [name, at] of [['p', 0], ['t', 2]]) {
    const l = gl.getAttribLocation(prog, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 16, at * 4)
  }
  gl.bindVertexArray(null)
  const kit = { prog, vao, vbo, uS: gl.getUniformLocation(prog, 's'), uB: gl.getUniformLocation(prog, 'b'), uR: gl.getUniformLocation(prog, 'r') }
  kits.set(gl, kit)
  return kit
}
// The texture of a picture in a painter's WebGL, made the first time it draws it; null when its pixels are gone, the
// picture having been drawn by another painter only: the page then asks for it again.
function texture(pic, n, gl) {
  let tex = pic.tex.get(gl)
  if (tex || !pic.bm) { if (!tex && !pic.lost) { pic.lost = true; tell('again', pic.id, n) } return tex || null }
  if (Math.max(pic.bm.width, pic.bm.height) > gl.getParameter(gl.MAX_TEXTURE_SIZE)) throw new Error('large')
  tex = gl.createTexture()
  pic.tex.set(gl, tex)
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic.bm)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  setTimeout(() => { if (pic.bm) { pic.bm.close(); pic.bm = null } }, 1000)
  return tex
}
function draw(f, k, dx, dy, k0, k1, k2, k3, gl, width, height, dpr) {
  const part = f[k] === 19, next = k + (part ? 12 : 8), n = f[k + 5], pic = pics.get(n)
  const x = f[k + 1] + dx, y = f[k + 2] + dy, w = f[k + 3], h = f[k + 4]
  if (pic && x < width && y < height && x + w > 0 && y + h > 0) {
    const was = gl.getParameter(gl.CURRENT_PROGRAM), before = gl.getParameter(gl.TEXTURE_BINDING_2D), buf = gl.getParameter(gl.ARRAY_BUFFER_BINDING)
    // whatever a picture throws here, the rest of the page is drawn: it is let go, and its widget told that it can't be shown
    try {
      const kit = kits.get(gl) || setup(gl), tex = texture(pic, n, gl)
      if (tex) {
        const [a, b, c, d] = part ? [f[k + 8], f[k + 9], f[k + 10], f[k + 11]] : [0, 0, 1, 1]
        gl.useProgram(kit.prog)
        gl.bindVertexArray(kit.vao)
        gl.bindBuffer(gl.ARRAY_BUFFER, kit.vbo)
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([x, y, a, b, x + w, y, c, b, x + w, y + h, c, d, x, y, a, b, x + w, y + h, c, d, x, y + h, a, d]), gl.STREAM_DRAW)
        gl.uniform2f(kit.uS, width, height)
        gl.uniform4f(kit.uB, x + w / 2, y + h / 2, w / 2, h / 2)
        gl.uniform2f(kit.uR, f[k + 6], f[k + 7] / 255)
        gl.bindTexture(gl.TEXTURE_2D, tex)
        if (k0 > -1e8) { gl.enable(gl.SCISSOR_TEST); gl.scissor(k0, k1, k2, k3) }
        gl.drawArrays(gl.TRIANGLES, 0, 6)
      }
    } catch (e) {
      Drop(n)
      if (pic.url !== undefined) tell('failed', pic.id, n)
    }
    gl.disable(gl.SCISSOR_TEST)
    gl.bindVertexArray(null)
    gl.useProgram(was); gl.bindTexture(gl.TEXTURE_2D, before); gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  }
  return next
}

// The address that fills w css pixels at the screen's density, among a Centauri picture's sources (JSON of {Src, Srcset,
// Sources: [{Type, Srcset}]}): the first format (AVIF, then WebP, which every browser of WebGL2 reads), the smallest
// width that is enough, else the widest.
function chosen(p, w) {
  const set = (p.Sources && p.Sources.length ? p.Sources[0].Srcset : p.Srcset) || ''
  const want = w * (window.devicePixelRatio || 1)
  const all = set.split(',').map(x => x.trim().split(/\s+/)).filter(x => x[0]).map(x => [x[0], parseInt(x[1]) || 0]).sort((a, b) => a[1] - b[1])
  if (!all.length) return p.Src
  return (all.find(x => x[1] >= want) || all[all.length - 1])[0]
}
// What a picture may ask of the browser, whatever its file says: MOST pixels decoded at once, those of 440 MB, the photos of
// 108 million pixels among them, one larger refused and the others waiting their turn; a JPEG of more than LARGE is
// decoded smaller where the browser can, up to HUGE; then BOX pixels and SIDE a side kept of each, as large as a screen may need.
const MOST = 110e6, LARGE = 25e6, HUGE = 260e6, BOX = 16e6, SIDE = 8192
let busy = 0
const line = []
const next = () => { while (line.length && (busy === 0 || busy + line[0][0] <= MOST)) { const [n, go] = line.shift(); busy += n; go(() => { busy -= n; next() }) } }
const turn = n => new Promise(go => { line.push([n, go]); next() }) // gives the function to call once done
// The size that the head of a picture's file says, [width, height], read before anything is decoded, and for a JPEG how it is
// written, "rows" or "passes"; null for a file of another kind than PNG, JPEG, GIF, WebP, BMP and AVIF. It may lie: found.
function sized(b) {
  const v = new DataView(b), at = (i, s) => { for (let k = 0; k < s.length; k++) if (v.getUint8(i + k) !== s.charCodeAt(k)) return false; return true }
  try {
    if (at(1, 'PNG')) return [v.getUint32(16), v.getUint32(20)]
    if (at(0, 'GIF8')) return [v.getUint16(6, true), v.getUint16(8, true)]
    if (at(0, 'BM')) return v.getUint32(14, true) === 12 ? [v.getUint16(18, true), v.getUint16(20, true)] : [Math.abs(v.getInt32(18, true)), Math.abs(v.getInt32(22, true))]
    if (at(0, 'RIFF') && at(8, 'WEBP')) {
      if (at(12, 'VP8X')) return [(v.getUint32(24, true) & 0xffffff) + 1, (v.getUint32(26, true) >>> 8) + 1]
      if (at(12, 'VP8L')) { const n = v.getUint32(21, true); return [(n & 0x3fff) + 1, (n >>> 14 & 0x3fff) + 1] }
      return [v.getUint16(26, true) & 0x3fff, v.getUint16(28, true) & 0x3fff]
    }
    if (v.getUint16(0) === 0xffd8) for (let i = 2; ;) {
      const m = v.getUint16(i)
      if (m >= 0xffc0 && m <= 0xffcf && m !== 0xffc4 && m !== 0xffc8 && m !== 0xffcc) return [v.getUint16(i + 7), v.getUint16(i + 5), m === 0xffc0 || m === 0xffc1 ? 'rows' : 'passes']
      i += m === 0xffff ? 1 : 2 + v.getUint16(i + 2)
    }
    if (at(4, 'ftyp')) { // the largest of what it holds: the picture, its tiles, its alpha
      let best = null
      for (let i = 8; i < Math.min(b.byteLength - 16, 65536); i++) if (at(i, 'ispe')) { const w = v.getUint32(i + 8), h = v.getUint32(i + 12); if (!best || w * h > best[0] * best[1]) best = [w, h] }
      return best
    }
  } catch (e) { }
  return null
}
// The size that the browser itself finds in the file b, before it decodes it: [width, height], a photo turned as it shows.
async function found(b) {
  const url = URL.createObjectURL(b), img = new Image()
  try { return await new Promise((ok, no) => { img.onload = () => ok([img.naturalWidth, img.naturalHeight]); img.onerror = no; img.src = url }) } finally { URL.revokeObjectURL(url) }
}
// The bytes that the frames of an AVIF may take while it is decoded, by what each one's own first lines say (AV1, 5.5): its
// head may say small a picture made of large ones, and the browser believes the head until they are decoded. Counted:
// each of its pictures (tiles, alpha) and the first of each of its films, at the most that its profile takes a pixel.
function framed(b) {
  const v = new DataView(b), end = b.byteLength, u = (i, n) => { let k = 0; while (n--) k = k * 256 + v.getUint8(i++); return k }
  const boxes = (i, to, see) => {
    while (i + 8 <= to) {
      let n = u(i, 4), at = i + 8
      if (n === 1) { n = u(at, 8); at += 8 } else if (n === 0) n = to - i
      if (n < at - i || i + n > to) throw new Error('box')
      see(String.fromCharCode(...new Uint8Array(b, i + 4, 4)), at, i + n)
      i += n
    }
  }
  let sum = 0, steps = 0
  // the units of a frame, from i to to in the bytes d: a sequence header (1) says the size
  const units = (d, i, to) => {
    for (; i < to; ) {
      if (++steps > 1e5) throw new Error('units')
      const head = d[i++]
      if (head & 4) i++
      let n = to - i
      if (head & 2) { n = 0; for (let k = 0; ; k++) { const c = d[i++]; n += (c & 127) * 2 ** (7 * k); if (!(c & 128)) break } }
      if ((head >> 3 & 15) === 1) sum += sequence(d, i)
      i += n
    }
  }
  const sequence = (d, i) => {
    let at = i * 8
    const bits = n => { let k = 0; while (n--) { k = k * 2 + (d[at >> 3] >> (7 - (at & 7)) & 1); at++ } return k }
    const profile = bits(3)
    bits(1)
    if (bits(1)) bits(5)
    else {
      let model = 0, delay = 0
      if (bits(1)) { // how long each lasts
        bits(64)
        if (bits(1)) { let z = 0; while (z < 32 && !bits(1)) z++; bits(z) }
        if (bits(1)) { model = bits(5) + 1; bits(42) }
      }
      delay = bits(1)
      for (let k = bits(5); k >= 0; k--) { bits(12); if (bits(5) > 7) bits(1); if (model && bits(1)) bits(2 * model + 1); if (delay && bits(1)) bits(4) }
    }
    const w = bits(4) + 1, h = bits(4) + 1
    return (bits(w) + 1) * (bits(h) + 1) * (profile ? 6 : 3)
  }
  const film = (at, to) => { // the first picture of a film: where its first part begins, and its length
    let first = 0, long = 0
    boxes(at, to, (kind, i) => {
      if (kind === 'stco' && u(i + 4, 4)) first = u(i + 8, 4)
      if (kind === 'co64' && u(i + 4, 4)) first = u(i + 8, 8)
      if (kind === 'stsz') long = u(i + 4, 4) || (u(i + 8, 4) ? u(i + 12, 4) : 0)
    })
    if (first && long) units(new Uint8Array(b), first, Math.min(end, first + long))
  }
  const still = (at, to) => { // the pictures of a file: which are AV1, and the parts that hold each
    const av1 = new Set(), all = []
    let data = 0, read = 0
    boxes(at + 4, to, (kind, i, last) => {
      if (kind === 'idat') data = i
      if (kind === 'iinf') boxes(i + (v.getUint8(i) ? 8 : 6), last, (k, j) => { const wide = v.getUint8(j) > 2 ? 4 : 2; if (k === 'infe' && u(j + 6 + wide, 4) === 0x61763031) av1.add(u(j + 4, wide)) })
      if (kind !== 'iloc') return
      const kind1 = v.getUint8(i), sizes = u(i + 4, 2), wide = kind1 < 2 ? 2 : 4, take = n => { const k = u(i, n); i += n; return k }
      i += 6
      for (let n = take(wide); n > 0; n--) {
        const id = take(wide), way = kind1 ? take(2) & 15 : 0
        i += 2
        const base = take(sizes >> 4 & 15), parts = []
        for (let k = take(2); k > 0; k--) { if (++steps > 1e5) throw new Error('parts'); if (kind1) i += sizes & 15; const from = base + take(sizes >> 12); parts.push([from, take(sizes >> 8 & 15)]) }
        all.push([id, way, parts])
      }
    })
    for (const [id, way, parts] of all) if (av1.has(id)) {
      const from = parts.map(([i, n]) => { i += way ? data : 0; return new Uint8Array(b, i, n || end - i) })
      let d = from[0]
      if (from.length > 1) { // one in several parts, as those of a film are
        const n = from.reduce((a, x) => a + x.length, 0)
        if ((read += n) > 2 * end) throw new Error('parts')
        d = new Uint8Array(n)
        let k = 0
        for (const x of from) { d.set(x, k); k += x.length }
      }
      if (d) units(d, 0, d.length)
    }
  }
  const inside = (kind, i, to) => { if (kind === 'meta') still(i, to); else if (kind === 'stbl') film(i, to); else if (/^(moov|trak|mdia|minf)$/.test(kind)) boxes(i, to, inside) }
  boxes(0, end, inside)
  return sum
}
// The picture that an <img> makes of an address of the page's own (blob:, data:): no script of an SVG runs in it, and
// nothing that it names is fetched.
async function pictured(url) { const img = new Image(); img.src = url; await img.decode(); return img }
// Is the file b an SVG: by its type, or by what it holds, whatever its type says? No other picture begins with "<".
// head: the file's first bytes.
const isSvg = (b, head) => b.type.startsWith('image/svg') || /^\s*</.test(new TextDecoder().decode(new Uint8Array(head, 0, Math.min(256, head.byteLength))))
// The picture of the file b, decoded: {full, w, h}, w and h its own size, that of full or, for an SVG and a very large
// photo, not that of what was kept of it. One that asks for too much, and one that a page can't draw, is an error; an
// SVG too, unless the app vouches for it (svg): it is a program, and nothing says how long one takes to draw.
async function decoded(b, all, w, h, svg) {
  const head = await b.slice(0, 1 << 20).arrayBuffer()
  if (!isSvg(b, head)) {
    // the larger of what its head says and of what the browser finds: a head may lie
    const own = sized(head), [fw, fh] = await found(b), real = fw * fh, size = Math.max(real, own ? own[0] * own[1] : 0)
    if (own && own[2] && size > LARGE && own[0] * own[1] === real) { const less = await reduced(b, own, all, w, h).catch(() => null); if (less) return less }
    if (!(size <= MOST)) throw new Error('large')
    if (new TextDecoder().decode(head.slice(4, 8)) === 'ftyp' && framed(await b.arrayBuffer()) > 6 * MOST) throw new Error('large')
    const done = await turn(size)
    try { const full = await createImageBitmap(b, all); return { full, w: full.width, h: full.height } } finally { done() }
  }
  if (!svg) throw new Error('svg')
  const file = b.type.startsWith('image/svg') ? b : new Blob([b], { type: 'image/svg+xml' }), url = URL.createObjectURL(file)
  try {
    const drawn = async img => {
      // its own size, or one of its box's when it has none; drawn as large as its box asks of the screen, 4096 a side at most
      const fw = img.naturalWidth || Math.round(w) || 300, fh = img.naturalHeight || Math.round(h) || 150
      const k = Math.min(4096 / Math.max(fw, fh), Math.max(w / fw, h / fh, 1 / Math.max(fw, fh)) * (window.devicePixelRatio || 1))
      const c = new OffscreenCanvas(Math.max(1, Math.round(fw * k)), Math.max(1, Math.round(fh * k))), g = c.getContext('2d', { willReadFrequently: true })
      g.drawImage(img, 0, 0, c.width, c.height)
      g.getImageData(0, 0, 1, 1) // throws when the browser keeps what was drawn from the page: no texture could be made of it
      return { full: await createImageBitmap(c, all), w: fw, h: fh }
    }
    // Chrome keeps from the page an SVG that holds HTML (<foreignObject>, the texts of draw.io) when it comes by a blob:, not by a data:
    try { return await drawn(await pictured(url)) } catch (e) {
      if (e.name !== 'SecurityError') throw e
      return await drawn(await pictured(await new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(file) })))
    }
  } finally { URL.revokeObjectURL(url) }
}
// A large JPEG, own its size and how it is written, decoded at some eighths of its size, which its format allows without
// ever holding it whole: 108 million pixels take some 60 MB, not 430. As many eighths as its box asks, BOX pixels at most.
// null where the browser can't (ImageDecoder, in a page in https).
async function reduced(b, [ow, oh, written], all, w, h) {
  // one written in several passes (progressive) is held whole by the decoder, whatever is kept of it
  if (!window.ImageDecoder || ow * oh > (written === 'passes' ? MOST : HUGE)) return null
  const want = Math.max(w / Math.min(ow, oh), h / Math.min(ow, oh)) * (window.devicePixelRatio || 1) // turned or not, it covers its box
  let n = Math.max(1, Math.min(8, Math.ceil(want * 8)))
  while (n > 1 && ow * oh * n * n / 64 > BOX) n--
  const done = await turn(written === 'passes' ? ow * oh : ow * oh * n * n / 64)
  const d = new ImageDecoder({ data: b.stream(), type: 'image/jpeg', desiredWidth: Math.ceil(ow * n / 8), desiredHeight: Math.ceil(oh * n / 8) })
  try {
    const { image } = await d.decode()
    try {
      if (image.rotation === undefined) return null // a browser that wouldn't turn a photo taken upright
      const full = await createImageBitmap(image, all), side = image.rotation % 180 !== 0
      return { full, w: side ? oh : ow, h: side ? ow : oh }
    } finally { image.close() }
  } finally { d.close(); done() }
}
function held(url) { const f = files.get(Number(url.slice(5))); return f ? Promise.resolve(f) : Promise.reject(new Error('gone')) }
// Loads the picture src (an address, or a Centauri picture's JSON) as number n, for the node id, at w by h css pixels:
// the browser decodes and scales it off the page's thread, cut to the box's proportions for fit "cover", whole for
// "contain" (in the box) and "whole" (over it: the page draws a part of it). An SVG only when svg is 1. Tells ['loaded', id, n, width, height] with
// its own size, or ['failed', id, n]. An address "file:12" is the file 12 that the page has (files below).
const coming = new Map() // n -> what stops it, for the pictures on their way
export function Load(id, n, src, w, h, fit, svg) {
  const stop = new AbortController()
  coming.set(n, stop)
  loaded(id, n, textOf(src), w, h, textOf(fit || ''), stop.signal, svg === 1).then(pic => {
    if (stop.signal.aborted) { pic.bm.close(); return } // dropped as it came
    pics.set(n, pic); tell('loaded', id, n, pic.w, pic.h)
  }).catch(() => { if (!stop.signal.aborted) tell('failed', id, n) }).finally(() => { if (coming.get(n) === stop) coming.delete(n) })
}
async function loaded(id, n, s, w, h, how, signal, svg) {
  const dpr = window.devicePixelRatio || 1, all = { premultiplyAlpha: 'none' }
  const url = s.startsWith('{') ? chosen(JSON.parse(s), w) : s
  // the same picture of the same node asked larger (its box grew, a part of it is shown): the file is here already
  let file = null
  for (const p of pics.values()) if (p.id === id && p.url === url && p.file) file = p.file
  if (!file && url.startsWith('file:')) file = await held(url)
  if (!file) { const r = await fetch(url, { credentials: 'same-origin', signal }); if (!r.ok) throw new Error(r.status); file = await r.blob() }
  signal.throwIfAborted()
  const { full, w: ow, h: oh } = await decoded(file, all, w, h, svg)
  try {
    signal.throwIfAborted()
    const fw = full.width, fh = full.height
    let sx = 0, sy = 0, sw = fw, sh = fh
    if (how !== 'contain' && how !== 'whole' && w > 0 && h > 0) { const k = Math.min(fw / w, fh / h); sw = Math.max(1, Math.round(w * k)); sh = Math.max(1, Math.round(h * k)); sx = (fw - sw) >> 1; sy = (fh - sh) >> 1 }
    const k = how === 'contain' ? Math.min(w / fw, h / fh) : how === 'whole' ? Math.max(w / fw, h / fh) : w / Math.max(1, sw)
    const z = Math.min(1, k * dpr, SIDE / sw, SIDE / sh, Math.sqrt(BOX / (sw * sh)))
    const rw = Math.max(1, Math.round(sw * z)), rh = Math.max(1, Math.round(sh * z)), smaller = rw < sw || rh < sh
    const bm = await createImageBitmap(full, sx, sy, sw, sh, smaller ? { ...all, resizeWidth: rw, resizeHeight: rh, resizeQuality: 'high' } : all)
    return { id, bm, tex: new Map(), url, file: smaller || ow > fw || svg ? file : null, w: ow, h: oh }
  } finally { full.close() }
}
// Forgets the picture n, on its way too: its textures leave the GPU's memory.
export function Drop(n) {
  const p = pics.get(n), stop = coming.get(n)
  if (stop) stop.abort()
  if (p) { for (const [gl, tex] of p.tex) gl.deleteTexture(tex); if (p.bm) p.bm.close(); p.bm = null; pics.delete(n) }
}

// ---- Files: those chosen in the browser's dialog or dropped on the page, kept here by their number; the page has
// their names, sizes and types, and sends them with Send.
const files = new Map()
let fileCount = 0
const listed = list => Array.from(list).map(f => { const n = ++fileCount; files.set(n, f); return [n, f.name, f.size, f.type || 'application/octet-stream'] })
// The file n itself, for another script of the page (to keep it in the browser's storage), and a file of its own given to the page, as [n, name, size, type].
export const FileOf = n => files.get(n)
export const FileIn = f => listed([f])[0]
// Opens the browser's dialog of files for the node id: accept as an <input type=file> takes it, multiple or one; tells
// ['files', id, [[n, name, size, type]...]].
export function Choose(id, accept, multiple) {
  const input = document.createElement('input')
  input.type = 'file'
  if (accept) input.accept = textOf(accept)
  input.multiple = !!multiple
  input.addEventListener('change', () => { if (input.files.length) tell('files', id, listed(input.files)) })
  input.click()
}
// The picture of the file n cut to the square of its middle, side pixels at most, as a new file of its own (WebP, or PNG where the browser
// writes no WebP), n forgotten; tells ['squared', id, n, [[n, name, size, type]]], or [] in its place when it is no picture.
export function Square(id, n, side) { void squared(id, n, side) }
async function squared(id, n, side) {
  let out = []
  try {
    const f = files.get(n), { full } = await decoded(f, {}, side, side, false)
    try {
      const s = Math.min(full.width, full.height), to = Math.max(1, Math.min(side, s)), c = new OffscreenCanvas(to, to)
      const cut = await createImageBitmap(full, (full.width - s) >> 1, (full.height - s) >> 1, s, s, { resizeWidth: to, resizeHeight: to, resizeQuality: 'high' })
      c.getContext('2d').drawImage(cut, 0, 0); cut.close()
      const b = await c.convertToBlob({ type: 'image/webp', quality: 0.92 })
      out = listed([new File([b], f.name.replace(/\.[^.]*$/, '') + (b.type === 'image/webp' ? '.webp' : '.png'), { type: b.type })])
    } finally { full.close() }
  } catch (e) { }
  files.delete(n)
  tell('squared', id, n, out)
}
// Files dragged over the page and dropped there. Its container is listened to: the canvas lets the mouse through to the scrollers under it, which have
// what is under the mouse, and a browser opens by itself a file dropped where nobody listens.
let over = null
function drops(canvas) {
  const box = canvas.parentNode
  const at = ev => { const r = canvas.getBoundingClientRect(); return [Math.floor(ev.clientX - r.left), Math.floor(ev.clientY - r.top)] }
  const has = ev => ev.dataTransfer && Array.from(ev.dataTransfer.types || []).includes('Files')
  // the media types of what is dragged, all a browser says of files before they are dropped
  const kinds = ev => Array.from(ev.dataTransfer.items || []).filter(i => i.kind === 'file').map(i => i.type)
  box.addEventListener('dragover', ev => { if (has(ev)) { ev.preventDefault(); ev.dataTransfer.dropEffect = 'copy'; const p = at(ev); if (!over || over[0] !== p[0] || over[1] !== p[1]) { over = p; tell('over', 0, p[0], p[1], kinds(ev)) } } })
  box.addEventListener('dragleave', ev => { if (ev.relatedTarget && box.contains(ev.relatedTarget)) return; over = null; tell('over', 0, -1, -1) })
  box.addEventListener('drop', ev => { if (has(ev)) { ev.preventDefault(); over = null; const p = at(ev); tell('dropped', 0, p[0], p[1], listed(ev.dataTransfer.files)) } })
}
// Sends the file n to url as a Centauri app's upload takes it (api.Upload): POST, its bytes from the offset that the
// app holds, with an Idempotency-Key, its length and its offset; a cut, a 5xx or a 429 waits (full jitter, a quarter
// of a second up to 8), asks HEAD how far the app got, and sends the rest. Tells ['progress', id, n, sent, total] as it
// goes, ['cut', id, n, offset] once the network is lost or the app says to wait, then ['done', id, n, status, body] or
// ['failed', id, n, status, why]. The network back, or Retry(n), tries again at once.
const sending = new Map() // n -> {xhr, stop}
export function Send(id, n, url, headers) {
  const f = files.get(n)
  if (!f) { tell('failed', id, n, 0, 'gone'); return }
  const u = textOf(url), key = crypto.randomUUID(), hs = JSON.parse(textOf(headers) || '[]')
  let offset = 0, bound = 0.25, tries = 0
  const job = { stop: false, xhr: null, timer: 0 }
  sending.set(n, job)
  const header = (x, name) => { const v = x.getResponseHeader(name); return v === null ? null : Number(v) }
  const again = () => {
    if (job.stop) return
    // a try while the browser knows it has no network isn't one of the app's failures
    if (navigator.onLine !== false && ++tries > 30) { sending.delete(n); tell('failed', id, n, 0, 'tries'); return }
    bound = Math.min(8, bound * 2)
    tell('cut', id, n, offset)
    const next = () => {
      job.timer = 0
      const h = new XMLHttpRequest()
      h.open('HEAD', u)
      for (const [k, v] of hs) h.setRequestHeader(k, v)
      h.setRequestHeader('Idempotency-Key', key)
      h.onloadend = () => { const at = header(h, 'Upload-Offset'); if (at !== null && at >= 0) offset = at; go() }
      job.xhr = h
      h.send()
    }
    job.now = () => { if (job.timer) { clearTimeout(job.timer); next() } }
    job.timer = setTimeout(next, Math.random() * bound * 1000)
  }
  const go = () => {
    if (job.stop) return
    const x = new XMLHttpRequest()
    job.xhr = x
    x.open('POST', u)
    for (const [k, v] of hs) x.setRequestHeader(k, v)
    x.setRequestHeader('Idempotency-Key', key)
    if (!hs.some(([k]) => k.toLowerCase() === 'content-type')) x.setRequestHeader('Content-Type', f.type || 'application/octet-stream')
    x.setRequestHeader('Upload-Length', String(f.size))
    x.setRequestHeader('Upload-Offset', String(offset))
    const from = offset
    x.upload.onprogress = ev => tell('progress', id, n, from + ev.loaded, f.size)
    x.onload = () => {
      const s = x.status, at = header(x, 'Upload-Offset')
      if (s >= 200 && s < 300) { sending.delete(n); tell('done', id, n, s, x.responseText); return }
      if (s === 409 && at !== null) { offset = at; go(); return }
      if (s >= 500 || s === 429 || s === 409 || (s === 400 && at !== null)) { again(); return }
      sending.delete(n); tell('failed', id, n, s, x.responseText.slice(0, 500))
    }
    x.onerror = again
    x.send(f.slice(offset))
  }
  go()
}
// Sends the file n again now, when it waits after a cut; every one as the network comes back.
export function Retry(n) { const j = sending.get(n); if (j && j.now) j.now() }
addEventListener('online', () => { for (const j of sending.values()) if (j.now) j.now() })
// Stops sending the file n; the app forgets what it got of it after its own time.
export function Cancel(n) { const j = sending.get(n); if (j) { j.stop = true; clearTimeout(j.timer); if (j.xhr) j.xhr.abort(); sending.delete(n) } }
// Forgets the file n.
export function Forget(n) { Cancel(n); files.delete(n) }

// ---- The emoji of web.Emojis: a file for each language, web/emoji-en.js and web/emoji-fr.js, which the build puts
// beside this file, each imported the first time the page asks for its language, so that a page that never asks
// fetches neither. Emojis(lang) gives the text of its Data once it came, less what the system can't draw, false when it can't come, null meanwhile; the
// page is told when it comes (['emojis', 0, lang]), and asks again.
const emojis = {}
// The text of Data without the newest emoji (the 4 of their line) that this system has no picture of: one is drawn in
// colours, in the place of one emoji; what has no picture is a box, or its parts side by side.
function drawable(data) {
  const c = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!c) return data
  c.canvas.width = c.canvas.height = 32
  c.font = '20px sans-serif'
  c.textBaseline = 'top'
  const one = c.measureText('😀').width
  const drawn = e => {
    if (c.measureText(e).width > one * 1.4) return false
    c.clearRect(0, 0, 32, 32)
    c.fillText(e, 2, 4)
    const d = c.getImageData(0, 0, 32, 32).data
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 40 && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) > 24) return true
    return false
  }
  return data.split('\n').filter(l => { const f = l.split('\t'); return f[3] !== '4' || drawn(f[0]) }).join('\n')
}
export function Emojis(lang) {
  const l = textOf(lang) === 'fr' ? 'fr' : 'en'
  const had = emojis[l]
  if (had) return had.data !== undefined ? had.data : had.failed ? false : null
  const got = emojis[l] = {}
  const file = l === 'fr' ? import('./emoji-fr.js') : import('./emoji-en.js')
  file.then(m => { got.data = drawable(m.Data); tell('emojis', 0, l) }, () => { got.failed = true; tell('emojis', 0, l) })
  return null
}

// ---- The icons in two tones of web.IconPack: the files of a pack, which the app serves beside its page, each imported the first
// time the page asks for it, once what asked is drawn. Pack(file) answers as Emojis does: the text of its Data, false for a file that can't come,
// null meanwhile; the page is told when it comes (['pack', 0, file]), and asks again. Files asked together are told of together, once the last is there
// or the first has waited 150 ms, so that the page is drawn once for them, not once each. A file is one of the page's own folder, by its name.
// One that can't come, without a network or while the app starts again, is asked for again a little later, and as soon as the network is back: an icon whose
// drawing was late isn't missing for as long as the page lives. It is given up after PACKTRIES with a network.
const packs = {}, PACKTRIES = 6
let packsDue = 0, packsWait = 0
export function Pack(file) {
  const f = textOf(file), had = packs[f]
  if (had) return had.data !== undefined ? had.data : had.failed ? false : null
  const got = packs[f] = { tries: 0, asks: 0 }
  const say = () => { clearTimeout(packsWait); packsWait = 0; tell('pack', 0, f) }
  const done = () => { if (--packsDue === 0) say(); else if (!packsWait) packsWait = setTimeout(say, 150) }
  if (!/^[\w.-]+\.js$/.test(f)) { got.failed = true; return false }
  // an address of its own each time: a browser may keep that a module failed
  const ask = () => { packsDue++; import('./' + f + (got.asks++ ? '?' + got.asks : '')).then(m => { got.data = m.Data; done() }, () => { packsDue--; late() }) }
  const late = () => {
    if (navigator.onLine !== false && ++got.tries >= PACKTRIES) { got.failed = true; packsDue++; done(); return }
    let timer = 0
    const again = () => { clearTimeout(timer); removeEventListener('online', again); ask() }
    addEventListener('online', again)
    if (navigator.onLine !== false) timer = setTimeout(again, 500 * 2 ** got.tries)
  }
  requestAnimationFrame(() => setTimeout(ask))
  return null
}

// ---- The clipboard: a text put there, as Ctrl+C copies a selection of the page.
export function Copy(t) { try { navigator.clipboard.writeText(textOf(t)).catch(() => { }) } catch (e) { } }
// Has the browser save the file at url under name, its own when it is empty: an address of the page's site, or the file
// "file:12" that the page has. One of another site opens beside the page, since a browser saves none under a name.
export function Save(url, name) {
  const u = textOf(url), a = document.createElement('a'), mine = u.startsWith('file:') ? files.get(Number(u.slice(5))) : null
  if (u.startsWith('file:') && !mine) return
  a.href = mine ? URL.createObjectURL(mine) : u
  if (!/^(https?|blob|data):$/.test(a.protocol)) return
  a.download = textOf(name) || (mine ? mine.name : '')
  a.rel = 'noopener'
  if (a.origin !== location.origin && a.protocol.startsWith('http')) a.target = '_blank'
  document.body.append(a); a.click(); a.remove()
  if (mine) setTimeout(() => URL.revokeObjectURL(a.href), 10000)
}

// Links the controls of the page to the browser: what happens comes to the page among its events (more.tell), as
// {Kind: "told", Message}. The system's less motion comes by web/ceres.js (its motion event).
export function Link() {
  more.put = put
  more.op = draw
  TAGS.textarea = 'textarea'
  for (const f in ARIA) if (!EXTRAS.includes(f)) EXTRAS.push(f)
  EXTRAS.push('Sel', 'Font', 'Runs', 'Area', 'Grab', 'Away', 'Jump')
  if (more.canvas) drops(more.canvas)
}
