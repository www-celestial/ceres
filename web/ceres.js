// ceres.js: the browser's glue of Ceres, hand-written, no dependency. The page's code, Ceres's and the app's, runs in
// WebAssembly, compiled from Cesia by cesia build --target wasm; this paints its draw list with WebGL2 in one pass,
// measures texts with the browser's own fonts, sends it the events, and keeps the hidden DOM of its semantics tree for
// screen readers, typing (IME, autofill) and Cmd-F. It never decides anything about the page.
//
// The page calls it by js.Call("./ceres.js", name, args), from src/browser (docs/book/backends.md); a text comes as the
// Uint8Array of its bytes, a channel as a handle whose send(value) gives the page a value:
//   Start(events, form, net) the canvas of the page set up, each event sent on events as JSON text, {Kind: 'mouse'|
//                            'key'|'text'|'resize'|'scheme'|'scrolled'|'focus'|'fonts', ...} as web.Handle takes it, or
//                            with form "lists" as a list of its fields: ['mouse', Action, X, Y, Button, Amount], ['key',
//                            Key, Ctrl, Alt, Shift], ['text', Text], ['resize', Width, Height], ['scheme', Dark],
//                            ['scrolled', Id, Y], ['focus', Id], ['fonts'], which the page reads with no JSON; gives
//                            [width, height, origin, path, check, dark, bar], check true when the page's address holds
//                            ceres-check, dark whether the system's colors are dark (prefers-color-scheme), whose
//                            changes come as 'scheme', bar the width of the browser's scroll bars; net, a channel, gets
//                            the browser's 'online' and 'offline', and 'now' when the tab is shown
//   Measure(text, size, font)  the width of a text in pixels, font 'body', 'strong', 'title', 'italic', 'code',
//                            'medium', 'heavy', 'codeMedium', 'codeStrong' or 'icon'; Line(size) a line's height, the letters of every font in its middle; Base(size,
//                            font) where the baseline of a line is, from its top
//   Cursor(name)             the mouse's cursor over the canvas, as CSS names it: 'default', 'text', 'col-resize'...
//   Keep(name, text), Kept(name)  a text kept in the browser's local storage for the page, as a web.Dock keeps its
//                            layout, and read again ('' for none)
//   KeptNames(start)         the names kept so that start them, as a JSON list, in order
//   Paint(bytes)             paints the bytes of a draw list, web.Encode's or web.Encoded's
//   Mirror(json)             the hidden DOM of the semantics tree, as JSON text (web.Semantics)
//   Patch(json)              the hidden DOM changed as a patch of the tree says, the JSON text of web.Patch
//   Check(json)              in a page whose address holds ceres-check: the whole tree, for a test (tests/web/check.js)
//   Yield(json), Menued(on), Warn(words)   the keys left to the browser (web.App's yields), is a menu of the page's own where the focus is, a line for the console
//   Copy(route)              the address of a route, the page's with the route after its #, in the clipboard (an
//                            address of the web or a mail as it is)
//   Notify(words, urgent)    words said to a screen reader (web.Announce): document.ariaNotify, high when urgent, or
//                            the polite region (an alert when urgent) beside the layer
//   Wake()                   sends "frame" on events at the browser's next frame: the page paints then
//   Held()                   the page lifted something under the finger held still (its press with Hold): the finger
//                            is the mouse from then on, with its button held, unless it panned or left since, when
//                            the lift is put back (Escape, the button let go)
//   Begin()                  a frame that the page paints at once, not at the browser's next frame (its first): its
//                            time in Stats counts from here
//   Fonts(body, code)        the fonts of a page theme, the families body and code, loaded from web/fonts.js: until
//                            they are, the page draws in the system's; then 'fonts' comes on events, and it is laid out
//                            again in them
// Nothing is drawn while nothing changes: a frame is asked only by Wake.

// The CSS fonts of the faces, by their number in the draw list: body, strong, code, icon, italic, title, medium, heavy, then
// the icons at the strokes 1.5 and 1.75 (a theme's IconStroke, web/icons-15.js and web/icons-175.js), then code at 500
// and 600 (codeMedium and codeStrong, web/fonts-code.js). The system's,
// until a page theme's own are loaded (Fonts); fontsEpoch counts their changes, so that a painter makes again what it
// measured and drew in the faces before.
let FONTS = ['system-ui, sans-serif', '600 system-ui, sans-serif', 'ui-monospace, Menlo, Consolas, monospace', 'ceres-icons', 'italic system-ui, sans-serif', '700 system-ui, sans-serif',
  '500 system-ui, sans-serif', '800 system-ui, sans-serif', 'ceres-icons-15', 'ceres-icons-175', '500 ui-monospace, Menlo, Consolas, monospace',
  '600 ui-monospace, Menlo, Consolas, monospace']
let fontsEpoch = 0
const perFont = () => FONTS.map(() => new Map()) // a cache for each face
// The faces of a page theme, the families body and code, in web/fonts.js, which the build puts beside this file:
// imported by the page in such a theme, which draws in the system's faces meanwhile and is laid out again once they
// are loaded (the event ceres-fonts, which sends 'fonts'). When they never come (offline, blocked, the file missing),
// the page stays in the system's. globalThis.ceresFonts says where they are: 'loading', 'ready' or 'failed'.
export function Fonts(body, code) {
  if (globalThis.ceresFonts) return
  globalThis.ceresFonts = 'loading'
  const b = text(body), c = text(code)
  import('./fonts.js').then(m => m.Load()).then(() => {
    FONTS = [`${b}, system-ui, sans-serif`, `600 ${b}, system-ui, sans-serif`, `'${c}', ui-monospace, Menlo, Consolas, monospace`, 'ceres-icons',
      `italic ${b}, system-ui, sans-serif`, `700 ${b}, system-ui, sans-serif`, `500 ${b}, system-ui, sans-serif`, `800 ${b}, system-ui, sans-serif`,
      'ceres-icons-15', 'ceres-icons-175', `500 '${c}', ui-monospace, Menlo, Consolas, monospace`, `600 '${c}', ui-monospace, Menlo, Consolas, monospace`]
    fontsEpoch++
    globalThis.ceresFonts = 'ready'
    dispatchEvent(new Event('ceres-fonts'))
  }, () => { globalThis.ceresFonts = 'failed' })
}
// The faces of code at 500 and 600 (codeMedium and codeStrong, faces 10 and 11), web/fonts-code.js, which the build puts
// beside this file: imported once the first frame that draws a text in one of them is painted, in a page theme that
// asked for its fonts (Fonts), so that nothing more loads before that frame; meanwhile the text is drawn in the code
// face the browser has, and once they are loaded the page is laid out and painted again in them (ceres-fonts).
// globalThis.ceresCode says where they are: 'loading', 'ready' or 'failed'.
let codeMissed = false
function codeWanted() {
  codeMissed = false
  if (globalThis.ceresCode) return
  globalThis.ceresCode = 'loading'
  import('./fonts-code.js').then(m => m.Load()).then(() => {
    fontsEpoch++
    globalThis.ceresCode = 'ready'
    dispatchEvent(new Event('ceres-fonts'))
  }, () => { globalThis.ceresCode = 'failed' })
}
// The fonts of the icons, one for each stroke: web/icons.js (Lucide's 2, face 3), web/icons-15.js (1.5, face 8) and
// web/icons-175.js (1.75, face 9), which the build puts beside this file: each imported the first time a page draws one
// of its icons, so that a page fetches only the set its theme draws, and a page without icons none. Until one is ready,
// its icons aren't drawn, and the page is painted again once it is (the event ceres-icons). globalThis.ceresIcons says
// where the set of face 3 is, ceresIcons15 and ceresIcons175 those of 8 and 9: 'loading', 'ready' or 'failed'.
const ICONS = { 3: ['ceresIcons', () => import('./icons.js')], 8: ['ceresIcons15', () => import('./icons-15.js')], 9: ['ceresIcons175', () => import('./icons-175.js')] }
const isIcon = face => face === 3 || face === 8 || face === 9
// A letter of a script written right to left (Unicode's classes R and AL); a text is right to left when its first
// strong letter, one of those or any other letter, is of that kind (UAX #9's rules P2 and P3, as src/web/bidi.ce).
const RTL = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF\u{10800}-\u{10FFF}\u{1E800}-\u{1EFFF}]/u
const STRONG = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF\u{10800}-\u{10FFF}\u{1E800}-\u{1EFFF}]|\p{L}/u
const rtlOf = text => { const m = text.match(STRONG); return m !== null && RTL.test(m[0]) }
const iconsReady = face => globalThis[ICONS[face][0]] === 'ready'
function iconsWanted() {
  for (const face of iconsMissed) {
    const [name, get] = ICONS[face]
    if (globalThis[name]) continue
    globalThis[name] = 'loading'
    get().then(m => m.Load()).then(() => { globalThis[name] = 'ready'; dispatchEvent(new Event('ceres-icons')) }, () => { globalThis[name] = 'failed' })
  }
}
const iconsMissed = new Set() // the faces of icons left out of a frame, their font not yet loaded
// A vertex: its place p, its color c, its place in the atlas t, the box b of its rectangle (center, half sizes), r its
// corner's radius and whether it is an edge (r.x -1 for a text, -2 for an emoji of a text, from the color atlas; for a
// shadow -(4 + inset + 2 (spread + 256) + 1024 radius) and r.y its blur, t its offset: shade), k the clip in pixels of
// the canvas (x, y from its bottom, width, height): what a scissor would cut, so that a whole frame is one draw call.
const VS = `#version 300 es
in vec2 p; in vec4 c; in vec2 t; in vec4 b; in vec2 r; in vec4 k;
uniform vec2 s;
out vec4 vc; out vec2 vt; out vec4 vb; out vec2 vr; out vec2 vp; flat out highp vec4 vk; flat out highp vec4 vs;
void main() {
  vc = c; vt = t; vb = b; vr = r; vp = p; vk = k; vs = vec4(0.0);
  // an edge of widths per side (op 16): top, right, bottom and left in 64ths of a pixel, two in each number of t
  if (r.y < -0.5) vs = vec4(mod(t.x, 4096.0), floor(t.x / 4096.0), mod(t.y, 4096.0), floor(t.y / 4096.0)) / 64.0;
  if (r.x < -3.5) {
    highp float m = -r.x - 4.0, inset = mod(m, 2.0);
    m = floor(m / 2.0);
    vs = vec4(floor(m / 512.0), mod(m, 512.0) - 256.0, r.y * 0.5, 1.0 + inset);
    vr = vec2(-3.0, 0.0);
  }
  gl_Position = vec4(p.x / s.x * 2.0 - 1.0, 1.0 - p.y / s.y * 2.0, 0.0, 1.0);
}`
const FS = `#version 300 es
precision mediump float;
in vec4 vc; in vec2 vt; in vec4 vb; in vec2 vr; in vec2 vp; flat in highp vec4 vk; flat in highp vec4 vs;
uniform sampler2D a; uniform sampler2D e;
// the round clip of the group being painted (op 18): its box in pixels of the canvas and its radius, 0 for none
uniform highp vec4 q; uniform highp float qr;
out vec4 o;
// How much of the pixel at q the box of center c, half sizes h and corners of radius r covers, as a rect's edge.
highp float inside(highp vec2 q, highp vec2 c, highp vec2 h, highp float r) {
  r = min(r, min(h.x, h.y));
  highp vec2 d = abs(q - c) - h + r;
  return clamp(0.5 - (length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r), 0.0, 1.0);
}
// The same box blurred by a Gaussian of sigma: across, the integral of the Gaussian over the box's row at each height
// in closed form (an erf), and along, four samples of it weighted by the Gaussian, after Evan Wallace's « Fast rounded
// rectangle shadows » (madebyevan.com/shaders/fast-rounded-rectangle-shadows, public domain); without a blur, the box.
highp vec2 erf2(highp vec2 x) {
  highp vec2 s = sign(x), a = abs(x);
  x = 1.0 + (0.278393 + (0.230389 + 0.078108 * (a * a)) * a) * a;
  x *= x;
  return s - s / (x * x);
}
highp float blurred(highp vec2 q, highp vec2 c, highp vec2 h, highp float r, highp float sigma) {
  if (sigma < 0.25) return inside(q, c, h, r);
  r = min(r, min(h.x, h.y));
  q -= c;
  highp float start = clamp(-3.0 * sigma, q.y - h.y, q.y + h.y), end = clamp(3.0 * sigma, q.y - h.y, q.y + h.y);
  highp float step = (end - start) / 4.0, y = start + step * 0.5, v = 0.0;
  for (int i = 0; i < 4; i++) {
    highp float delta = min(h.y - r - abs(q.y - y), 0.0), curved = h.x - r + sqrt(max(0.0, r * r - delta * delta));
    highp vec2 across = 0.5 + 0.5 * erf2((q.x + vec2(-curved, curved)) * (0.70710678 / sigma));
    v += (across.y - across.x) * exp(-(y * y) / (2.0 * sigma * sigma)) / (2.50662827 * sigma) * step;
    y += step;
  }
  return v;
}
// A shadow (web.Shadow) of the box vb at the radius vs.x, moved by vt, grown by the spread vs.y, blurred by the sigma
// vs.z: outside the box (vs.w 1), the box itself left out; inside it (vs.w 2), what the box shifted and shrunk leaves.
highp float shadow() {
  highp float r = vs.x, sp = vs.y;
  if (vs.w < 1.5) {
    // the corners grown by the spread as CSS grows them: a square corner stays square
    highp float sr = sp <= 0.0 ? max(0.0, r + sp) : r >= sp ? r + sp : r + sp * (1.0 + pow(r / sp - 1.0, 3.0));
    return blurred(vp, vb.xy + vt, max(vb.zw + sp, 0.0), sr, vs.z) * (1.0 - inside(vp, vb.xy, vb.zw, r));
  }
  return inside(vp, vb.xy, vb.zw, r) * (1.0 - blurred(vp, vb.xy + vt, max(vb.zw - sp, 0.0), max(0.0, r - sp), vs.z));
}
vec4 paint() {
  if (vr.x < 0.0) {
    if (vr.x < -2.5) return vec4(vc.rgb, vc.a * shadow());
    if (vr.x > -1.5) return vec4(vc.rgb, vc.a * texture(a, vt).r);
    vec4 t = textureLod(e, vt, 0.0);
    return vec4(t.rgb / max(t.a, 0.001), t.a * vc.a);
  }
  if (vr.y < -0.5) {
    // an edge of widths per side (vs): the box less the box inset by them, round at the radius less the widest
    highp vec2 ic = vb.xy + vec2(vs.w - vs.y, vs.x - vs.z) * 0.5, ih = max(vb.zw - vec2(vs.w + vs.y, vs.x + vs.z) * 0.5, 0.0);
    highp float ir = max(0.0, vr.x - max(max(vs.x, vs.y), max(vs.z, vs.w)));
    return vec4(vc.rgb, vc.a * inside(vp, vb.xy, vb.zw, vr.x) * (1.0 - inside(vp, ic, ih, ir)));
  }
  vec2 g = abs(vp - vb.xy) - vb.zw + vr.x;
  float d = length(max(g, 0.0)) + min(max(g.x, g.y), 0.0) - vr.x;
  float k = clamp(0.5 - d, 0.0, 1.0);
  if (vr.y > 0.0) k *= clamp(d + vr.y + 0.5, 0.0, 1.0);
  return vec4(vc.rgb, vc.a * k);
}
void main() {
  highp vec2 f = gl_FragCoord.xy;
  if (f.x < vk.x || f.y < vk.y || f.x >= vk.x + vk.z || f.y >= vk.y + vk.w) discard;
  o = paint();
  if (qr > 0.0) o.a *= inside(f, q.xy + q.zw * 0.5, q.zw * 0.5, qr);
}`
// What web/plus.js, the glue of the controls, adds to the painter (op) and to the hidden DOM (put) when a page has them.
export const more = {}
const STRIDE = 18 // floats a vertex: p 2, c 4, t 2, b 4, r 2, k 4
const ATLAS = 2048
const COLORS = 1024 // the side of the color atlas, which holds the emoji of the texts
// An emoji as the browser draws it, in colors of its own: a pictograph with what goes with it (a variation selector, a
// skin's tone, the tags of a flag, a ZWJ and the pictograph it joins), a flag of two regional indicators, a keycap.
// Those of one code point that the browser draws as a letter unless a variation selector asks otherwise (the signs of
// copyright and trade mark, an arrow, a heart without its selector) are LETTER: they stay in their text, in its ink.
// PICTO, the test of a text for any, comes first.
const PICTO = /[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\u20E3]/u
const ONE = '[\\p{Extended_Pictographic}\\p{Emoji_Modifier}][\\uFE0F\\p{Emoji_Modifier}\\u{E0020}-\\u{E007F}]*'
const EMOJI = new RegExp(`\\p{Regional_Indicator}{1,2}|[#*0-9]\\uFE0F?\\u20E3|${ONE}(?:\\u200D${ONE})*`, 'gu')
const LETTER = /^\P{Emoji_Presentation}$/u

// The painter of a canvas: the page's, whose holes show the scrollers under it (alpha), or an OffscreenCanvas whose
// frames become the tiles of a scroller (transfer). A tile is painted opaque, on its scroller's background, in a
// canvas that has alpha all the same: the browser doesn't take it for an opaque layer over the page's canvas, under
// which Chrome's software compositor drops the page's canvas outside it too (the scroller is transparent: filled).
export function painter(canvas) {
  // a test page (ceres-check in its address) keeps what the canvas drew, so that it can read its pixels
  // no depth nor stencil buffer: the painter draws in order, without testing either (each a buffer as large as the canvas)
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false, stencil: false, alpha: true, preserveDrawingBuffer: /[?&]ceres-check\b/.test(location.search) })
  if (!gl) throw new Error('Ceres needs WebGL2.')
  const prog = gl.createProgram()
  for (const [kind, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const sh = gl.createShader(kind)
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh))
    gl.attachShader(prog, sh)
  }
  gl.linkProgram(prog)
  gl.useProgram(prog)
  const vbo = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo)
  let off = 0
  for (const [name, n] of [['p', 2], ['c', 4], ['t', 2], ['b', 4], ['r', 2], ['k', 4]]) {
    const at = gl.getAttribLocation(prog, name)
    gl.enableVertexAttribArray(at)
    gl.vertexAttribPointer(at, n, gl.FLOAT, false, STRIDE * 4, off * 4)
    off += n
  }
  const uS = gl.getUniformLocation(prog, 's')
  const uQ = gl.getUniformLocation(prog, 'q'), uQr = gl.getUniformLocation(prog, 'qr')
  gl.enable(gl.BLEND)
  // colors premultiplied by their alpha as they land, as the compositor takes a canvas that isn't opaque
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const tex = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, tex)
  // the atlas keeps one byte a pixel, how much of it the letters cover: a quarter of the memory of its colors
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, ATLAS, ATLAS, 0, gl.RED, gl.UNSIGNED_BYTE, null)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  // The emoji of the texts keep their colors: a second atlas holds them, four bytes a pixel, their colors multiplied by
  // their alpha, in the shader's second unit (e). It is made at the first emoji (colors()), so that a page without any
  // pays nothing for it: until then a texture of one pixel stands there.
  const ctex = gl.createTexture()
  gl.activeTexture(gl.TEXTURE1)
  gl.bindTexture(gl.TEXTURE_2D, ctex)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4))
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.activeTexture(gl.TEXTURE0)
  gl.uniform1i(gl.getUniformLocation(prog, 'e'), 1)
  // The texts of a frame that aren't in the atlas yet are drawn by the browser's own text engine, side by side, into a
  // strip of the width of the atlas that holds the shelf being filled, a canvas in memory never resized for a text;
  // the part drawn goes up to the atlas once, before the frame's next draw call.
  const strip = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  strip.canvas.width = ATLAS
  strip.canvas.height = 64
  let stripFont = '', due0 = ATLAS, due1 = 0, dueH = 0
  const meter = document.createElement('canvas').getContext('2d')
  let meterFont = ''
  // the box of a font in its line (its ascent and descent: boxOf, base), measured apart from its letters: a page
  // theme's own fonts at their exact box (geometricPrecision), where its text was placed in its lines, while their
  // letters are measured and drawn as the browser lays out text (current)
  const boxer = document.createElement('canvas').getContext('2d')
  let boxerFont = ''
  let runs = perFont(), shelfX = 0, shelfY = 0, shelfH = 0 // per font, size -> text -> run
  let widths = perFont(), measured = 0, wratio = 1 // per font, size -> text -> width, measured at the ratio wratio
  let verts = new Float32Array(65536), n = 0, dpr = 1, width = 0, height = 0
  let css = perFont() // per font, size in px -> the CSS font
  function font(f, size) {
    let s = css[f].get(size)
    if (s === undefined) { s = FONTS[f].replace(/^(italic )?(\d+ )?/, m => m + size + 'px '); css[f].set(size, s) }
    return s
  }
  // The atlas started again, its texture emptied too: what stood there would show at the edge of what comes in its place,
  // where a text lies between two pixels of the screen.
  function restart() {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, ATLAS, ATLAS, 0, gl.RED, gl.UNSIGNED_BYTE, null)
    runs = perFont(); shapes = new Map(); shelfX = shelfY = shelfH = 0; due0 = ATLAS; due1 = dueH = 0; strip.clearRect(0, 0, ATLAS, strip.canvas.height)
  }

  // The part of the strip drawn since the last upload, into the atlas at the shelf: how much the letters cover each
  // pixel, a byte. The fastest way differs by engine (20 words sent, n = 3, Intel HD 4600). Chromium's (the one engine
  // with navigator.userAgentData) sends it straight from the strip's canvas, no copy of its pixels in script, its
  // colors multiplied by their alpha (white letters, so red is the cover): 0.12 to 0.23 ms against 0.21 to 0.45 by its
  // pixels read (Chrome 153). Firefox converts a canvas sent so on its own thread, and does better with the pixels read
  // and their alpha kept: 0.36 ms against 0.62 straight and 0.55 for its colors as they came (Firefox 160); so does any
  // other engine, where reading the pixels costs as before.
  const straight = !!navigator.userAgentData
  let cover = new Uint8Array(0)
  function upload() {
    if (due1 <= due0) return
    const w = due1 - due0
    if (straight) {
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
      gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, due0)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, due0, shelfY, w, dueH, gl.RED, gl.UNSIGNED_BYTE, strip.canvas)
      gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0)
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
    } else {
      const px = strip.getImageData(due0, 0, w, dueH).data, n = w * dueH
      if (cover.length < n) cover = new Uint8Array(n)
      for (let i = 0, j = 3; i < n; i++, j += 4) cover[i] = px[j]
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, due0, shelfY, w, dueH, gl.RED, gl.UNSIGNED_BYTE, cover, 0)
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4)
    }
    due0 = ATLAS; due1 = dueH = 0
  }

  // The emoji drawn into a strip of their own as the texts are into theirs, a canvas made with the color atlas, and
  // where they are in it, as runs: per font, size -> emoji -> run. null until the first emoji.
  let cstrip = null, cstripFont = '', cruns = null, cshelfX = 0, cshelfY = 0, cshelfH = 0, cdue0 = COLORS, cdue1 = 0, cdueH = 0
  // The color atlas emptied; made at its size the first time.
  function colors() {
    if (cstrip === null) {
      cstrip = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
      cstrip.canvas.width = COLORS
      cstrip.canvas.height = 64
    }
    gl.activeTexture(gl.TEXTURE1)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, COLORS, COLORS, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
    gl.activeTexture(gl.TEXTURE0)
    cruns = perFont(); cshelfX = cshelfY = cshelfH = 0; cdue0 = COLORS; cdue1 = cdueH = 0
    cstrip.clearRect(0, 0, COLORS, cstrip.canvas.height)
  }
  // The part of the emoji's strip drawn since the last upload, into the color atlas at its shelf, the colors multiplied
  // by their alpha (as the canvas keeps them, so that the atlas's pixels blend at their edges without a dark fringe), by
  // the same way as the letters': straight from the canvas, or by its pixels read.
  function cupload() {
    if (cdue1 <= cdue0) return
    const w = cdue1 - cdue0
    gl.activeTexture(gl.TEXTURE1)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
    if (straight) {
      gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, cdue0)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, cdue0, cshelfY, w, cdueH, gl.RGBA, gl.UNSIGNED_BYTE, cstrip.canvas)
      gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, 0)
    } else gl.texSubImage2D(gl.TEXTURE_2D, 0, cdue0, cshelfY, w, cdueH, gl.RGBA, gl.UNSIGNED_BYTE, cstrip.getImageData(cdue0, 0, w, cdueH))
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
    gl.activeTexture(gl.TEXTURE0)
    cdue0 = COLORS; cdue1 = cdueH = 0
  }

  // Where the letters of a font sit in their line: the font's own box, its ascent above the baseline and its descent
  // under it as the font declares them (fontBoundingBox), centered in the line, as CSS centers it with its half-leading;
  // so a text is in the middle of its line whatever the font, and a widget that centers the line centers its text. A
  // line is line(size) high, an icon's the square of its size, which the box of the icons' font fills. For each font
  // and size in device pixels: [ascent, descent].
  let boxes = perFont()
  function boxOf(f, px) {
    let b = boxes[f].get(px)
    if (b === undefined) {
      const c = font(f, px)
      if (boxerFont !== c) { boxer.font = c; boxerFont = c }
      const m = boxer.measureText('Hg')
      b = [m.fontBoundingBoxAscent, m.fontBoundingBoxDescent]
      if (!(b[0] > 0)) b = [px * 0.8, px * 0.2] // a browser without the font's box: the em's usual parts
      boxes[f].set(px, b)
    }
    return b
  }
  const lineOf = size => Math.ceil(size * 1.4)
  // The number of a face in FONTS, from its name.
  const faceOf = name => name === 'strong' ? 1 : name === 'code' ? 2 : name === 'icon' ? 3 : name === 'italic' ? 4 : name === 'title' ? 5 :
    name === 'medium' ? 6 : name === 'heavy' ? 7 : name === 'codeMedium' ? 10 : name === 'codeStrong' ? 11 : 0
  // The fonts that the caches were made in, fontsEpoch's: when they changed (Fonts), every width, CSS font, box of a
  // font and run is made again in the new, and the next frame is painted whole, even one that is the same as the last.
  let epoch = fontsEpoch
  function current() {
    if (epoch === fontsEpoch) return
    epoch = fontsEpoch
    // a page theme's own fonts are measured and drawn as the browser lays out its text, as its boards were drawn: on
    // Linux each letter's advance at a whole pixel, as Figtree's own hinting (its prep, which tools/fonts.sh keeps)
    // rounds it, the same as the face of Google Fonts the boards use (« Maj Entrée » at 11 is 70 pixels, not 66)
    if (globalThis.ceresFonts === 'ready') { boxer.textRendering = 'geometricPrecision'; meterFont = ''; stripFont = ''; boxerFont = '' }
    widths = perFont(); measured = 0; css = perFont(); boxes = perFont()
    restart()
    if (cruns !== null) colors()
    last = null
  }
  // The baseline of a line of text, from the top of its line, in css pixels: web.Measure's Base.
  function base(size, name) {
    current()
    const f = faceOf(name), c = font(f, size)
    if (boxerFont !== c) { boxer.font = c; boxerFont = c }
    const m = boxer.measureText('Hg'), a = m.fontBoundingBoxAscent > 0 ? m.fontBoundingBoxAscent : size * 0.8, d = m.fontBoundingBoxAscent > 0 ? m.fontBoundingBoxDescent : size * 0.2
    return Math.round((lineOf(size) - a - d) / 2 + a)
  }

  // A text run in the atlas, drawn once by the browser's own text engine: {u0, v0, u1, v1, w, h, x, y} in css pixels, x
  // and y where the start and the top of its line are in it; or, for a text with emoji, its parts ({parts}, split).
  // track, the letter spacing in css pixels (web.Text's spacing), drawn by the browser after each letter, its kerning kept.
  function run(text, size, f, track = 0) {
    let bySize = runs[f].get(size)
    if (bySize === undefined) { bySize = new Map(); runs[f].set(size, bySize) }
    const key = track ? text + '\u0001' + track : text
    let e = bySize.get(key)
    if (e !== undefined) return e
    const c = font(f, size * dpr)
    if (f >= 10 && globalThis.ceresFonts && !globalThis.ceresCode) codeMissed = true
    if (stripFont !== c) { strip.font = c; stripFont = c }
    if (!isIcon(f) && PICTO.test(text) && (e = split(text)) !== null) { bySize.set(key, e); return e }
    if (track) strip.letterSpacing = track * dpr + 'px'
    try { return lay(text, size, f, key, bySize, track) } finally { if (track) strip.letterSpacing = '0px' }
  }
  function lay(text, size, f, key, bySize, track) {
    let e
    const [asc, desc] = boxOf(f, size * dpr)
    const line = (isIcon(f) ? size : lineOf(size)) * dpr, lead = (line - asc - desc) / 2, above = Math.max(0, Math.ceil(-lead))
    // the ink of a letter may pass the start or the end of its text, the tail of a j, an italic f: it has its room, or it would be cut here and show in the run beside
    const m = strip.measureText(text), left = 1 + Math.max(0, Math.ceil(m.actualBoundingBoxLeft || 0))
    const w = Math.min(ATLAS, left + Math.ceil(Math.max(m.width, m.actualBoundingBoxRight || 0)) + 1), h = Math.ceil(line) + 2 * above + 2 // whole pixels, whatever the ratio: a part of one would show the top of the next shelf
    if (shelfX + w > ATLAS) { upload(); strip.clearRect(0, 0, ATLAS, strip.canvas.height); shelfX = 0; shelfY += shelfH; shelfH = 0 }
    if (shelfY + h > ATLAS) { flush(); restart(); return run(text, size, f, track) } // full: what is drawn so far is painted, then it starts again, as Cemacs does
    if (h > strip.canvas.height) { upload(); strip.canvas.height = h; stripFont = ''; return run(text, size, f, track) }
    strip.textBaseline = 'alphabetic'
    strip.fillStyle = '#fff'
    // a text written right to left (its first strong letter Hebrew, Arabic...: src/web/bidi.ce's rule), drawn so by the
    // browser's engine, which orders its letters and joins them; its left edge where the page placed it all the same
    const rtl = RTL.test(text) && rtlOf(text)
    if (rtl) { strip.direction = 'rtl'; strip.textAlign = 'left' }
    strip.fillText(text, shelfX + left, 1 + above + Math.round(lead + asc))
    if (rtl) { strip.direction = 'ltr'; strip.textAlign = 'start' }
    if (shelfX < due0) due0 = shelfX
    if (shelfX + w > due1) due1 = shelfX + w
    if (h > dueH) dueH = h
    e = { u0: shelfX / ATLAS, v0: shelfY / ATLAS, u1: (shelfX + w) / ATLAS, v1: (shelfY + h) / ATLAS, w: w / dpr, h: h / dpr, x: left / dpr, y: (1 + above) / dpr }
    bySize.set(key, e)
    shelfX += w; shelfH = Math.max(shelfH, h)
    return e
  }

  // The masks of the shapes of a drawing (web.Vector, ops 15 and 17): each drawn once by the browser's own 2D canvas,
  // which draws SVG's paths, white on nothing, its view fitted to its box as SVG's preserveAspectRatio fits it, over
  // the part of the box the shape may cover (its bounds, its stroke's width and miters around them, cut to the box),
  // then kept, as a text run is, where its alpha is in the atlas: a quad tinted by its color and alpha. A mask too
  // large for a shelf of the atlas (wider than it, taller than SHELF device pixels) is a texture of its own, a page,
  // drawn by a draw call of its own; the last PAGES pages are kept. Each is kept by its numbers and its path.
  const CAPS = ['butt', 'round', 'square'], JOINS = ['miter', 'round', 'bevel'], SHELF = 256, PAGES = 16
  const NUM = /[\s,]*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/y, FLAG = /[\s,]*([01])/y, CMD = /[\s,]*([MmLlHhVvCcSsQqTtAaZz])/y
  const ARGS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 }
  let shapes = new Map(), pages = new Map(), sheet = null
  // The bounds of SVG path data in its own units, [x0, y0, x1, y1], or null for no point: wide enough, as a Bézier
  // curve lies in the hull of its points and an arc on its whole ellipse. Data that is wrong ends it, as in a browser.
  function pathBounds(d) {
    let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0, px = 0, py = 0, last = '', x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity
    const at = (u, v) => { if (u < x0) x0 = u; if (u > x1) x1 = u; if (v < y0) y0 = v; if (v > y1) y1 = v }
    const a = []
    for (;;) {
      CMD.lastIndex = i
      const m = CMD.exec(d)
      if (m) { cmd = m[1]; i = CMD.lastIndex } else if (cmd === '' || cmd === 'z' || cmd === 'Z') break
      const up = cmd.toUpperCase(), rel = cmd !== up, n = ARGS[up]
      if (up === 'Z') { x = sx; y = sy; last = 'Z'; continue }
      a.length = 0
      for (let j = 0; j < n; j++) {
        const re = up === 'A' && (j === 3 || j === 4) ? FLAG : NUM
        re.lastIndex = i
        const r = re.exec(d)
        if (r === null) return x0 <= x1 ? [x0, y0, x1, y1] : null
        a.push(+r[1]); i = re.lastIndex
      }
      const ox = rel ? x : 0, oy = rel ? y : 0
      if (up === 'M') { x = a[0] + ox; y = a[1] + oy; sx = x; sy = y; at(x, y); cmd = rel ? 'l' : 'L' }
      else if (up === 'L' || up === 'H' || up === 'V') { if (up !== 'V') x = a[0] + ox; if (up === 'V') y = a[0] + oy; else if (up === 'L') y = a[1] + oy; at(x, y) }
      else if (up === 'A') { const ex = a[5] + ox, ey = a[6] + oy; arcBounds(x, y, a[0], a[1], a[2], a[3], a[4], ex, ey, at); x = ex; y = ey; at(x, y) }
      else {
        // S and T reflect the control point before theirs, which lies outside the points written
        if (up === 'S' || up === 'T') { const c = (up === 'S' && last === 'C') || (up === 'T' && last === 'Q'); at(c ? 2 * x - px : x, c ? 2 * y - py : y); if (up === 'T') { px = c ? 2 * x - px : x; py = c ? 2 * y - py : y } }
        for (let j = 0; j < n; j += 2) at(a[j] + ox, a[j + 1] + oy)
        if (up !== 'T') { px = a[n - 4] + ox; py = a[n - 3] + oy }
        x = a[n - 2] + ox; y = a[n - 1] + oy
      }
      last = up === 'S' ? 'C' : up === 'T' ? 'Q' : up
    }
    return x0 <= x1 ? [x0, y0, x1, y1] : null
  }
  // The bounds of the whole ellipse of an arc from x1, y1 to x2, y2, its center found as SVG 2's notes find it (B.2.4).
  function arcBounds(x1, y1, rx, ry, angle, large, sweep, x2, y2, at) {
    rx = Math.abs(rx); ry = Math.abs(ry)
    if (rx === 0 || ry === 0) return
    const p = angle * Math.PI / 180, c = Math.cos(p), s = Math.sin(p)
    const hx = (x1 - x2) / 2, hy = (y1 - y2) / 2, xp = c * hx + s * hy, yp = -s * hx + c * hy
    const g = xp * xp / (rx * rx) + yp * yp / (ry * ry)
    if (g > 1) { rx *= Math.sqrt(g); ry *= Math.sqrt(g) }
    const num = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp, den = rx * rx * yp * yp + ry * ry * xp * xp
    const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, num / den || 0))
    const cxp = k * rx * yp / ry, cyp = -k * ry * xp / rx
    const cx = c * cxp - s * cyp + (x1 + x2) / 2, cy = s * cxp + c * cyp + (y1 + y2) / 2
    const ex = Math.hypot(rx * c, ry * s), ey = Math.hypot(rx * s, ry * c)
    at(cx - ex, cy - ey); at(cx + ex, cy + ey)
  }
  // How the view of the shape at k goes into its box: [sx, sy, tx, ty], in css pixels.
  function fitted(f, k) {
    const W = f[k + 3], H = f[k + 4], vx = f[k + 5], vy = f[k + 6], vw = f[k + 7] || 1, vh = f[k + 8] || 1, fit = f[k + 9]
    let sx = W / vw, sy = H / vh
    if (fit === 0) sx = sy = Math.min(sx, sy)
    else if (fit === 1) sx = sy = Math.max(sx, sy)
    if (f[k + 12] >= 4) {
      // a border's dashes (Cap 4 and up), laid out along the middle of its width snapped at a pixel a device pixel:
      // moved to the middle of the width snapped at this ratio, the view (the box) stretched from its middle
      const bw = f[k + 11], s1 = bw <= 0 ? 0 : Math.max(1, Math.floor(bw)), sw = snapped(bw)
      const ax = (W - sw) / Math.max(W - s1, 1e-3), ay = (H - sw) / Math.max(H - s1, 1e-3)
      return [ax, ay, (sw - s1 * ax) / 2, (sw - s1 * ay) / 2]
    }
    return [sx, sy, (W - vw * sx) / 2 - vx * sx, (H - vh * sy) / 2 - vy * sy]
  }
  // The path of SVG path data; an ellipse as web.Circle and web.Ellipse write it, two arcs, as an ellipse of the canvas,
  // which the browser draws as it draws SVG's <circle> and <ellipse>, a little apart from the same arcs at their edge.
  const OVAL = /^M(-?[\d.]+) (-?[\d.]+)A([\d.]+) ([\d.]+) 0 1 0 (-?[\d.]+) \2A\3 \4 0 1 0 \1 \2Z$/
  function ovalOf(d) {
    const m = OVAL.exec(d)
    if (m === null) return new Path2D(d)
    const x0 = +m[1], y = +m[2], rx = +m[3], ry = +m[4], x1 = +m[5], p = new Path2D()
    if (Math.abs(x1 - x0 - 2 * rx) > 1e-6 * rx) return new Path2D(d)
    p.ellipse(x0 + rx, y, rx, ry, 0, 0, 2 * Math.PI)
    return p
  }
  // The shape at k drawn into g with the box's corner at ox, oy (device pixels), cut to the part of w by h from cx, cy.
  function shapeIn(g, ox, oy, cx, cy, w, h, f, k, d, t) {
    const mode = f[k + 10]
    g.save()
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.beginPath(); g.rect(cx, cy, w, h); g.clip()
    g.setTransform(t[0] * dpr, 0, 0, t[1] * dpr, ox + t[2] * dpr, oy + t[3] * dpr)
    const p = ovalOf(d)
    g.fillStyle = '#fff'; g.strokeStyle = '#fff'
    if (mode === 2) {
      g.lineWidth = f[k + 12] >= 4 ? snapped(f[k + 11]) / t[0] : f[k + 11]; g.lineCap = CAPS[f[k + 12] & 3] || 'butt'; g.lineJoin = JOINS[f[k + 13]] || 'miter'; g.miterLimit = 4 // SVG's
      g.setLineDash(f[k + 14] > 0 ? [f[k + 14], f[k + 15]] : [])
      g.stroke(p)
    } else g.fill(p, mode === 1 ? 'evenodd' : 'nonzero')
    g.restore()
  }
  // The mask of the shape at k: where it is in the atlas (u0 v0 u1 v1) or its page, its size w, h and its place x, y
  // in the box, in css pixels; null when it covers nothing of the box.
  function mask(f, k, d) {
    const key = dpr + ' ' + Array.prototype.join.call(f.subarray(k + 3, k + 16), ' ') + '\u0001' + d
    let e = shapes.get(key)
    if (e === undefined) e = pages.get(key)
    if (e !== undefined) return e
    const b = pathBounds(d), t = fitted(f, k)
    if (b === null) { shapes.set(key, null); return null }
    // a stroke reaches half its width out, a miter up to SVG's limit of 4, a square cap a diagonal
    const pad = f[k + 10] === 2 ? f[k + 11] / 2 * (f[k + 13] === 0 ? 4 : 1.5) : 0
    const X0 = Math.max(0, Math.floor(((b[0] - pad) * t[0] + t[2]) * dpr) - 1), Y0 = Math.max(0, Math.floor(((b[1] - pad) * t[1] + t[3]) * dpr) - 1)
    const X1 = Math.min(Math.ceil(f[k + 3] * dpr), Math.ceil(((b[2] + pad) * t[0] + t[2]) * dpr) + 1), Y1 = Math.min(Math.ceil(f[k + 4] * dpr), Math.ceil(((b[3] + pad) * t[1] + t[3]) * dpr) + 1)
    if (X1 <= X0 || Y1 <= Y0) { shapes.set(key, null); return null }
    return masked(key, f, k, d, t, X0, Y0, X1 - X0, Y1 - Y0)
  }
  // The mask on a shelf of the atlas: drawn on the sheet, a canvas the GPU draws on in Chromium (not the strip, which
  // the CPU draws on), as it draws the SVG of a page, and sent where it goes, after the texts that the strip holds.
  function masked(key, f, k, d, t, X0, Y0, mw, mh) {
    const w = mw + 2, h = mh + 2
    if (w > ATLAS || h > SHELF) return paged(key, f, k, d, t, X0, Y0, mw, mh)
    if (shelfX + w > ATLAS) { upload(); strip.clearRect(0, 0, ATLAS, strip.canvas.height); shelfX = 0; shelfY += shelfH; shelfH = 0 }
    if (shelfY + h > ATLAS) { flush(); restart(); return masked(key, f, k, d, t, X0, Y0, mw, mh) } // full: as for a text
    upload() // what the strip holds, so that its next part sent starts after the mask
    drawn(f, k, d, t, X0, Y0, mw, mh)
    sent(shelfX, shelfY, w, h)
    const e = { u0: shelfX / ATLAS, v0: shelfY / ATLAS, u1: (shelfX + w) / ATLAS, v1: (shelfY + h) / ATLAS, x: X0 / dpr, y: Y0 / dpr, w: w / dpr, h: h / dpr }
    shapes.set(key, e)
    shelfX += w; shelfH = Math.max(shelfH, h)
    return e
  }
  // The mask of the part mw by mh from X0, Y0 of the box drawn on the sheet, from its corner, a pixel of nothing around.
  function drawn(f, k, d, t, X0, Y0, mw, mh) {
    const w = mw + 2, h = mh + 2
    if (sheet === null) sheet = document.createElement('canvas').getContext('2d', { willReadFrequently: !straight })
    if (sheet.canvas.width < w || sheet.canvas.height < h) { sheet.canvas.width = Math.max(sheet.canvas.width, w); sheet.canvas.height = Math.max(sheet.canvas.height, h) }
    sheet.clearRect(0, 0, w, h)
    shapeIn(sheet, 1 - X0, 1 - Y0, 1, 1, mw, mh, f, k, d, t)
  }
  // The sheet's w by h from its corner into the texture bound, at x, y: its alpha, a byte a pixel, sent as the strip is.
  function sent(x, y, w, h) {
    if (straight) {
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, w, h, gl.RED, gl.UNSIGNED_BYTE, sheet.canvas)
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
    } else {
      const px = sheet.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h)
      for (let i = 0, j = 3; i < a.length; i++, j += 4) a[i] = px[j]
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
      gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, w, h, gl.RED, gl.UNSIGNED_BYTE, a, 0)
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4)
    }
  }
  // A large mask, a page: a texture of its own, of a byte a pixel, as the atlas.
  function paged(key, f, k, d, t, X0, Y0, mw, mh) {
    const w = mw + 2, h = mh + 2
    drawn(f, k, d, t, X0, Y0, mw, mh)
    const p = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, p)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, w, h, 0, gl.RED, gl.UNSIGNED_BYTE, null)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    sent(0, 0, w, h)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    if (pages.size >= PAGES) { const [old, q] = pages.entries().next().value; gl.deleteTexture(q.page); pages.delete(old) }
    const e = { page: p, x: X0 / dpr, y: Y0 / dpr, w: w / dpr, h: h / dpr }
    pages.set(key, e)
    return e
  }

  // A text with emoji cut where each starts and ends, in the strip's font: {parts: [x, text, emoji, ...]}, each part at
  // x css pixels from the start of the text, where the browser puts it in the whole text (the width of what comes
  // before it, to a whole pixel of the device, so that its pixels fall on the canvas's); null for a text without any.
  function split(text) {
    let cut = null, at = 0
    for (const m of text.matchAll(EMOJI)) {
      const s = m[0], i = m.index
      if (LETTER.test(s) || text.charCodeAt(i + s.length) === 0xfe0e) continue // a letter of the text, in its ink
      if (cut === null) cut = []
      if (i > at) cut.push(text.slice(at, i), false)
      cut.push(s, true)
      at = i + s.length
    }
    if (cut === null) return null
    if (at < text.length) cut.push(text.slice(at), false)
    const parts = []
    for (let i = 0, from = 0; i < cut.length; i += 2) {
      parts.push(from === 0 ? 0 : Math.round(strip.measureText(text.slice(0, from)).width) / dpr, cut[i], cut[i + 1])
      from += cut[i].length
    }
    return { parts }
  }
  // An emoji in the color atlas, drawn once by the browser's own text engine as run draws a text, in the same place of
  // its line: {u0, v0, u1, v1, w, h, y}. Its box grows above and under the line where the emoji's ink goes past it.
  function glyph(text, size, f) {
    if (cruns === null) colors()
    let bySize = cruns[f].get(size)
    if (bySize === undefined) { bySize = new Map(); cruns[f].set(size, bySize) }
    let e = bySize.get(text)
    if (e !== undefined) return e
    const c = font(f, size * dpr)
    if (stripFont !== c) { strip.font = c; stripFont = c }
    const [asc, desc] = boxOf(f, size * dpr), m = strip.measureText(text)
    const line = lineOf(size) * dpr, lead = (line - asc - desc) / 2, bl = Math.round(lead + asc)
    const above = Math.max(0, Math.ceil(-lead), Math.ceil(m.actualBoundingBoxAscent - bl), Math.ceil(m.actualBoundingBoxDescent - line + bl))
    const w = Math.min(COLORS, Math.ceil(Math.max(m.width, m.actualBoundingBoxRight)) + 2), h = Math.min(COLORS, Math.ceil(line) + 2 * above + 2)
    if (cshelfX + w > COLORS) { cupload(); cstrip.clearRect(0, 0, COLORS, cstrip.canvas.height); cshelfX = 0; cshelfY += cshelfH; cshelfH = 0 }
    if (cshelfY + h > COLORS) { flush(); colors(); return glyph(text, size, f) } // full: as the atlas, it starts again
    if (h > cstrip.canvas.height) { cupload(); cstrip.canvas.height = h; cstripFont = ''; return glyph(text, size, f) }
    if (cstripFont !== c) { cstrip.font = c; cstripFont = c }
    cstrip.textBaseline = 'alphabetic'
    cstrip.fillStyle = '#fff'
    cstrip.fillText(text, cshelfX + 1, 1 + above + bl)
    if (cshelfX < cdue0) cdue0 = cshelfX
    if (cshelfX + w > cdue1) cdue1 = cshelfX + w
    if (h > cdueH) cdueH = h
    e = { u0: cshelfX / COLORS, v0: cshelfY / COLORS, u1: (cshelfX + w) / COLORS, v1: (cshelfY + h) / COLORS, w: w / dpr, h: h / dpr, y: (1 + above) / dpr }
    bySize.set(text, e)
    cshelfX += w; cshelfH = Math.max(cshelfH, h)
    return e
  }

  function grow(more) {
    const v = new Float32Array(Math.max(verts.length * 2, n + more))
    v.set(verts.subarray(0, n)); verts = v
  }
  // The color, the box, the corners and the clip of the vertices that put writes: set by the item that is drawn and
  // by the group it is in.
  let cr = 0, cg = 0, cb = 0, ca = 0, bx = 0, by = 0, bw = 0, bh = 0, br = 0, be = 0, k0 = 0, k1 = 0, k2 = 0, k3 = 0
  function put(x, y, u, v) {
    const a = verts
    a[n] = x; a[n + 1] = y; a[n + 2] = cr; a[n + 3] = cg; a[n + 4] = cb; a[n + 5] = ca; a[n + 6] = u; a[n + 7] = v
    a[n + 8] = bx; a[n + 9] = by; a[n + 10] = bw; a[n + 11] = bh; a[n + 12] = br; a[n + 13] = be
    a[n + 14] = k0; a[n + 15] = k1; a[n + 16] = k2; a[n + 17] = k3
    n += STRIDE
  }
  function color(c, a) { cr = ((c >> 16) & 255) / 255; cg = ((c >> 8) & 255) / 255; cb = (c & 255) / 255; ca = a / 255 }
  // A rectangle, round at its corners with rad, its edge only with edge 1; or, with rad -1, the run at u0 v0 u1 v1.
  function quad(x, y, w, h, rad, edge, u0, v0, u1, v1) {
    if (n + 6 * STRIDE > verts.length) grow(6 * STRIDE)
    bx = x + w / 2; by = y + h / 2; bw = w / 2; bh = h / 2; br = rad; be = edge
    put(x, y, u0, v0); put(x + w, y, u1, v0); put(x + w, y + h, u1, v1)
    put(x, y, u0, v0); put(x + w, y + h, u1, v1); put(x, y + h, u0, v1)
  }
  function point(x, y) { bx = x; by = y; put(x, y, 0, 0) } // a vertex of a filled triangle
  // A shadow of the box x, y, w, h at the radius rad, moved by ox, oy, blurred by blur, grown by spread, inside the box
  // when inset: a quad over all it shades, the box grown by 1.5 blur (three sigmas), the spread and the offset, or the
  // box itself when inset; what is under the middle of the box, which the shadow leaves out, isn't painted: a large box would
  // cost many times its shadow. Its numbers are packed into the corner of its vertices, which the vertex shader unpacks.
  function shade(x, y, w, h, rad, ox, oy, blur, spread, inset) {
    if (n + 24 * STRIDE > verts.length) grow(24 * STRIDE)
    const g = inset ? 0 : 1.5 * blur + Math.max(spread, 0) + 1, gx = inset ? 0 : g + Math.abs(ox), gy = inset ? 0 : g + Math.abs(oy)
    const s = Math.max(-255, Math.min(255, Math.round(spread)))
    bx = x + w / 2; by = y + h / 2; bw = w / 2; bh = h / 2; br = -(4 + (inset ? 1 : 0) + 2 * (s + 256) + 1024 * Math.max(0, Math.round(rad))); be = blur
    const x0 = x - gx, y0 = y - gy, x1 = x + w + gx, y1 = y + h + gy
    const part = (a, b, c, d) => {
      put(a, b, ox, oy); put(c, b, ox, oy); put(c, d, ox, oy)
      put(a, b, ox, oy); put(c, d, ox, oy); put(a, d, ox, oy)
    }
    const m = Math.max(1, Math.min(rad, w / 2, h / 2)) + 1, l = x + m, t = y + m, r = x + w - m, b = y + h - m   // the middle: whole in the box, its corners too
    if (inset || r - l < 16 || b - t < 16) { part(x0, y0, x1, y1); return }
    part(x0, y0, x1, t); part(x0, t, l, b); part(r, t, x1, b); part(x0, b, x1, y1)
  }
  // The parts of a text with emoji at x, y, each at its place in it: its letters from the atlas in the text's color, its
  // emoji from the color atlas in their own, the text's alpha only.
  function pieces(parts, x, y, size, f) {
    for (let i = 0; i < parts.length; i += 3) {
      const emoji = parts[i + 2], e = emoji ? glyph(parts[i + 1], size, f) : run(parts[i + 1], size, f)
      quad(x + parts[i] - (emoji ? 1 / dpr : e.x), y - e.y, e.w, e.h, emoji ? -2 : -1, 0, e.u0, e.v0, e.u1, e.v1)
    }
  }
  function flush() {
    if (dry) { if (holes.length) covers(); n = 0; return }
    upload(); cupload()
    if (n === 0) return
    if (holes.length) covers()
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STREAM_DRAW, 0, n)
    gl.drawArrays(gl.TRIANGLES, 0, n / STRIDE)
    n = 0
  }
  // The groups of the draw list: at each depth, its offset, and its clip if it has one, else the one above.
  let ox = [0], oy = [0], has = [false], kx = [0], ky = [0], kw = [0], kh = [0], own = [false], depth = 0
  // the round clip of the group at depth (op 18), its own box at its radius, [x, y, w, h, r] in css pixels, or null; it
  // is the shader's (uniforms q, qr), set between two draw calls: a round clip costs two calls more where it is
  let rounds = [null]
  // The clip of the vertices that follow: that of the group at depth, in pixels of the canvas as a scissor takes it.
  // With it, sx0 sy0 sx1 sy1, what of the canvas the clip lets show, in css pixels: an item wholly outside is skipped,
  // so a page of thousands of rows costs the rows in sight, and only their texts go into the atlas.
  let sx0 = 0, sy0 = 0, sx1 = 0, sy1 = 0
  // A border's width as CSS snaps it (CSS Values 4, « snap as a border width »): a whole number of device pixels,
  // rounded down, 1 at least when it is more than 0.
  function snapped(w) { return w <= 0 ? 0 : Math.max(1, Math.floor(w * dpr + 1e-6)) / dpr }
  // The round clip of the group at depth, the shader's from the next draw call.
  function rounded() {
    if (dry) return
    const r = rounds[depth]
    if (r === null) { gl.uniform1f(uQr, 0); return }
    gl.uniform4f(uQ, r[0] * dpr, (height - r[1] - r[3]) * dpr, r[2] * dpr, r[3] * dpr)
    gl.uniform1f(uQr, r[4] * dpr)
  }
  function scissor() {
    if (!has[depth]) { k0 = k1 = -1e9; k2 = k3 = 4e9; sx0 = sy0 = 0; sx1 = width; sy1 = height; return }
    k0 = Math.floor(kx[depth] * dpr); k1 = Math.floor((height - ky[depth] - kh[depth]) * dpr); k2 = Math.ceil(kw[depth] * dpr); k3 = Math.ceil(kh[depth] * dpr)
    sx0 = Math.max(0, kx[depth]); sy0 = Math.max(0, ky[depth]); sx1 = Math.min(width, kx[depth] + kw[depth]); sy1 = Math.min(height, ky[depth] + kh[depth])
  }
  // A byte offset into the texts -> the place of its character in their string, for the texts of one frame, decoded
  // at once; texts that aren't all UTF-8 are decoded one by one.
  let place = new Int32Array(4096)
  const dec = new TextDecoder()

  let f = new Float32Array(0), tb = new Uint8Array(0), all = '', whole = true
  // The bytes of a draw list taken in: its numbers, its texts and where each of their characters is.
  function load(bytes) {
    const head = new Uint32Array(bytes.buffer, bytes.byteOffset, 2)
    f = new Float32Array(bytes.buffer, bytes.byteOffset + 8, head[0])
    tb = new Uint8Array(bytes.buffer, bytes.byteOffset + 8 + head[0] * 4, head[1])
    all = dec.decode(tb)
    if (place.length < tb.length + 1) place = new Int32Array(tb.length * 2 + 1)
    for (let i = 0, j = 0; i <= tb.length; i++) { place[i] = j; const b = tb[i]; if ((b & 0xc0) !== 0x80) j += b >= 0xf0 ? 2 : 1 }
    whole = place[tb.length] === all.length
  }
  // A frame begins: cleared to the color c (r, g, b, a from 0 to 1), the items moved by x0, y0.
  function begin(c, x0, y0) {
    if (!dry) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uS, width, height)
      gl.clearColor(c[0], c[1], c[2], c[3])
      gl.clear(gl.COLOR_BUFFER_BIT)
      if (shelfY > ATLAS * 0.75) restart() // a full atlas starts again between frames, not in the middle of one
      if (cshelfY > COLORS * 0.75) colors()
    }
    depth = 0; ox[0] = x0; oy[0] = y0; has[0] = false; own[0] = false; rounds[0] = null
    if (!dry) gl.uniform1f(uQr, 0)
    scissor()
  }
  let on = null, on13 = null
  // The items of the numbers from k to end, the texts of their 9s from next.
  function items(k, end, next) {
    while (k < end) {
      const op = f[k], dx = ox[depth], dy = oy[depth]
      if (op === 1 || op === 2) {
        const x = f[k + 1] + dx, y = f[k + 2] + dy
        if (x < sx1 && y < sy1 && x + f[k + 3] > sx0 && y + f[k + 4] > sy0) {
          color(f[k + 5], f[k + 6])
          quad(x, y, f[k + 3], f[k + 4], f[k + 7], op === 2 ? 1 : 0, 0, 0, 0, 0)
        }
        k += 8
      } else if (op === 3 || op === 9) {
        if (op === 3) kept = false // a text by its place in the texts, which a scroller's texts before it move
        const len = f[k + (op === 3 ? 8 : 7)], start = op === 3 ? f[k + 7] : next, x = f[k + 1] + dx, y = f[k + 2] + dy, size = f[k + 3]
        if (x >= sx1 || y - size >= sy1 || y + 2 * size <= sy0) { } // out of sight: its text isn't even read
        else if (!isIcon(f[k + 6] & 15) || iconsReady(f[k + 6] & 15)) {
          // the font's slot: its face, and above 16 the letter spacing of the text in hundredths of a pixel, 1000 up
          const fv = f[k + 6], face = fv & 15, track = fv >= 16 ? (Math.floor(fv / 16) - 1000) / 100 : 0
          const text = whole ? all.substring(place[start], place[start + len]) : dec.decode(tb.subarray(start, start + len))
          const e = run(text, size, face, track)
          color(f[k + 4], f[k + 5])
          if (e.parts === undefined) quad(x - e.x, y - e.y, e.w, e.h, -1, 0, e.u0, e.v0, e.u1, e.v1)
          else pieces(e.parts, x, y, size, face)
        } else iconsMissed.add(f[k + 6] & 15)
        if (op === 9) next += len
        k += op === 3 ? 10 : 9
      } else if (op === 4) {
        const m = f[k + 1], lw = f[k + 2] / 2, p = k + 5
        color(f[k + 3], f[k + 4])
        br = 0; be = 0; bw = 1e6; bh = 1e6
        for (let j = 0; j + 3 < 2 * m; j += 2) {
          const x1 = f[p + j] + dx, y1 = f[p + j + 1] + dy, x2 = f[p + j + 2] + dx, y2 = f[p + j + 3] + dy, l = Math.hypot(x2 - x1, y2 - y1)
          if (l === 0) continue
          const nx = -(y2 - y1) / l * lw, ny = (x2 - x1) / l * lw
          if (n + 6 * STRIDE > verts.length) grow(6 * STRIDE)
          point(x1 + nx, y1 + ny); point(x2 + nx, y2 + ny); point(x2 - nx, y2 - ny)
          point(x1 + nx, y1 + ny); point(x2 - nx, y2 - ny); point(x1 - nx, y1 - ny)
        }
        k += 5 + 2 * m
      } else if (op === 5) {
        const m = f[k + 1], p = k + 4
        color(f[k + 2], f[k + 3])
        br = 0; be = 0; bw = 1e6; bh = 1e6
        if (n + m * STRIDE > verts.length) grow(m * STRIDE)
        for (let j = 0; j < 2 * m; j += 2) point(f[p + j] + dx, f[p + j + 1] + dy)
        k += 4 + 2 * m
      } else if (op === 6 || op === 18) {
        // a group, which clips with 1 (6) or round at a radius (18): X Y W H, Clip or Radius
        const x = f[k + 1] + dx, y = f[k + 2] + dy, d = depth + 1
        depth = d; ox[d] = x; oy[d] = y
        if (op === 18) { flush(); rounds[d] = [x, y, f[k + 3], f[k + 4], f[k + 5]]; rounded() } else rounds[d] = rounds[d - 1]
        if (f[k + 5]) {
          let x0 = x, y0 = y, w = f[k + 3], h = f[k + 4]
          if (has[d - 1]) {
            const px = kx[d - 1], py = ky[d - 1]
            w = Math.max(0, Math.min(px + kw[d - 1], x0 + w) - Math.max(px, x0)); h = Math.max(0, Math.min(py + kh[d - 1], y0 + h) - Math.max(py, y0))
            x0 = Math.max(px, x0); y0 = Math.max(py, y0)
          }
          has[d] = true; kx[d] = x0; ky[d] = y0; kw[d] = w; kh[d] = h; own[d] = true
          scissor()
        } else { has[d] = has[d - 1]; kx[d] = kx[d - 1]; ky[d] = ky[d - 1]; kw[d] = kw[d - 1]; kh[d] = kh[d - 1]; own[d] = false }
        k += 6
      } else if (op === 14) {
        // a shadow (web.Shadow): the box X Y W H at Radius, DX DY Blur Spread Color Alpha Inset
        const x = f[k + 1] + dx, y = f[k + 2] + dy, w = f[k + 3], h = f[k + 4], ins = f[k + 12] > 0
        const g = ins ? 0 : 1.5 * f[k + 8] + Math.max(f[k + 9], 0) + 1, gx = ins ? 0 : g + Math.abs(f[k + 6]), gy = ins ? 0 : g + Math.abs(f[k + 7])
        if (x - gx < sx1 && y - gy < sy1 && x + w + gx > sx0 && y + h + gy > sy0) {
          color(f[k + 10], f[k + 11])
          shade(x, y, w, h, f[k + 5], f[k + 6], f[k + 7], f[k + 8], f[k + 9], ins)
        }
        k += 13
      } else if (op === 15 || op === 17) {
        // a shape (web.Vector): X Y W H, its view, Fit Mode Width Cap Join DashOn DashOff Color Alpha, its path in the
        // texts (Start Length, or after the text before for a 17); drawn as its mask, tinted
        if (op === 15) kept = false // a path by its place in the texts, as a 3
        const len = f[k + (op === 15 ? 19 : 18)], start = op === 15 ? f[k + 18] : next, x = f[k + 1] + dx, y = f[k + 2] + dy
        if (x < sx1 && y < sy1 && x + f[k + 3] > sx0 && y + f[k + 4] > sy0) {
          const d = whole ? all.substring(place[start], place[start + len]) : dec.decode(tb.subarray(start, start + len))
          const e = mask(f, k, d)
          color(f[k + 16], f[k + 17])
          if (e === null) { } // it covers nothing of its box
          else if (e.page === undefined) quad(x + e.x - 1 / dpr, y + e.y - 1 / dpr, e.w, e.h, -1, 0, e.u0, e.v0, e.u1, e.v1)
          else { flush(); gl.bindTexture(gl.TEXTURE_2D, e.page); quad(x + e.x - 1 / dpr, y + e.y - 1 / dpr, e.w, e.h, -1, 0, 0, 0, 1, 1); flush(); gl.bindTexture(gl.TEXTURE_2D, tex) }
        }
        if (op === 17) next += len
        k += op === 15 ? 20 : 19
      } else if (op === 12) {
        // a scroller: the page's canvas leaves a hole where it shows (on), its tiles paint what it holds (in its own
        // painter); drawn in place, as a group, where no one takes it (a tile of another scroller)
        if (on) { heads.push([k, next, f[k + 9], f[k + 10]]); const r = on(f, k, next, dx, dy); k = r[0]; next = r[1] } else k += 13
      } else if (op === 13) {
        if (on13) on13(f, k)
        k += 8
      } else if (op === 7) {
        const mine = own[depth], round = rounds[depth] !== rounds[depth - 1]
        if (round) flush()
        depth--
        if (mine) scissor()
        if (round) rounded()
        k += 1
      } else if (op === 16) {
        // an edge of widths per side (web.Stack's borderWidth): X Y W H Color Alpha Radius, then Top Right Bottom Left
        const x = f[k + 1] + dx, y = f[k + 2] + dy
        if (x < sx1 && y < sy1 && x + f[k + 3] > sx0 && y + f[k + 4] > sy0) {
          color(f[k + 5], f[k + 6])
          // each width snapped to whole device pixels, as CSS snaps a border width: 1 at least, else rounded down
          const w64 = j => Math.max(0, Math.min(4095, Math.round(snapped(f[k + j]) * 64)))
          const u = w64(8) + 4096 * w64(9), v = w64(10) + 4096 * w64(11)
          quad(x, y, f[k + 3], f[k + 4], f[k + 7], -1, u, v, u, v)
        }
        k += 12
      } else if (more.op) { kept = false; flush(); for (const h of holes) h[4] = true; k = more.op(f, k, dx, dy, k0, k1, k2, k3, gl, width, height, dpr) } else throw new Error('Ceres: no draw item ' + op)
    }
  }
  // Paints the bytes of a draw list, web.Encode's or web.Encoded's: one buffer of vertices and one draw call, the clips
  // in the vertices. Nothing is made for an item: its numbers are read where they are, its vertices written into a
  // buffer kept from frame to frame. scroller(f, k, next, dx, dy) takes each scroller and says where its items end,
  // [k, next]; nested(f, k) each place of a scroller that takes the wheel itself.
  function paint(bytes, scroller = null, nested = null) {
    current()
    holes = []; heads = []; kept = true
    load(bytes)
    dry = unchanged()
    begin([1, 1, 1, 1], 0, 0)
    on = scroller; on13 = nested
    items(0, f.length, 0)
    on = on13 = null
    flush()
    filled()
    if (!dry) last = kept && iconsMissed.size === 0 ? { f: f.slice(), t: tb.slice(), heads } : null
    dry = fresh = false
    if (iconsMissed.size) iconsWanted()
  }
  // A frame whose items outside its scrollers are those of the frame painted last, number for number and text for
  // text, leaves the canvas as it is (dry): no GL call, so the browser composes no new frame of the canvas; its walk
  // still gives each scroller its items and marks the holes covered, so a table that made other rows, or a row hovered
  // or chosen in a scroller, paints only its tiles. last: the bytes painted last, copied (the page's memory is written
  // again), and where their scrollers' heads were, [k, next, numbers, text bytes]; none when that frame can't be kept:
  // a kit's item (web/plus.js paints it itself), a text by its place (3), icons not yet loaded; fresh after a resize,
  // which empties the canvas.
  let last = null, heads = [], kept = true, dry = false, fresh = true
  function same(a, i, b, j, n) { for (let e = i + n; i < e; i++, j++) if (a[i] !== b[j]) return false; return true }
  function unchanged() {
    if (!last || fresh) return false
    const f1 = last.f, t1 = last.t
    let a1 = 0, b1 = 0, a2 = 0, b2 = 0
    for (const [k, next, nf, nt] of last.heads) {
      // the items before the scroller, the head's place and size, its colors; not its height, nor where it is asked
      // to stand, nor its items, which are its tiles'
      const n = k - a1, m = next - b1, k2 = a2 + n
      if (k2 + 13 > f.length || b2 + m > tb.length) return false
      if (!same(f1, a1, f, a2, n + 6) || f1[k + 11] !== f[k2 + 11] || f1[k + 12] !== f[k2 + 12] || !same(t1, b1, tb, b2, m)) return false
      a1 = k + 13 + nf; b1 = next + nt; a2 = k2 + 13 + f[k2 + 9]; b2 += m + f[k2 + 10]
    }
    const n = f1.length - a1, m = t1.length - b1
    return f.length - a2 === n && tb.length - b2 === m && same(f1, a1, f, a2, n) && same(t1, b1, tb, b2, m)
  }
  // Paints the items from k to end of the draw list loaded last, moved by x0, y0, on the color c: a tile of a scroller.
  function part(k, end, next, x0, y0, c) {
    current()
    begin(c, x0, y0)
    items(k, end, next)
    flush()
    if (iconsMissed.size) iconsWanted()
  }
  // The holes of the frame, [x, y, w, h, covered]: is anything painted over a scroller after its hole (a dialog, a
  // menu)? Where nothing is, the scroller can go over the canvas, where the browser finds it under the wheel by itself.
  let holes = []
  // The triangles waiting to be drawn mark the holes they overlap.
  function covers() {
    const v = verts, S = STRIDE
    for (let i = 0; i + 3 * S <= n; i += 3 * S) {
      const xa = v[i], ya = v[i + 1], xb = v[i + S], yb = v[i + S + 1], xc = v[i + 2 * S], yc = v[i + 2 * S + 1]
      const x0 = Math.min(xa, xb, xc), x1 = Math.max(xa, xb, xc), y0 = Math.min(ya, yb, yc), y1 = Math.max(ya, yb, yc)
      for (const h of holes) if (!h[4] && x0 < h[0] + h[2] && x1 > h[0] && y0 < h[1] + h[3] && y1 > h[1]) h[4] = true
    }
  }
  // The rectangle x, y, w, h (css pixels) made transparent, over what was painted before: where a scroller shows, on
  // its background c. Its number among the holes of the frame.
  function hole(x, y, w, h, c) {
    flush()
    if (!dry) cleared(x, y, w, h, [0, 0, 0, 0])
    holes.push([x, y, w, h, false, c])
    return holes.length - 1
  }
  function cleared(x, y, w, h, c) {
    gl.enable(gl.SCISSOR_TEST)
    gl.scissor(Math.round(x * dpr), Math.round((height - y - h) * dpr), Math.round(w * dpr), Math.round(h * dpr))
    gl.clearColor(c[0], c[1], c[2], c[3])
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.disable(gl.SCISSOR_TEST)
  }
  // The holes that nothing covers painted with their scroller's background, at the end of the frame: the scroller
  // goes over the canvas there, transparent, its tiles over that background. No opaque layer is over the canvas then,
  // under which Chrome's software compositor (no GPU, or one it doesn't use) drops the canvas outside it too: the
  // band of keys under the page's scroller went white. A hole that something covers stays transparent: its scroller
  // is under the canvas, opaque, and shows through it.
  function filled() {
    if (dry) return
    for (const h of holes) if (!h[4] && h[5]) cleared(h[0], h[1], h[2], h[3], h[5])
  }

  // The canvas at w by h css pixels, dw by dh of the device when the browser tells them (else w and h times ratio): only
  // where they are those of the ratio, as a browser that shows a phone (its tools, a test) tells them at the ratio of its
  // own screen, and the clips, in pixels of the ratio, would then cut away what they hold.
  function resize(w, h, ratio, dw, dh) {
    width = w; height = h
    if (ratio !== dpr) { dpr = ratio; restart(); if (cruns !== null) colors() }
    const near = (d, s) => { const m = Math.round(s * dpr); return d && Math.abs(d - m) < 2 ? d : m }
    const cw = near(dw, w), ch = near(dh, h)
    if (canvas.width !== cw) { canvas.width = cw; fresh = true }
    if (canvas.height !== ch) { canvas.height = ch; fresh = true }
    if (canvas.style) { canvas.style.width = w + 'px'; canvas.style.height = h + 'px' }
  }
  // What an OffscreenCanvas painted, taken out of it as a bitmap (a tile's).
  const transfer = () => canvas.transferToImageBitmap()
  // The width of a text, measured once for each font and size: whole pixels, as SDL3_ttf measures, which the layout
  // divides. It is measured as run draws it, at its size times the device's pixel ratio, then in css pixels: the
  // browser's text engine rounds each letter's advance at the size it draws, so that a text measured at its css size
  // was some pixels wider or narrower than drawn at 2, and the parts of a text of runs, each placed at the width of
  // those before it, had holes between them. The ratio is the window's as it is now, which the canvas takes at its
  // next paint; the widths measured at another are measured again.
  function measure(text, size, name) {
    current()
    const f = faceOf(name)
    if (f === 3) return size // an icon is a square
    const r = (typeof devicePixelRatio === 'number' && devicePixelRatio > 0) ? devicePixelRatio : dpr
    if (r !== wratio) { widths = perFont(); measured = 0; wratio = r }
    let bySize = widths[f].get(size)
    if (bySize === undefined) { bySize = new Map(); widths[f].set(size, bySize) }
    let w = bySize.get(text)
    if (w !== undefined) return w
    const c = font(f, size * r)
    if (meterFont !== c) { meter.font = c; meterFont = c }
    w = Math.ceil(meter.measureText(text).width / r - 1e-6) // a whole pixel, not one more for a ratio's rounding (1.1)
    if (++measured > 65536) { widths = perFont(); measured = 0; bySize = new Map(); widths[f].set(size, bySize) }
    bySize.set(text, w)
    return w
  }
  return { canvas, paint, load, part, hole, covered: () => holes.map(h => h[4]), transfer, resize, measure, line: lineOf, base }
}

// The hidden DOM: one element for each node of the semantics tree, kept by its Id, at its place over the canvas,
// transparent, without the browser's ring of focus (the page draws its own); a textbox is a real <input>, where the
// browser's typing, IME, paste and autofill happen. It takes the tree whole (update(json)) or only what changed in it
// (update.patch(json), web.Patch's), and writes only the elements, the attributes and the places that changed: a frame
// that moves rows moves their elements, and the rest of the DOM stays as it is. A node of the patch is [Id, Role, Name,
// Value, X, Y, W, H, Focused, Extra], Extra its other fields ({Href}, {Invalid, Why, Secret}, {Expanded}, {Count}, {Index},
// {Level}, {Selected}, {Pressed}, {Current}, {Disabled}, {Busy}, {Picked}) or null, X and Y those of the tree less those of the
// nearest node above it that has a width (an element sits in the element of that node), as they are when W is 0; a list
// of kids is [Id, [Ids of its kids, in order]], and a kid that leaves it leaves the tree, with its own kids.
export const TAGS = { heading: 'h2', button: 'button', link: 'a', textbox: 'input', list: 'ul', listitem: 'li', article: 'article', region: 'section', navigation: 'nav' }
const NAMED = { text: true, heading: true, cell: true, columnheader: true } // roles whose element holds its name as text
export const EXTRAS = ['Href', 'Parts', 'Invalid', 'Secret', 'Expanded', 'Count', 'Index', 'Level', 'Selected', 'Pressed', 'Current', 'Disabled', 'Skip', 'Busy', 'Picked', 'Why']
const FOCUSED = { tree: true, tablist: true, table: true, combobox: true } // roles of widgets that take the focus, on a <div>
// Whether the element of a role needs a tabindex to take the focus: the <input> of a combobox that one types in takes it by itself.
const needsTab = (role, tag) => tag === 'div' && FOCUSED[role] === true
// Where a node stands, by its role: a row among its table's rows (aria-rowindex) and a table's number of rows
// (aria-rowcount); an item of a set (a radio, an option, a tab...) its place in it and the set's size (aria-posinset,
// aria-setsize); no other role takes either, which a screen reader would not read and axe calls a mistake.
const SET = { radio: true, option: true, listitem: true, menuitem: true, menuitemcheckbox: true, menuitemradio: true, tab: true, treeitem: true, article: true }
const ROWS = { table: true, grid: true, treegrid: true }
const PLACES = ['aria-rowindex', 'aria-posinset', 'aria-rowcount', 'aria-setsize']
const places = role => [role === 'row' ? 'aria-rowindex' : SET[role] ? 'aria-posinset' : null, ROWS[role] ? 'aria-rowcount' : SET[role] ? 'aria-setsize' : null]
const NONE = [undefined, undefined, undefined, undefined, undefined, undefined, 0, undefined, false, null]
const field = (e, name) => e[9] ? e[9][name] : undefined
export function mirror(layer, host) {
  const kept = new Map() // Id -> {e: its node, el, tag, kids: [Ids], up: the kept node above}
  const root = { e: [0, 'page', '', null, 0, 0, 0, 0, false, null], el: layer, tag: null, kids: [], up: null }
  kept.set(0, root)
  let focus = null // the kept node in focus
  const protos = {} // an element of each tag, its style set once, that new ones are copies of
  function element(tag) {
    let proto = protos[tag]
    if (!proto) {
      proto = protos[tag] = document.createElement(tag)
      proto.style.cssText = 'position:absolute;margin:0;padding:0;border:0;outline:none;color:transparent;background:none;caret-color:transparent;font-size:1px'
      proto.dir = 'auto' // each text and field read in its own direction: right to left when its first letter is so
    }
    const el = proto.cloneNode(false)
    if (tag === 'input') {
      // Typed text, a paste or an autofill lands in the input, goes to the page and leaves it empty; while an IME
      // composes, the input keeps the text and the page gets it whole at the end.
      const take = () => { if (el.value) host.event({ Kind: 'text', Text: el.value }); el.value = '' }
      el.addEventListener('input', ev => { if (!ev.isComposing) take() })
      el.addEventListener('compositionend', take)
      el.addEventListener('keydown', ev => {
        // a keydown without a key (some an autofill or an extension sends) is none of the page's
        if (typeof ev.key !== 'string') return
        const k = keyName(ev, true), own = macKey(k, ev); if (yielded(ev, true, true)) return; if (k && !ev.isComposing && (own || !browsers(ev))) { ev.preventDefault(); host.event(own || keyOf(k, ev)) }
      })
      // the element holds no text of its own: what is selected in the page's field (Picked) goes to the clipboard, and a
      // cut then takes it out; a password's never does, as in every browser
      const copied = ev => {
        const t = el._kept && el._kept.e ? field(el._kept.e, 'Picked') : undefined
        if (t === undefined || !ev.clipboardData) return false
        ev.preventDefault(); ev.clipboardData.setData('text/plain', t); return true
      }
      el.addEventListener('copy', copied)
      el.addEventListener('cut', ev => { if (copied(ev)) host.event({ Kind: 'key', Key: 'delete', Ctrl: false, Alt: false, Shift: false }) })
    }
    return el
  }
  // The node e given to its kept node k: only what differs from its last node is written.
  function put(k, e) {
    if (k === root) { root.e = e; return }
    // a heading is h1 to h6 by its level (web.Title's), h2 without one; a combobox that one types in (web.SearchBox's,
    // aria-autocomplete) a real <input role=combobox>, the one of a choice only (web.Select's) a <div>; a text area whose
    // completions show (Area) stays its <textarea>, which ARIA in HTML lets take no role: a textbox that controls their
    // listbox (aria-autocomplete, aria-controls, aria-activedescendant), without aria-expanded, which a textbox hasn't;
    // a text box of many lines that holds others (web.Editor's blocks) a <div role=textbox aria-multiline>
    const role = e[1], area = role === 'combobox' && field(e, 'Area') === true, box = role === 'textbox' && field(e, 'Lines') === true
    const tag = role === 'heading' ? 'h' + Math.min(6, Math.max(1, field(e, 'Level') || 2))
      : area ? 'textarea' : box ? 'div' : TAGS[role] || (role === 'combobox' && field(e, 'Auto') ? 'input' : field(e, 'Href') !== undefined ? 'a' : 'div')
    let o = k.e || NONE, el = k.el
    if (k.tag !== tag) {
      const made = element(tag)
      made._kept = k
      if (el) { while (el.firstChild) made.appendChild(el.firstChild); el.replaceWith(made) }
      el = k.el = made; k.tag = tag; o = NONE
    }
    if (o[1] !== role) {
      if ((!TAGS[role] || box) && role !== 'text' && role !== 'scroller' && !area) el.setAttribute('role', role); else el.removeAttribute('role')
      // a scroller's nodes are in it (place), where the browser scrolls them with what it shows; the mouse is the page's
      // contained: a row that comes or goes in it is laid out alone, nothing around it
      if (role === 'scroller') { el.id = 'ceres-scroller-' + e[0]; el.style.pointerEvents = 'none'; el.style.contain = 'strict' }
      if (needsTab(role, tag)) el.tabIndex = -1; else if (el.hasAttribute('tabindex') && tag === 'div') el.removeAttribute('tabindex')
    }
    if (o[2] !== e[2] || o[1] !== role) {
      // a text is named by its text alone: an aria-label is prohibited on an element without a role (ARIA 1.2)
      if (e[2] && role !== 'text') el.setAttribute('aria-label', e[2]); else el.removeAttribute('aria-label')
      if (NAMED[role]) el.textContent = e[2]
    }
    if (e[9] || o[9]) {
      const href = field(e, 'Href'), expanded = area ? undefined : field(e, 'Expanded'), invalid = field(e, 'Invalid'), index = field(e, 'Index'), count = field(e, 'Count')
      const level = field(e, 'Level'), selected = field(e, 'Selected'), pressed = field(e, 'Pressed'), current = field(e, 'Current')
      if (level !== field(o, 'Level') && role !== 'heading') { if (level !== undefined) el.setAttribute('aria-level', level); else el.removeAttribute('aria-level') }
      if (selected !== field(o, 'Selected')) { if (selected !== undefined) el.setAttribute('aria-selected', selected); else el.removeAttribute('aria-selected') }
      // a toggle (web.Button's pressed) says whether it is pressed, in a page without the controls' glue too
      if (pressed !== field(o, 'Pressed')) { if (pressed !== undefined) el.setAttribute('aria-pressed', pressed); else el.removeAttribute('aria-pressed') }
      // the item of a bar of tabs of the route shown (web.TabBar's) is the current page
      if (current !== field(o, 'Current')) { if (current !== undefined) el.setAttribute('aria-current', current); else el.removeAttribute('aria-current') }
      // a stop of a roving list but its current one (web.Roving) is out of the browser's order of Tab, as the page's
      const skip = field(e, 'Skip')
      if (skip !== field(o, 'Skip')) { if (skip) el.tabIndex = -1; else if (!needsTab(role, tag)) el.removeAttribute('tabindex') }
      // a button turned off (web.Button's disabled) says so, in a page without the controls' glue too
      const disabled = field(e, 'Disabled')
      if (disabled !== field(o, 'Disabled')) { if (disabled !== undefined) el.setAttribute('aria-disabled', disabled); else el.removeAttribute('aria-disabled') }
      // a feed waiting for the rows it asked (web.Feed's more, web.Chat's older) says so, in a page without the controls'
      // glue too
      const busy = field(e, 'Busy')
      if (busy !== field(o, 'Busy')) { if (busy !== undefined && busy !== null) el.setAttribute('aria-busy', busy); else el.removeAttribute('aria-busy') }
      // a link of a text cut across lines: where its later parts are from its box, where a press opens it too (linkAt)
      if (tag === 'a') el._parts = field(e, 'Parts') || null
      if (tag === 'a' && href !== field(o, 'Href')) {
        // a link without an address it may follow (hrefOf) keeps no href: a screen reader still names it a link, and
        // following it does nothing
        const to = hrefOf(href)
        if (to === null) el.removeAttribute('href'); else el.href = to
        if (role === 'link') { if (to === null) el.setAttribute('role', 'link'); else el.removeAttribute('role') }
      }
      if (expanded !== field(o, 'Expanded')) { if (expanded !== undefined) el.setAttribute('aria-expanded', expanded); else el.removeAttribute('aria-expanded') }
      if (!invalid !== !field(o, 'Invalid')) { if (invalid) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid') }
      // what is wrong with a field, said with it (web.Input's invalid)
      const why = field(e, 'Why')
      if (why !== field(o, 'Why')) { if (why) el.setAttribute('aria-description', why); else el.removeAttribute('aria-description') }
      const fresh = o[1] !== role, [ia, ca] = places(role)
      if (fresh) for (const a of PLACES) if (a !== ia && a !== ca) el.removeAttribute(a)
      if (ia && (fresh || index !== field(o, 'Index'))) { if (index) el.setAttribute(ia, index); else el.removeAttribute(ia) }
      if (ca && (fresh || count !== field(o, 'Count'))) { if (count !== undefined) el.setAttribute(ca, count); else el.removeAttribute(ca) }
    }
    if (more.put) more.put(el, e, o, host)
    if (tag === 'input') { const type = field(e, 'Secret') ? 'password' : 'text'; if (el.type !== type) el.type = type }
    if (e[6] > 0) {
      const was = o[6] > 0, s = el.style, inside = role === 'scroller' && k.ph // at the top of its scroller, in it
      if (!was || o[4] !== e[4] || inside) s.left = inside ? '0px' : e[4] + 'px'
      if (!was || o[5] !== e[5] || inside) s.top = inside ? '0px' : e[5] + 'px'
      if (!was || o[6] !== e[6]) s.width = e[6] + 'px'
      if (!was || o[7] !== e[7]) s.height = e[7] + 'px'
    }
    // an item of a list in focus (the row of a chat that the keys walk, web.Chat's tools) or an article of a feed lit by
    // the keys (web.Feed, a chat with a label) takes the browser's focus too, which a screen reader reads, by its name
    if (e[8] && (tag === 'li' || tag === 'article') && !el.hasAttribute('tabindex')) el.tabIndex = -1
    k.e = e
    if (e[8]) focus = k
    else if (focus === k) focus = null
  }
  // A kept node and all those under it leave the tree; its element leaves the DOM with theirs inside it.
  function forget(k) {
    for (const id of k.kids) { const c = kept.get(id); if (c && c.up === k) forget(c) }
    kept.delete(k.e[0])
    if (focus === k) focus = null
  }
  function drop(k) { forget(k); k.el.remove(); if (k.ph) k.ph.remove() }
  // The kids of a kept node, in order: their elements are put in its element where they aren't yet. Gives the ids of
  // those that left it, which the patch drops once all its lists are placed, unless one of them holds it now.
  function place(k, ids) {
    const left = []
    if (k.kids.length) {
      const now = new Set(ids)
      for (const id of k.kids) if (!now.has(id)) left.push(id)
    }
    let prev = null
    for (const id of ids) {
      const c = kept.get(id)
      if (!c) continue
      c.up = k
      // a scroller's node goes into the scroller the page painted, a stand-in at its place that owns it for a screen
      // reader, so that it reads the page in the order of its tree
      const box = c.e[1] === 'scroller' && host.scroller ? host.scroller(c.e[0]) : null
      if (box && c.el.parentNode !== box) {
        box.appendChild(c.el)
        if (!c.ph) { c.ph = element('div'); c.ph.setAttribute('aria-owns', c.el.id) }
        c.el.style.left = c.el.style.top = '0px'
      }
      const el = box ? c.ph : c.el
      const want = prev ? prev.nextSibling : k.el.firstChild
      if (el !== want) k.el.insertBefore(el, want)
      prev = el
    }
    k.kids = ids
    return left
  }
  // The browser's focus that comes to an element from outside the page, as a screen reader, a script or a program
  // that drives the browser gives it (WebDriver's Element Send Keys, Ceti's Type), moves the page's focus to its
  // widget, so that what is typed there goes to that widget; the focus that the page gives is already its own.
  layer.addEventListener('focusin', ev => { const k = ev.target._kept; if (k && k !== focus && k.e && kept.get(k.e[0]) === k) host.event({ Kind: 'focus', Id: k.e[0] }) })
  function patch(p) {
    for (const e of p[0]) { let k = kept.get(e[0]); if (!k) { k = { e: null, el: null, tag: null, kids: [], up: null }; kept.set(e[0], k) } put(k, e) }
    // every list placed first, then only the kids no list holds dropped: a node that goes from one parent to another
    // in one patch (the hidden textarea as the caret goes into a list item, a to-do, a toggle or a cell) keeps its
    // element and the browser's focus
    const held = new Set(), left = []
    for (const [, ids] of p[1]) for (const id of ids) held.add(id)
    for (const [id, ids] of p[1]) { const k = kept.get(id); if (k) for (const c of place(k, ids)) left.push([k, c]) }
    for (const [k, id] of left) { const c = kept.get(id); if (c && c.up === k && !held.has(id)) drop(c) }
    if (focus && document.activeElement !== focus.el) focus.el.focus({ preventScroll: true })
    // the page's focus nowhere (a text left by Escape): the browser's leaves the field too, which would take what is typed next, a key of the page's
    else if (!focus && document.activeElement && layer.contains(document.activeElement) && writesIn(document.activeElement)) document.activeElement.blur()
  }
  // The whole tree, as web.Semantics gives it, as a patch of all its nodes.
  function whole(t) {
    const nodes = [], kids = []
    const walk = (n, ax, ay) => {
      const w = n.W > 0, extra = {}
      let any = false
      for (const f of EXTRAS) if (n[f] !== undefined) { extra[f] = n[f]; any = true }
      nodes.push([n.Id, n.Role, n.Name, n.Value === undefined ? null : n.Value, w ? n.X - ax : n.X, w ? n.Y - ay : n.Y, n.W, n.H, n.Focused, any ? extra : null])
      kids.push([n.Id, n.Kids.map(c => c.Id)])
      for (const c of n.Kids) walk(c, w ? n.X : ax, w ? n.Y : ay)
    }
    walk(t, 0, 0)
    patch([nodes, kids])
  }
  // The tree as web.Semantics gives it, from the kept nodes.
  function tree(k = root, ax = 0, ay = 0) {
    const e = k.e, w = e[6] > 0, x = w ? e[4] + ax : e[4], y = w ? e[5] + ay : e[5]
    const n = { Id: e[0], Role: e[1], Name: e[2], Value: e[3], X: x, Y: y, W: e[6], H: e[7], Focused: e[8] }
    if (e[9]) Object.assign(n, e[9])
    n.Kids = k.kids.map(id => tree(kept.get(id), w ? x : ax, w ? y : ay))
    return n
  }
  const update = json => whole(JSON.parse(json))
  update.patch = json => patch(JSON.parse(json))
  update.patchOf = patch
  update.tree = () => tree()
  return update
}

const KEYS = { Enter: 'enter', Escape: 'escape', Backspace: 'backspace', Tab: 'tab', ' ': 'space', Delete: 'delete', Home: 'home', End: 'end', PageUp: 'pageup', PageDown: 'pagedown', ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' }
const keyOf = (k, ev) => ({ Kind: 'key', Key: k, Ctrl: ev.ctrlKey || ev.metaKey, Alt: ev.altKey, Shift: ev.shiftKey })
// The keys that edit a text on a Mac, as the page's fields and text areas know them (Home, End, Ctrl for a word), or null
// for the others: Cmd with an arrow goes to an end of the line or of the text, Option with an arrow, Backspace or Delete
// takes a word, Ctrl+A and Ctrl+E go to the ends of the line. Cmd+A, C, V and X come as Ctrl's (keyOf).
const MAC = typeof navigator === 'object' && /^(Mac|iP)/.test(navigator.platform || '')
export function macKey(k, ev, mac = MAC) {
  if (!mac || !k) return null
  const key = (Key, Ctrl) => ({ Kind: 'key', Key, Ctrl, Alt: false, Shift: ev.shiftKey })
  if (ev.metaKey && !ev.ctrlKey && !ev.altKey) return k === 'left' ? key('home', false) : k === 'right' ? key('end', false) : k === 'up' ? key('home', true) : k === 'down' ? key('end', true) : null
  if (ev.altKey && !ev.ctrlKey && !ev.metaKey) return ['left', 'right', 'backspace', 'delete'].includes(k) ? key(k, true) : null
  if (ev.ctrlKey && !ev.metaKey && !ev.altKey) return k === 'a' ? key('home', false) : k === 'e' ? key('end', false) : null
  return null
}
// The name of a key as Ceres takes it ('enter', 'f5', 's' with Ctrl...), or null for a key that types. In an input the
// space types, and Ctrl-C, Ctrl-V and Ctrl-X stay the browser's; AltGr types too.
function keyName(ev, typing) {
  if (ev.key === ' ' && typing) return null
  if (KEYS[ev.key]) return KEYS[ev.key]
  if (ev.key === '/' && !typing && !(ev.ctrlKey || ev.metaKey || ev.altKey)) return '/' // the key of search (an input's hint)
  // the key of the keys (a button's key "?"), Shift and / on a QWERTY keyboard, Shift and , on an AZERTY one: the page hears it
  if (ev.key === '?' && !typing && !(ev.ctrlKey || ev.metaKey || ev.altKey)) return '?'
  if (/^F\d\d?$/.test(ev.key)) return ev.key.toLowerCase()
  if (ev.key.length !== 1 || ev.getModifierState('AltGraph') || !(ev.ctrlKey || ev.metaKey || ev.altKey)) return null
  const k = ev.key.toLowerCase()
  return typing && (ev.ctrlKey || ev.metaKey) && 'cvx'.includes(k) ? null : k
}

// A finger on the canvas: a tap is a press and its release where it was; a drag of more than 8 pixels scrolls what is
// under it, as the wheel does (Touch), and goes on after the finger leaves, slower each frame (the fling of a phone's
// list). A drag more across than down also sends its part across, with Across, which only a line of chips that the
// window cuts takes (a page ignores it elsewhere); its part down is sent first, as before Across. A finger held still
// 300 ms asks the page (a press with Hold) whether it lifts a widget that can be dragged there (web.Draggable); only when
// the page says it did (Held, the lifted() of what this gives) is the finger from then on the mouse with its button
// held, which drags and lets go where it leaves, the browser panning nothing under it; elsewhere the page ignores the
// press and the finger still pans, taps or flings. A lift said once the finger panned or left is put back.
function touch(canvas, at, send, scrolls) {
  let start = null, last = null, panning = false, across = false, drawn = false, vx = 0, vy = 0, fling = 0, native = false, hold = 0, held = null
  let asked = null, late = null
  const wheel = (x, y, d, side) => send(side ? { Kind: 'mouse', Action: 'wheel', X: x, Y: y, Button: 0, Amount: d / 48, Touch: true, Across: true }
    : { Kind: 'mouse', Action: 'wheel', X: x, Y: y, Button: 0, Amount: d / 48, Touch: true })
  // a finger's press, move and release say so (Touch): the page then shows what a mouse would find by hovering
  const mouse = (action, p, more) => send(Object.assign({ Kind: 'mouse', Action: action, X: p[0], Y: p[1], Button: 1, Amount: 0, Touch: true }, more))
  canvas.addEventListener('pointerdown', ev => {
    if (ev.pointerType !== 'touch') return
    cancelAnimationFrame(fling); clearTimeout(hold); start = last = [...at(ev), performance.now()]; panning = false; across = drawn = false; vx = vy = 0; held = null
    native = !!scrolls.at(ev.target) // a scroller pans by itself, and a pan there ends the tap (pointercancel)
    asked = late = null
    hold = setTimeout(() => { if (start && !panning) { asked = last; scrolls.sync(); mouse('down', start, { Touch: true, Hold: true }) } }, 300)
  })
  canvas.addEventListener('pointermove', ev => {
    if (ev.pointerType !== 'touch' || !start) return
    const p = at(ev), now = performance.now()
    if (held) { held = p; mouse('move', p); return }
    if (asked) asked = p
    if (!panning && Math.abs(p[1] - start[1]) + Math.abs(p[0] - start[0]) > 8) { panning = true; clearTimeout(hold); across = Math.abs(p[0] - start[0]) > Math.abs(p[1] - start[1]) }
    if (panning && across && start[0] <= 32 && p[0] - start[0] > 40) { start = null; send({ Kind: 'key', Key: 'edge-right', Ctrl: false, Alt: false, Shift: false }); return } // drawn from the left edge
    if (panning && across && !drawn && Math.abs(start[0] - p[0]) > 60) { drawn = true; send({ Kind: 'drawn', Way: p[0] < start[0] ? 'left' : 'right', X: start[0], Y: start[1] }) } // drawn across, told once: what is under it takes it (web.Drawn), or what stands at the left goes back there
    if (panning && (!native || across)) { // across, a scroller pans nothing by itself: what slides sideways in it does
      const dx = across ? p[0] - last[0] : 0, dy = native ? 0 : p[1] - last[1], dt = Math.max(1, now - last[2])
      if (dy) wheel(start[0], start[1], dy, false)
      if (dx) wheel(start[0], start[1], dx, true)
      vx = dx / dt; vy = dy / dt; last = [...p, now]
    }
  })
  // held, the finger pans nothing: its moves are the page's
  canvas.addEventListener('touchmove', ev => { if (held && ev.cancelable) ev.preventDefault() }, { passive: false })
  canvas.addEventListener('pointerup', ev => {
    if (ev.pointerType !== 'touch' || !start) return
    clearTimeout(hold)
    const [x, y] = start
    start = null
    if (held) { mouse('up', held); held = null; return }
    if (asked) { late = asked; asked = null }
    if (!panning) { scrolls.sync(); mouse('down', [x, y]); mouse('up', [x, y]); return }
    if (native && !across) return
    let t = performance.now()
    const step = now => {
      const dt = now - t, k = Math.pow(0.995, dt); t = now; vx *= k; vy *= k
      const down = Math.abs(vy) >= 0.02, side = Math.abs(vx) >= 0.02
      if (!down && !side) return
      if (down) wheel(x, y, vy * dt, false)
      if (side) wheel(x, y, vx * dt, true)
      fling = requestAnimationFrame(step)
    }
    fling = requestAnimationFrame(step)
  })
  // the browser took the finger away: what it held is put back (Escape), the button let go
  canvas.addEventListener('pointercancel', () => {
    clearTimeout(hold); start = null
    if (asked) { late = asked; asked = null }
    if (held) { send({ Kind: 'key', Key: 'escape', Ctrl: false, Alt: false, Shift: false }); mouse('up', held); held = null }
  })
  // the page lifted something under the finger held still: the finger is the mouse now, unless it panned or left since,
  // when the lift is put back
  return {
    lifted () {
      if (asked && start && !panning) { held = asked; asked = null; mouse('move', held); return }
      const p = asked || late
      asked = late = null
      if (p) { send({ Kind: 'key', Key: 'escape', Ctrl: false, Alt: false, Shift: false }); mouse('up', p) }
    }
  }
}

// The scrollers of a page: a region that the browser scrolls by itself, on its compositor, as it scrolls a page of
// HTML: the wheel, a finger, the keys of the browser and its bar move what is painted already, without waiting for the
// page. It holds tiles, each as high as the region, that a painter of its own (an OffscreenCanvas, whose frames are
// given to the tiles as bitmaps, with no copy) paints from what the page drew there: those in sight at once, a tile
// above and one under on the next frame. The page's canvas, over it, leaves a hole where it shows. A scroller's place
// that takes the wheel itself (a table, a panel) keeps it: the wheel there goes to the page. The page hears where each
// scroller stands ('scrolled'), and asks it to stand elsewhere (a key, a view shown again) by the scroller's ask.
function scrollers(container, base, send, wheel, bar) {
  const all = new Map() // id -> {id, el, inner, zone, io, tiles: Map(k -> {c, ctx, sig}), x, y, w, h, H, ask, sigs, sigT, bytes, bg, pf, pt, takers, sent, due}
  let tp = early && early.tp, loaded = null, fv = null, tv = null, seen = new Set(), nested = new Map()
  const ratio = () => window.devicePixelRatio || 1
  const rgb = c => [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255, 1]
  const hex = c => '#' + (c | 0).toString(16).padStart(6, '0')
  const beside = s => s.soft ? 0 : bar // the width of its bar, which a soft one has over what it holds
  function make(id) {
    const el = document.createElement('div')
    // will-change: without it, Chrome at a device pixel ratio of 1 may keep the scroller in the page's layer and wait for
    // the page's frame to show each turn of the wheel (the first update of a scroll 37 ms, not 19 as over HTML)
    el.style.cssText = 'position:absolute;z-index:0;overflow-x:hidden;overflow-y:auto;scrollbar-gutter:stable;overscroll-behavior:contain;will-change:scroll-position;touch-action:pan-y pinch-zoom;user-select:none;-webkit-user-select:none'
    const inner = document.createElement('div')
    inner.style.cssText = 'position:relative;overflow:hidden;width:100%'
    el.appendChild(inner)
    container.insertBefore(el, base.canvas)
    // No listener of 'scroll': with one, the browser keeps each frame of a scroll for the page's own, so that what the
    // page moves as it scrolls moves with it, and a busy page slows the scroll. Instead a zone as high as the scroller,
    // where it stood when it was last told, is watched: a quarter of it out of sight, or all of it, and the page hears
    // where it stands (and at the end of a scroll).
    const zone = document.createElement('div')
    zone.style.cssText = 'position:absolute;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none'
    inner.appendChild(zone)
    const s = { id, el, inner, zone, tiles: new Map(), spare: [], down: true, x: 0, y: 0, w: 0, h: 0, H: 0, ask: -1, sigs: null, sigT: 0, bytes: null, bg: [0, 0, 0, 1], pf: null, pt: null, takers: [], said: '', sent: 0, due: false }
    s.io = new IntersectionObserver(() => moved(s), { root: el, threshold: [0, 0.25, 0.5, 0.75, 1] })
    s.io.observe(zone)
    s.end = () => moved(s)
    // no listener of the wheel that may stop it over a scroller (the browser would wait for the page before it
    // scrolls), but on the places that take it themselves
    all.set(id, s)
    return s
  }
  // A scroller without a bar at rest (web.Scroll's soft), whose ends fade into its ground where there is more: its thumb
  // shows while the mouse is over it, thin, over what it holds; each fade is a strip that stays at its end (sticky),
  // shown while that end of what it holds is out of sight, which the browser says by itself (no frame of the page).
  function softened(s, thumb, back) {
    const st = s.el.style, lit = () => { st.scrollbarColor = (s.over ? s.look : 'transparent') + ' transparent' }
    s.look = thumb
    st.scrollbarWidth = 'thin'; st.scrollbarGutter = 'auto'; lit()
    const ground = (d, way) => { d.strip.style.background = `linear-gradient(to ${way}, ${back}, ${back}00)` }
    if (!s.fades) {
      s.el.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse') { s.over = true; lit() } }, { passive: true })
      s.el.addEventListener('pointerleave', () => { s.over = false; lit() }, { passive: true })
      s.ends = new IntersectionObserver(es => { for (const x of es) for (const d of s.fades) if (d.at === x.target) d.strip.style.opacity = x.isIntersecting ? 0 : 1 }, { root: s.el })
      s.fades = ['top', 'bottom'].map(side => {
        const held = document.createElement('div'), strip = document.createElement('div'), at = document.createElement('div')
        held.style.cssText = `position:sticky;${side}:0;height:0;z-index:2;pointer-events:none`
        strip.style.cssText = `position:absolute;left:0;right:0;${side}:0;height:20px;opacity:0`
        at.style.cssText = `position:absolute;left:0;${side}:0;width:1px;height:1px;visibility:hidden;pointer-events:none`
        held.appendChild(strip); s.inner.appendChild(at)
        s.el.insertBefore(held, side === 'top' ? s.inner : null)
        return { strip, at }
      })
      for (const d of s.fades) s.ends.observe(d.at)
    }
    ground(s.fades[0], 'bottom'); ground(s.fades[1], 'top')
  }
  // Where the scroller stands, told to the page, its zone there; the tiles it now shows painted.
  function moved(s) {
    const y = s.el.scrollTop
    if (y !== s.sent) { s.down = y > s.sent; s.sent = y; send({ Kind: 'scrolled', Id: s.id, Y: y }) }
    zoned(s, y)
    tiles(s)
  }
  // moved by a transform, which the browser doesn't lay out again: the scroller's other children stay as they are
  function zoned(s, y) { const z = s.zone.style, h = Math.max(1, s.h); z.transform = `translateY(${y}px)`; if (s.zh !== h) { s.zh = h; z.height = h + 'px' } }
  // What each tile of the scroller s shows, as a number: its items (their numbers where they are, their texts) and
  // the clips over it, mixed in the order they paint. A tile whose number stays keeps its pixels when the page drew
  // again: a table that made its rows near the window again paints only the tiles where rows came.
  function signed(s) {
    const f = s.pf, tb = s.pt, u = new Uint32Array(f.buffer, f.byteOffset, f.length), T = s.h
    const n = Math.max(1, Math.ceil(s.H / T)), sig = new Uint32Array(n).fill(2166136261)
    const mix = (h, x) => Math.imul(h ^ x, 16777619) >>> 0
    const span = (y0, y1, h) => { const a = Math.max(0, Math.floor(y0 / T)), b = Math.min(n - 1, Math.floor(y1 / T)); for (let i = a; i <= b; i++) sig[i] = mix(sig[i], h) }
    const ox = [0], oy = [0]
    let k = 0, next = 0, d = 0
    const item = (k0, k1, dx, dy) => { let h = mix(mix(2166136261, Math.round(dx * 64)), Math.round(dy * 64)); for (let i = k0; i < k1; i++) h = mix(h, u[i]); return h }
    while (k < f.length) {
      const op = f[k], dx = ox[d], dy = oy[d]
      if (op === 1 || op === 2) { span(f[k + 2] + dy, f[k + 2] + dy + f[k + 4] - 0.01, item(k, k + 8, dx, dy)); k += 8 }
      else if (op === 3 || op === 9) {
        const len = f[k + (op === 3 ? 8 : 7)], start = op === 3 ? f[k + 7] : next, size = f[k + 3]
        let h = item(k, k + (op === 3 ? 10 : 9), dx, dy)
        for (let i = start; i < start + len; i++) h = mix(h, tb[i])
        span(f[k + 2] + dy - 2 - 0.1 * size, f[k + 2] + dy + 1.4 * size + 2, h) // its line, from its top (run)
        if (op === 9) next += len
        k += op === 3 ? 10 : 9
      } else if (op === 4 || op === 5) {
        const m = f[k + 1], p = k + (op === 4 ? 5 : 4), w = op === 4 ? f[k + 2] : 0
        let y0 = Infinity, y1 = -Infinity
        for (let j = 1; j < 2 * m; j += 2) { y0 = Math.min(y0, f[p + j]); y1 = Math.max(y1, f[p + j]) }
        span(y0 + dy - w, y1 + dy + w, item(k, p + 2 * m, dx, dy)); k = p + 2 * m
      } else if (op === 6 || op === 18) {
        d++; ox[d] = f[k + 1] + dx; oy[d] = f[k + 2] + dy
        if (f[k + 5]) span(oy[d], oy[d] + f[k + 4], item(k, k + 6, dx, dy)) // a clip: where it cuts
        k += 6
      } else if (op === 14) {
        // a shadow: what it shades, its box grown by its blur, its spread and its offset
        const g = f[k + 12] > 0 ? 0 : 1.5 * f[k + 8] + Math.max(f[k + 9], 0) + 1 + Math.abs(f[k + 7])
        span(f[k + 2] + dy - g, f[k + 2] + dy + f[k + 4] + g, item(k, k + 13, dx, dy)); k += 13
      } else if (op === 15 || op === 17) {
        // a shape: its box, its numbers and its path
        const len = f[k + (op === 15 ? 19 : 18)], start = op === 15 ? f[k + 18] : next
        let h = item(k, k + (op === 15 ? 20 : 19), dx, dy)
        for (let i = start; i < start + len; i++) h = mix(h, tb[i])
        span(f[k + 2] + dy - 1, f[k + 2] + dy + f[k + 4] + 1, h)
        if (op === 17) next += len
        k += op === 15 ? 20 : 19
      } else if (op === 16) { span(f[k + 2] + dy, f[k + 2] + dy + f[k + 4], item(k, k + 12, dx, dy)); k += 12
      } else if (op === 10 || op === 19) { const n = op === 10 ? 8 : 12; span(f[k + 2] + dy, f[k + 2] + dy + f[k + 4], item(k, k + n, dx, dy)); k += n // a picture (web/plus.js)
      } else if (op === 7) { d--; k += 1 }
      else k += op === 13 ? 8 : 1
    }
    s.sigs = sig; s.sigT = T
  }
  // The tile k of the scroller s, painted unless it shows what it showed: a canvas that a tile left (s.spare), else a
  // new one, placed by a transform, which the browser doesn't lay out again.
  function tile(s, k) {
    let t = s.tiles.get(k)
    if (!s.sigs || s.sigT !== s.h) signed(s)
    if (t && t.sig === s.sigs[k]) return
    const T = s.h, w = Math.max(1, s.w - beside(s)) // beside the bar, as the page laid its items out
    if (!t) {
      t = s.spare.pop()
      if (!t) {
        const c = document.createElement('canvas')
        c.style.cssText = `position:absolute;left:0;top:0;width:${w}px;height:${T}px`
        t = { c, ctx: c.getContext('bitmaprenderer'), sig: -1 }
        s.inner.appendChild(c)
      }
      t.c.style.transform = `translateY(${k * T}px)`
      s.tiles.set(k, t)
    }
    if (!tp) tp = painter(new OffscreenCanvas(1, 1))
    tp.resize(w, T, ratio())
    if (loaded !== s.bytes) { tp.load(s.bytes); loaded = s.bytes }
    tp.part(0, s.pf.length, 0, 0, -k * T, s.bg)
    t.ctx.transferFromImageBitmap(tp.transfer())
    t.sig = s.sigs[k]
  }
  // The tiles of the scroller: those in sight painted now; those a window above and under after the frame, one a task
  // (soon), so that no frame waits for them and the wheel finds them painted; those further away leave, their canvas
  // emptied (its memory given back) and kept for a tile to come.
  function tiles(s) {
    if (!s.bytes || !s.pf || s.h <= 0 || s.w <= 0) return // without its items (stale) until the next frame
    const T = s.h, top = s.el.scrollTop, n = Math.max(1, Math.ceil(s.H / T))
    const v0 = Math.min(n - 1, Math.floor(top / T)), v1 = Math.min(n - 1, Math.floor((top + s.h - 1) / T))
    const a = Math.max(0, v0 - 1), b = Math.min(n - 1, v1 + 1)
    for (let k = v0; k <= v1; k++) tile(s, k)
    for (const [k, t] of s.tiles) if (k < a - 1 || k > b + 1) { t.ctx.transferFromImageBitmap(null); t.sig = -1; s.tiles.delete(k); s.spare.push(t) }
    if (ahead(s) !== null) soon(s)
  }
  // The tile a window above or under those in sight that isn't painted as it shows: the one the scroller goes towards,
  // else the one behind it when it has no pixels at all; null when there is none. The tile behind keeps the pixels it
  // had in sight even when the page no longer makes all its rows (a table as tall as its rows makes those near the
  // window only): painted again then, it would show fewer rows, for nothing; once back in sight it is painted as it
  // shows if that differs (tiles).
  function ahead(s) {
    const T = s.h, top = s.el.scrollTop, n = Math.max(1, Math.ceil(s.H / T))
    const v0 = Math.min(n - 1, Math.floor(top / T)), v1 = Math.min(n - 1, Math.floor((top + s.h - 1) / T))
    if (!s.sigs || s.sigT !== s.h) signed(s)
    const to = s.down ? v1 + 1 : v0 - 1, back = s.down ? v0 - 1 : v1 + 1
    if (to >= 0 && to < n) { const t = s.tiles.get(to); if (!t || t.sig !== s.sigs[to]) return to }
    if (back >= 0 && back < n && !s.tiles.has(back)) return back
    return null
  }
  const later = new MessageChannel(), queue = []
  let posted = false
  const post = () => { if (!posted && queue.length) { posted = true; later.port2.postMessage(0) } }
  function soon(s) { if (!s.due) { s.due = true; queue.push(s); post() } }
  later.port1.onmessage = () => {
    posted = false
    const s = queue.shift()
    if (!s) return
    // behind the tasks the page posted meanwhile first (web.Ahead, which may make the rows that the tile shows), then
    // only while no frame of the page waits, whose end asks again: a tile is painted once its rows are made
    if (!s.hop) { s.hop = true; queue.push(s); post(); return }
    s.hop = false; s.due = false
    if (glue && glue.pending()) { post(); return }
    if (all.get(s.id) === s && s.bytes && s.pf && s.h > 0) { const k = ahead(s); if (k !== null) { tile(s, k); if (ahead(s) !== null) soon(s) } }
    post()
  }
  const same = (a, b) => { if (!a || a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true }
  // A frame of the page begins: its bytes, whose scrollers' items are compared with what their tiles show.
  function frame(bytes) {
    const head = new Uint32Array(bytes.buffer, bytes.byteOffset, 2)
    fv = new Float32Array(bytes.buffer, bytes.byteOffset + 8, head[0]); tv = new Uint8Array(bytes.buffer, bytes.byteOffset + 8 + head[0] * 4, head[1])
    seen = new Set(); nested = new Map()
    return bytes
  }
  // A scroller of the draw list, at k of its numbers ([12, id, x, y, w, h, height, askY, ask, numbers, text bytes,
  // background, thumb], then its items): its hole in the page's canvas, its place, its height, where the page asks it
  // to stand, and its items, kept when they changed. Where its items end: [k, next].
  function scroller() {
    return (f, k, next, dx, dy) => {
      const id = f[k + 1], x = f[k + 2] + dx, y = f[k + 3] + dy, w = f[k + 4], h = f[k + 5], H = f[k + 6], nf = f[k + 9], nt = f[k + 10]
      const hole = base.hole(x, y, w, h, rgb(f[k + 11]))
      const s = all.get(id) || make(id)
      s.hole = hole
      seen.add(id)
      const st = s.el.style
      if (s.x !== x || s.y !== y) { st.left = x + 'px'; st.top = y + 'px'; s.x = x; s.y = y }
      if (s.w !== w || s.h !== h) {
        st.width = w + 'px'; st.height = h + 'px'; s.w = w; s.h = h; zoned(s, s.sent)
        for (const t of s.tiles.values()) t.c.remove()
        for (const t of s.spare) t.c.remove()
        s.tiles.clear(); s.spare = []
      }
      if (s.H !== H) { s.inner.style.height = H + 'px'; s.H = H; s.sigs = null }
      const bg = f[k + 11], thumb = f[k + 12]
      const wasSoft = s.soft
      s.soft = thumb < 0
      if (s.bgc !== bg || s.thumb !== thumb) {
        s.bg = rgb(bg); s.bgc = bg; s.thumb = thumb; st.background = s.up ? 'transparent' : hex(bg)
        if (s.soft) softened(s, hex(-1 - thumb), hex(bg)); else st.scrollbarColor = hex(thumb) + ' ' + hex(bg)
        if (wasSoft !== s.soft) for (const t of s.tiles.values()) t.sig = -1
      }
      const k0 = k + 13, k1 = k0 + nf, pf = fv.subarray(k0, k1), pt = tv.subarray(next, next + nt)
      if (!same(s.pf, pf) || !same(s.pt, pt)) {
        // its items changed: kept as a draw list of their own (its numbers, its texts), its tiles painted again
        const own = new Uint8Array(8 + nf * 4 + nt)
        new Uint32Array(own.buffer, 0, 2).set([nf, nt])
        s.pf = new Float32Array(own.buffer, 8, nf); s.pf.set(pf)
        s.pt = new Uint8Array(own.buffer, 8 + nf * 4, nt); s.pt.set(pt)
        s.bytes = own; s.sigs = null
      }
      if (f[k + 8] !== s.ask) { s.ask = f[k + 8]; s.el.scrollTop = f[k + 7]; s.sent = s.el.scrollTop; zoned(s, s.sent) }
      return [k1, next + nt]
    }
  }
  // A place of a scroller that takes the wheel itself: [13, id, x, y, w, h, up, down], x and y in its items' own.
  function place13(f, k) {
    const id = f[k + 1]
    if (!nested.has(id)) nested.set(id, [])
    nested.get(id).push([f[k + 2], f[k + 3], f[k + 4], f[k + 5], f[k + 6], f[k + 7]])
  }
  // The places of the scroller s that take the wheel themselves, each a box over its tiles, which moves with them:
  // the wheel there goes to the page when the place can go that way, else the browser scrolls s. Those in the window
  // (scroller -1: a dialog, a menu, a panel of a page that doesn't scroll), in a box of their own over the scrollers.
  // Only these boxes have a listener of the wheel, which may stop it: the browser waits for the page there alone, and
  // elsewhere doesn't even send it the wheel, which it scrolls with on its compositor, as over HTML.
  const win = { inner: document.createElement('div'), takers: [], said: '' }
  // cut at the window: a place under its bottom would make the document taller, and the wheel would then scroll it whole
  win.inner.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0;z-index:1;pointer-events:none;overflow:hidden;overflow:clip'
  container.insertBefore(win.inner, base.canvas)
  // Is there under the mouse, below what slides across alone, a place of s that goes the way of the wheel ev? The page
  // scrolls it then: the browser gives the wheel to the box on top, and to none beneath.
  function under(s, ev) {
    return s.takers.some(t => {
      if (t.n[4] === 2 || !(ev.deltaY < 0 ? t.n[4] : t.n[5])) return false
      const r = t.getBoundingClientRect()
      return ev.clientX >= r.left && ev.clientX < r.right && ev.clientY >= r.top && ev.clientY < r.bottom
    })
  }
  function takers(s, ns) {
    const said = ns.join(';')
    if (said === s.said) return
    s.said = said
    while (s.takers.length > ns.length) s.takers.pop().remove()
    while (s.takers.length < ns.length) {
      const d = document.createElement('div')
      d.style.cssText = 'position:absolute;z-index:1;pointer-events:auto'
      d.addEventListener('wheel', ev => { const n = d.n; if (n[4] === 2) { if (!ev.ctrlKey && (ev.shiftKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY))) wheel(ev, true); else if (!ev.ctrlKey && under(s, ev)) wheel(ev); return } if (!ev.ctrlKey && (ev.deltaY < 0 ? n[4] : n[5])) wheel(ev) }, { passive: false })
      s.inner.appendChild(d); s.takers.push(d)
    }
    ns.forEach((n, i) => { const d = s.takers[i]; d.n = n; Object.assign(d.style, { left: n[0] + 'px', top: n[1] + 'px', width: n[2] + 'px', height: n[3] + 'px' }) })
  }
  // The frame painted: the scrollers it no longer holds leave, the tiles of the others are painted as they show.
  function done() {
    const cov = base.covered()
    for (const [id, s] of all) {
      if (!seen.has(id)) { s.io.disconnect(); if (s.ends) s.ends.disconnect(); s.el.remove(); all.delete(id); continue }
      // over the canvas where nothing is painted over it, transparent on the canvas's hole, which holds its background
      // (filled); under it where something is (z-index 2 or 0, the canvas 1), opaque, shown through the hole
      const up = cov[s.hole] === false
      // the end of a scroll told to the page only while something is drawn over the scroller (a popup, a menu, which
      // follow their field): a listener of scrollend makes the browser's thread wait for the page's at each scroll's
      // end; else the page hears where the scroller stands by the zone, and before each press, key and move
      if (s.up !== up) {
        s.up = up; s.el.style.zIndex = up ? 2 : 0; s.el.style.background = up ? 'transparent' : hex(s.bgc)
        if (up) s.el.removeEventListener('scrollend', s.end); else s.el.addEventListener('scrollend', s.end, { passive: true })
      }
      takers(s, nested.get(id) || [])
      tiles(s)
    }
    takers(win, nested.get(-1) || [])
  }
  // The scroller an event is in, or null.
  function at(target) { for (const s of all.values()) if (s.el === target || s.el.contains(target)) return s; return null }
  // Each scroller's place told to the page before a press of the mouse or a key, so that it finds what is under it,
  // and a key moves from where the page stands.
  function sync() { for (const s of all.values()) if (s.el.scrollTop !== s.sent) moved(s) }
  // Is the press on a scroller's own bar, the browser's?
  const onBar = (s, ev) => ev.target === s.el && ev.offsetX >= s.el.clientWidth
  // The tiles painted again at the next frame, their items the same: the icons came, which they lacked.
  const stale = () => { for (const s of all.values()) { s.pf = null; s.pt = null; for (const t of s.tiles.values()) t.sig = -1 } }
  // The box of the scroller whose node is sid ('s' and its id) that holds what the page mirrors of it, or null.
  const holder = sid => { const s = all.get(Number(String(sid).slice(1))); return s ? s.inner : null }
  // Is the point x, y of the window where each scroller that holds the element el shows it: inside the scroller's own
  // box, its window on what it holds, not inside what it holds, which is as high as all of it and moves as it scrolls?
  function shows(el, x, y) {
    for (const s of all.values()) {
      if (!s.el.contains(el)) continue
      const r = s.el.getBoundingClientRect()
      if (x < r.left || x >= r.right || y < r.top || y >= r.bottom) return false
    }
    return true
  }
  return { frame, scroller, place13, done, at, sync, onBar, stale, holder, shows }
}

// The glue of the page: one canvas, its painter, its hidden DOM, and the channel of the page's events.
let glue = null

// The painter of the page's canvas, made as this module loads: the loader imports it while the page's WebAssembly
// compiles, so that the browser sets up WebGL meanwhile, the longest part of a first paint in Chrome without a GPU.
// Start makes it if it couldn't be made here, and says why. So is the painter of the scrollers' tiles, which the first
// frame of a page with a scroller needs: made in that frame, it cost it 6 to 12 ms (Chrome 153, Intel HD 4600).
const early = (() => {
  const canvas = typeof document === 'object' ? document.querySelector('canvas') : null
  if (!canvas) return null
  let p = null, tp = null
  try { p = painter(canvas) } catch (e) { return null }
  try { if (typeof OffscreenCanvas === 'function') tp = painter(new OffscreenCanvas(1, 1)) } catch (e) { }
  return { canvas, p, tp }
})()
const dec = new TextDecoder()
const text = b => typeof b === 'string' ? b : dec.decode(b)

// Sets up the canvas of the page (the first <canvas> of the document): it fills its parent, the events go to the page
// on events, as JSON text or, with form "lists", as lists. Gives the page its width, height, origin and first path.
const listed = e => e.Kind === 'mouse' ? ['mouse', e.Action, e.X, e.Y, e.Button, e.Amount, e.Touch === true, e.Across === true, e.Ctrl === true, e.Shift === true, ...(e.Hold === true ? [true] : [])] : e.Kind === 'key' ? ['key', e.Key, e.Ctrl, e.Alt, e.Shift, ...(e.Text ? [e.Text] : e.Loose ? [true] : [])]
  : e.Kind === 'text' ? ['text', e.Text, ...(e.Loose ? [true] : [])] : e.Kind === 'scheme' ? ['scheme', e.Dark] : e.Kind === 'nav' ? ['nav', e.Path] : e.Kind === 'told' ? ['told', e.Message]
  : e.Kind === 'scrolled' ? ['scrolled', e.Id, e.Y] : e.Kind === 'focus' ? ['focus', e.Id] : e.Kind === 'fonts' ? ['fonts'] : e.Kind === 'finger' ? ['finger'] : e.Kind === 'drawn' ? ['drawn', e.Way, e.X, e.Y] : e.Kind === 'motion' ? ['motion', e.Still] : e.Kind === 'prefs' ? ['prefs', e.Contrast, e.Colors, e.Text] : ['resize', e.Width, e.Height]
// Where the routes are in the address. A page whose canvas says data-base, the path of the page in its site ("" at the
// root, "/admin" under it), has its routes as the paths under it, with the History API: /admin/users for the route
// /users, as React Router's BrowserRouter (MIT) does; the server gives the page for each of those paths (Centauri's
// fronts do). Without data-base, a page opened alone, the route is after the # of the address (page.html#/users/42).
let base = null
const inBase = path => base !== null && (path === base || path.startsWith(base + '/'))
// The route in the address, or null when it holds none.
const routeOf = () => {
  if (base === null) return location.hash.startsWith('#/') ? decodeURIComponent(location.hash.slice(1)) : null
  if (!inBase(location.pathname)) return null
  let r = location.pathname.slice(base.length)
  try { r = decodeURIComponent(r) } catch (e) { }
  if (r.length > 1 && r.endsWith('/')) r = r.slice(0, -1)
  return (r || '/') + location.search
}
// The address of a route: after the base, or after the #.
const addressOf = route => base === null ? '#' + route : route === '/' && base !== '' ? base : base + encodeURI(route)
// An address of the web or of mail; not javascript:, data: or any other scheme, which an href made of what a person
// typed could hold.
const WEB = /^(https?|mailto):/i
// A link of the hidden DOM: the address of its route, as the browser shows it on hover and opens it in a new tab, or
// an address of the web or of mail (as the browser resolves it) as it is; null for any other href, which a screen
// reader must not follow.
const hrefOf = href => {
  if (typeof href !== 'string') return null
  if (href.startsWith('/')) return addressOf(href)
  try { return WEB.test(new URL(href, location.href).href) ? href : null } catch (e) { return null }
}
// Whether a link opens in a new tab (Ctrl or Cmd with a click or Enter, the middle button): a route of the page (its
// href, raw, a path or after a #, from hrefOf) or an address of the web or of mail, href as the browser resolved it.
const opens = (raw, href) => typeof raw === 'string' && (raw.startsWith('/') || raw.startsWith('#') || WEB.test(href))
// The browser's own keys always reach it, as in Flutter web, which lets a key through unless the app handled it; the
// page's answer comes after the key is gone, so a short list stands in: Alt+Left and Alt+Right (Back and Forward, which
// the page follows by the address), F5 and F11 and F12, Ctrl or Cmd with R (reload), L (the address bar), and + - = 0
// (zoom, with or without Shift, whatever the layout makes of them: the key's code counts too), and Shift with I, J, C
// (the developer tools). Every other key is the page's.
const writesIn = el => el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' // a field of the hidden DOM
const ZOOM = /^(Digit0|Numpad0|Equal|Minus|NumpadAdd|NumpadSubtract)$/
const browsers = ev => {
  const k = ev.key.toLowerCase(), cmd = ev.ctrlKey || ev.metaKey
  if (ev.altKey && !cmd && !ev.shiftKey) return k === 'arrowleft' || k === 'arrowright'
  if (/^f(5|11|12)$/.test(k)) return true
  if (!cmd || ev.altKey) return false
  if (k.length === 1 && '+-=0'.includes(k) || ZOOM.test(ev.code || '')) return true
  return k.length === 1 && (ev.shiftKey ? 'ijcr' : 'rl').includes(k)
}
// The keys that a page leaves to the browser and to the system (web.App's yields): the lists of src/web/reserved.ce, given once by Yield. yielded, is the key of
// ev one of them, writing when a field of the browser has it, plain one of a line, whose text has no bold nor link? Its name there: C- Ctrl or Cmd, M- Alt, S- Shift, @ any letter, # any digit.
let left = null, menued = false
const toldText = b => typeof b === 'string' ? b : dec.decode(b)
export function Yield(lists) { const l = JSON.parse(toldText(lists)); left = { who: new Set(l.Who), text: new Set(l.Text), page: new Set(l.Page) }; yielded.on = true }
export function Warn(words) { console.warn(toldText(words)) }
export function Menued(on) { menued = on }
const yielded = (ev, writing, plain) => {
  if (!left || typeof ev.key !== 'string') return false
  if (ev.metaKey && !MAC) return true
  const cmd = ev.ctrlKey || ev.metaKey, code = ev.code || ''
  // Option with an arrow goes by words on a Mac, Ctrl+A and Ctrl+E to the ends of a line: every text's there, no browser's
  if (MAC && writing && (ev.altKey && !cmd && ev.key.startsWith('Arrow') || ev.ctrlKey && !ev.metaKey && /^[ae]$/i.test(ev.key))) return false
  if (MAC && !writing && ev.metaKey && (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight')) return true // Back and Forward of Safari
  let k = KEYS[ev.key] || (ev.key === 'ContextMenu' ? 'menu' : ev.key.toLowerCase())
  if ((cmd || ev.altKey) && /^(Digit|Numpad)\d$/.test(code)) k = code.slice(-1)
  else if (cmd && ZOOM.test(code) && !/0$/.test(code)) k = code === 'Equal' ? '=' : code.endsWith('Add') ? '+' : '-'
  const low = (cmd ? 'C-' : '') + (ev.altKey ? 'M-' : '') + (ev.shiftKey && (k.length > 1 || cmd || ev.altKey) ? 'S-' : ''), name = low + k
  if ((writing && !plain ? left.text : left.page).has(name)) return false
  return left.who.has(name) || low !== '' && k.length === 1 && left.who.has(low + (/\d/.test(k) ? '#' : k.toLowerCase() !== k.toUpperCase() ? '@' : k))
}
export function Start(events, form, net) {
  const canvas = document.querySelector('canvas')
  canvas.style.display = 'block'
  if (canvas.dataset.base !== undefined) {
    base = canvas.dataset.base.replace(/\/+$/, '')
    // an address of before, with its route after a # (/admin#/users), becomes the route's own address
    if (location.hash.startsWith('#/')) try { history.replaceState(null, '', addressOf(decodeURIComponent(location.hash.slice(1)))) } catch (e) { }
  }
  const p = early && early.canvas === canvas ? early.p : painter(canvas)
  const layer = document.createElement('div')
  layer.style.cssText = 'position:absolute;left:0;top:0;z-index:2;pointer-events:none;overflow:hidden;contain:strict'
  // what a screen reader reads of the page is its main part: a landmark that holds all of it
  layer.setAttribute('role', 'main')
  // the events are the container's: the canvas, over the scrollers, lets them through to them
  const box = canvas.parentNode
  more.canvas = canvas // the page's own, for web/plus.js: its scrollers have theirs, before it in the document
  box.style.position = 'relative'
  box.style.touchAction = 'none'
  // the system's forced colors are painted by the page itself (its theme in them): the browser leaves the canvas and the
  // hidden DOM over it as they are, which it would otherwise paint in them, over the page (forced-color-adjust, inherited)
  box.style.forcedColorAdjust = 'none'
  Object.assign(canvas.style, { position: 'relative', zIndex: 1, pointerEvents: 'none' })
  // the canvas shows what the layer says, which a screen reader reads: the canvas itself is no part of the page for it
  canvas.setAttribute('aria-hidden', 'true')
  box.appendChild(layer)
  // where a word the page says reaches a screen reader when the browser has no document.ariaNotify (Notify): a polite
  // region and an alert, unseen, after the layer and no part of it
  regions = {}
  for (const role of ['status', 'alert']) {
    const r = document.createElement('div')
    r.setAttribute('role', role)
    if (role === 'status') { r.setAttribute('aria-live', 'polite'); r.setAttribute('aria-atomic', 'true') }
    r.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap'
    box.appendChild(r)
    regions[role] = r
  }
  const send = form !== undefined && text(form) === 'lists' ? e => events.send(listed(e)) : e => events.send(JSON.stringify(e))
  more.tell = m => send({ Kind: 'told', Message: m }) // a message of the controls' glue (web/plus.js), when a page has them
  // what is under the canvas, but the scrollers: what the mouse presses there
  const under = document.createElement('div')
  under.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0;z-index:0'
  box.insertBefore(under, canvas)
  // the width of the browser's scroll bars, which the page is laid out beside (0 where they float over it)
  const probe = document.createElement('div')
  probe.style.cssText = 'position:absolute;visibility:hidden;overflow-y:scroll;width:100px;height:50px'
  box.appendChild(probe)
  const bar = probe.offsetWidth - probe.clientWidth
  probe.remove()
  const scrolls = scrollers(box, p, send, (ev, across) => wheel(ev, across), bar)
  // a key goes to the page after where each scroller stands, which the browser may have moved since it last told
  const mirrored = mirror(layer, { event: e => { if (e.Kind === 'key') scrolls.sync(); send(e) }, scroller: sid => scrolls.holder(sid), yielded })
  let asked = false
  const r = box.getBoundingClientRect()
  glue = { p, mirrored, events, box, scrolls, asked: 0, called: 0, pending: () => asked, wake () { if (!asked) { asked = true; requestAnimationFrame(t => { asked = false; glue.asked = t; glue.called = performance.now(); events.send('frame') }) } } }
  p.resize(r.width, r.height, window.devicePixelRatio || 1)
  Object.assign(layer.style, { width: r.width + 'px', height: r.height + 'px' })
  // A new size: the page lays itself out and paints at once, in this same frame (the observer runs before the browser
  // paints, and the page answers in the microtasks after it); the canvas takes the size as that paint comes (Paint), so
  // that no frame shows it cleared or stretched.
  let first = true
  new ResizeObserver(entries => {
    if (first) { first = false; return }
    const r = canvas.parentNode.getBoundingClientRect(), d = entries[0].devicePixelContentBoxSize
    glue.size = [r.width, r.height, window.devicePixelRatio || 1, d ? d[0].inlineSize : 0, d ? d[0].blockSize : 0]
    Object.assign(layer.style, { width: r.width + 'px', height: r.height + 'px' })
    send({ Kind: 'resize', Width: r.width, Height: r.height })
  }).observe(canvas.parentNode)
  // The keyboard on the screen: the page is as high as what it leaves, so that what stands at its foot is over it
  const vv = window.visualViewport
  if (vv) {
    const was = [box.style.height, box.style.transform]
    const room = () => {
      const up = vv.scale < 1.05 && innerHeight - vv.height > 100 && writes(document.activeElement || box)
      box.style.height = up ? vv.height + 'px' : was[0]
      box.style.transform = up && vv.offsetTop > 0 ? 'translateY(' + vv.offsetTop + 'px)' : was[1]
    }
    vv.addEventListener('resize', room); vv.addEventListener('scroll', room)
  }
  // A new ratio of the device's pixels (the page zoomed, the window on another screen), whether its size in css pixels
  // changed or not: the canvas takes it at its next paint, and every box is laid out again, as when the fonts come, the
  // texts being measured as drawn at it.
  const ratioWatched = () => {
    if (typeof matchMedia !== 'function') return
    matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`).addEventListener('change', () => {
      const r = canvas.parentNode.getBoundingClientRect()
      // a new size of the same frame loses its device's sizes, which were at the old ratio
      if (!glue.size) glue.size = [r.width, r.height, window.devicePixelRatio || 1, 0, 0]
      else { glue.size[2] = window.devicePixelRatio || 1; glue.size[3] = glue.size[4] = 0 }
      scrolls.stale()
      send({ Kind: 'fonts' })
      ratioWatched()
    }, { once: true })
  }
  ratioWatched()
  const at = ev => { const r = canvas.getBoundingClientRect(); return [Math.floor(ev.clientX - r.left), Math.floor(ev.clientY - r.top)] }
  // the input in focus keeps it: the page moves focus; a scroller's bar is the browser's
  box.addEventListener('mousedown', ev => { const s = scrolls.at(ev.target); if (!s || !scrolls.onBar(s, ev)) ev.preventDefault() })
  // A link (or a row of an outliner that is one) pressed with Ctrl, Cmd or the middle button opens in a new tab, as a
  // link of a web page does; the page doesn't see that press. The links are those of the layer and of the scrollers
  // (the page's, whose nodes live in it), where the scroller shows them: a link scrolled out of its scroller's box,
  // under a header or the band of keys, isn't pressed there. What is over the page holds the press: in a dialog, a
  // menu or a list that the press is in, the topmost (the last of the hidden DOM), only what is inside it is pressed,
  // and a modal dialog leaves nothing of the page under it to press. The link of a row that goes to a route (web.Row's
  // to) stands over the whole row: of the links and the controls under the press, the smallest is the one pressed, so
  // that a button inside the row is pressed as itself.
  const CONTROLS = 'a[href], button, input, textarea, [role=button], [role=combobox], [role=checkbox], [role=radio], [role=switch], [role=tab], [role=slider], [role=option], ' +
    '[role=treeitem], [role=menuitem], [role=menuitemcheckbox], [role=menuitemradio]'
  const OVER = '[role=dialog], [role=alertdialog], [role=menu], [role=listbox]'
  const inside = (ev, r) => ev.clientX >= r.left && ev.clientX < r.right && ev.clientY >= r.top && ev.clientY < r.bottom
  const showsAt = (ev, el) => inside(ev, el.getBoundingClientRect()) && scrolls.shows(el, ev.clientX, ev.clientY)
  const linkAt = ev => {
    let over = null
    for (const el of box.querySelectorAll(OVER)) if (showsAt(ev, el)) over = el
    const modal = [...box.querySelectorAll('[aria-modal=true]')].pop()
    // a modal dialog: a press outside it and outside what came over it (a menu of its own) presses nothing
    if (modal && !(over && (modal.contains(over) || modal.compareDocumentPosition(over) & Node.DOCUMENT_POSITION_FOLLOWING))) return null
    let best = null, least = Infinity
    for (const el of (over || box).querySelectorAll(CONTROLS)) {
      const r = el.getBoundingClientRect()
      // the box of the control, or a later part of a link of a text cut across lines (its Parts, from its box)
      const part = el._parts ? el._parts.map(([dx, dy, w, h]) => ({ left: r.left + dx, top: r.top + dy, right: r.left + dx + w, bottom: r.top + dy + h }))
        .find(q => inside(ev, q)) : undefined
      const at = inside(ev, r) ? r : part, area = at ? (at.right - at.left) * (at.bottom - at.top) : Infinity
      if (at && area < least && scrolls.shows(el, ev.clientX, ev.clientY)) {
        best = el
        least = area
      }
    }
    return best && best.matches('a[href]') ? best : null
  }
  let opened = false
  box.addEventListener('pointerdown', ev => {
    opened = false
    if (ev.button !== 1 && !ev.ctrlKey && !ev.metaKey) return
    const a = linkAt(ev)
    if (!a) return
    opened = true; ev.preventDefault(); ev.stopImmediatePropagation()
    if (opens(a.getAttribute('href'), a.href)) window.open(a.href, '_blank', 'noopener')
  })
  for (const [name, action] of [['pointerdown', 'down'], ['pointerup', 'up'], ['pointermove', 'move']])
    box.addEventListener(name, ev => {
      if (ev.pointerType === 'touch') return
      if (opened && action !== 'move') { if (action === 'up') opened = false; return }
      const s = scrolls.at(ev.target)
      if (s && action === 'down' && scrolls.onBar(s, ev)) return
      scrolls.sync()
      // a press says the keys held, as a grid's rows chosen one by one (Ctrl) or in a run (Shift), a link of a text
      // area followed (Ctrl or Cmd)
      const [x, y] = at(ev); send(action === 'down' ? { Kind: 'mouse', Action: action, X: x, Y: y, Button: ev.button + 1, Amount: 0, Ctrl: ev.ctrlKey || ev.metaKey, Shift: ev.shiftKey }
        : { Kind: 'mouse', Action: action, X: x, Y: y, Button: ev.button + 1, Amount: 0 })
    })
  document.documentElement.addEventListener('pointerleave', ev => { if (ev.pointerType !== 'touch') send({ Kind: 'mouse', Action: 'left', X: 0, Y: 0, Button: 0, Amount: 0 }) })
  addEventListener('popstate', () => { const p = routeOf(); send({ Kind: 'nav', Path: p === null ? (canvas.dataset.path || '/') : p }) })
  // A link of the hidden DOM that a screen reader follows (a click on it, which the mouse never gives: the layer lets
  // it through) goes to its route in the page, as a link of a single-page app does, not to the server: one of this
  // origin, under the base, whose last part names no file (the server's rule for the page's paths).
  layer.addEventListener('click', ev => {
    const a = ev.target instanceof Element ? ev.target.closest('a[href]') : null
    if (base === null || !a || ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || a.target === '_blank') return
    const u = new URL(a.href, location.href)
    if (u.origin !== location.origin || !inBase(u.pathname) || u.pathname.split('/').pop().includes('.')) return
    ev.preventDefault()
    if (u.pathname + u.search !== location.pathname + location.search) history.pushState(null, '', u.pathname + u.search)
    send({ Kind: 'nav', Path: routeOf() || '/' })
  })
  addEventListener('beforeunload', ev => { if (unsaved) { ev.preventDefault(); ev.returnValue = '' } })
  // The wheel by its pixels (a notch is 48 as Amount 1), as fine as a touchpad gives them, over a place that takes it
  // and can go that way (scrollers()): the browser scrolls nothing under it. Elsewhere the browser scrolls its
  // scrollers, or nothing; Ctrl and the wheel zoom the page, as over HTML.
  const unit = ev => ev.deltaMode === 1 ? 40 : ev.deltaMode === 2 ? canvas.clientHeight : 1
  function wheel(ev, across) {
    if (ev.cancelable) ev.preventDefault()
    scrolls.sync()
    const [x, y] = at(ev); send({ Kind: 'mouse', Action: 'wheel', X: x, Y: y, Button: 0, Amount: -(across ? ev.deltaX || ev.deltaY : ev.deltaY) * unit(ev) / 48, ...(across && { Across: true }) })
  }
  glue.touch = touch(box, at, send, scrolls)
  if (net) {
    // The network as the browser sees it, for the live screen: offline at once, online and a tab shown again try now.
    addEventListener('online', () => net.send('online'))
    addEventListener('offline', () => net.send('offline'))
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') net.send('now') })
  }
  // Is el a field of the browser, of this page or of the one around it, which takes what is typed?
  const writes = el => el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable === true
  window.addEventListener('keydown', ev => {
    // a keydown without a key (some an autofill or an extension sends) is none of the page's
    if (typeof ev.key !== 'string' || ev.target.tagName === 'INPUT' || browsers(ev) || yielded(ev, writes(ev.target))) return
    // Ctrl or Cmd and Enter on the link in focus opens it in a new tab, as on a link of a web page, where the browser
    // lets a page open one; the page doesn't hear it
    const a = document.activeElement
    if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey) && a && a.matches && a.matches('a[href]') && box.contains(a)) {
      ev.preventDefault(); if (opens(a.getAttribute('href'), a.href)) window.open(a.href, '_blank', 'noopener'); return
    }
    const k = keyName(ev, false)
    // a key that types, though no field has the browser's focus: the page may have given it to one since (a click), which
    // the browser is told a moment later. The page types it there, or takes the key as one of its own
    const types = ev.key.length === 1 && !ev._typed && !writes(ev.target) && !ev.isComposing && (ev.getModifierState('AltGraph') || !(ev.ctrlKey || ev.metaKey || ev.altKey))
    // Ctrl+V: the browser's paste comes after it, for a field that the page gave the focus to since
    if (k === 'v' && !writes(ev.target) && (ev.ctrlKey || ev.metaKey) && !ev.altKey) { scrolls.sync(); send({ ...keyOf(k, ev), Loose: true }) }
    else if (k) { ev.preventDefault(); scrolls.sync(); send(types ? { ...keyOf(k, ev), Text: ev.key } : keyOf(k, ev)) }
    else if (types) send({ Kind: 'text', Text: ev.key, Loose: true })
  })
  // the Menu key and Shift+F10, left to the browser, ask it for a menu: ours, where a right click opens one
  window.addEventListener('contextmenu', ev => {
    if (!left || !menued || ev.button === 2 && ev.detail !== 0 || ev.pointerType === 'mouse' || ev.pointerType === 'touch') return
    ev.preventDefault(); send({ Kind: 'key', Key: 'menu', Ctrl: false, Alt: false, Shift: false, Asked: true })
  })
  // a paste while no field has the browser's focus: for the one the page gave it to since the last frame, if any
  window.addEventListener('paste', ev => {
    const c = ev.clipboardData
    // files pasted in a field that takes only text go to the page, which may have a place for them
    if (!c || ev.defaultPrevented || writes(ev.target) && !(more.pasted && c.files.length && !c.getData('text/plain'))) return
    if (more.pasted) more.pasted(c); else if (c.getData('text/plain')) send({ Kind: 'text', Text: c.getData('text/plain').replace(/\r?\n/g, ' '), Loose: true })
  })
  // the icons left out while their font loaded: the same size sent again, which paints the page again
  const again = () => { if (iconsMissed.size) { iconsMissed.clear(); scrolls.stale(); const r = canvas.parentNode.getBoundingClientRect(); send({ Kind: 'resize', Width: r.width, Height: r.height }) } }
  addEventListener('ceres-icons', again)
  // the fonts of a page theme loaded (Fonts): the page laid out again in them, the scrollers' tiles painted again too
  addEventListener('ceres-fonts', () => { scrolls.stale(); send({ Kind: 'fonts' }) })
  // a screen whose pointer is a finger (a phone, a tablet without a mouse) says so once the page is there, before any touch:
  // what a mouse finds by hovering shows at once
  if (typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches && matchMedia('(hover: none)').matches) setTimeout(() => send({ Kind: 'finger' }), 0)
  const scheme = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null
  if (scheme) scheme.addEventListener('change', () => send({ Kind: 'scheme', Dark: scheme.matches }))
  // the system's setting of less motion: nothing moves while it is on (web.Motion), and the page hears it change
  const still = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null
  if (still) still.addEventListener('change', () => send({ Kind: 'motion', Still: still.matches }))
  // the system's settings of what can be seen: a stronger contrast, its forced colors (as Windows' contrast themes), the
  // size of its text; the page hears each change, and a change of the system's dark or light while its colors are
  // forced, which changes them
  const stronger = typeof matchMedia === 'function' ? matchMedia('(prefers-contrast: more)') : null
  const forced = typeof matchMedia === 'function' ? matchMedia('(forced-colors: active)') : null
  const prefs = () => ({ Kind: 'prefs', Contrast: stronger && stronger.matches ? 'more' : 'no-preference', Colors: forced && forced.matches ? systemColors() : null, Text: textScale() })
  for (const q of [stronger, forced]) if (q) q.addEventListener('change', () => send(prefs()))
  if (scheme && forced) scheme.addEventListener('change', () => { if (forced.matches) send(prefs()) })
  const shownPrefs = prefs()
  // the size of text has no event of its own: read again as the window changes size and as the tab comes back
  let textNow = shownPrefs.Text
  const textCheck = () => { const t = textScale(); if (t !== textNow) { textNow = t; send(prefs()) } }
  addEventListener('resize', textCheck)
  document.addEventListener('visibilitychange', textCheck)
  return [Math.floor(r.width), Math.floor(r.height), location.origin, routeOf() || canvas.dataset.path || '/', /[?&]ceres-check\b/.test(location.search), scheme ? scheme.matches : null, bar,
    still ? still.matches : false, [shownPrefs.Contrast, shownPrefs.Colors, shownPrefs.Text]]
}

// The system's colors that forced colors paint with (CSS Color 4's system colors), in the order the page reads them:
// each read from a hidden element whose color is that keyword, which forced colors leave as it is (forced-color-adjust:
// none), as 0xRRGGBB.
const SYSTEM = ['Canvas', 'CanvasText', 'LinkText', 'Highlight', 'HighlightText', 'ButtonFace', 'ButtonText', 'GrayText']
function systemColors() {
  const el = document.createElement('div')
  el.style.cssText = 'display:none;forced-color-adjust:none'
  document.body.appendChild(el)
  const out = SYSTEM.map(k => {
    el.style.color = k
    const m = getComputedStyle(el).color.match(/[\d.]+/g)
    return m ? (Math.round(+m[0]) << 16) + (Math.round(+m[1]) << 8) + Math.round(+m[2]) : 0
  })
  el.remove()
  return out
}
// The size of the system's text in percent of the web's default of 16 pixels (the browser's own setting of the size of
// text, its root's font-size): 100 for none.
const textScale = () => { const s = parseFloat(getComputedStyle(document.documentElement).fontSize); return s > 0 ? Math.round(s / 16 * 100) : 100 }

// What the page put off until its frame is shown (web.Ahead): 'later' sent in a task of its own, which runs after the
// browser's frame when it is asked for in the page's.
const lately = typeof MessageChannel === 'function' ? new MessageChannel() : null
if (lately) lately.port1.onmessage = () => glue.events.send('later')
export const Later = () => { if (lately) lately.port2.postMessage(0); else setTimeout(() => glue.events.send('later'), 0) }

// The route the page went to: a new entry of the browser's history, its address the route's (data-base), or the page's
// own with the route after its #. A page whose view has changes not saved (web.Unsaved) makes the browser ask before
// it is left.
export const Go = path => {
  const p = text(path)
  if (base !== null) { if (routeOf() !== p) history.pushState(null, '', addressOf(p)); return }
  const h = '#' + p
  if (location.hash !== h && !(h === '#/' && !location.hash)) history.pushState(null, '', h)
}
// An address of the web or of mail that a link of a text follows (a run's Href, web.Text): in this tab, as a link of a web
// page; Ctrl or Cmd, or the middle button, opens it in a new one (the hidden DOM's link under the mouse). An address of
// any other scheme is none the page follows.
export const Open = href => { const h = text(href); if (WEB.test(h)) location.assign(h) }
// A link of a text area pressed with Ctrl or Cmd, or the middle button (inNewTab): its route or its address of the web or
// of mail in a new tab, as the hidden DOM's link of a web.Text opens there; the press made the page active, so the
// browser lets it open one.
export const OpenTab = href => {
  const raw = text(href), h = hrefOf(raw)
  if (h !== null && opens(raw, new URL(h, location.href).href)) window.open(h, '_blank', 'noopener')
}
let unsaved = false
// What the page says to a screen reader without moving the focus (web.Announce): by document.ariaNotify, high when
// urgent; else in the live region of its kind, emptied and then filled 100 ms later, so that the same words twice are
// said twice; the words said within those 100 ms join them, each its own line, so that none is lost.
let regions = null
export const Notify = (words, urgent) => {
  const w = text(words), high = urgent === true || urgent === 1
  if (typeof document.ariaNotify === 'function') { document.ariaNotify(w, { priority: high ? 'high' : 'normal' }); return }
  if (!regions) return
  const r = high ? regions.alert : regions.status
  if (r._said) { r._said.push(w); return }
  r._said = [w]
  r.textContent = ''
  setTimeout(() => {
    const said = r._said
    r._said = null
    r.replaceChildren(...said.map(s => { const line = document.createElement('div'); line.textContent = s; return line }))
  }, 100)
}
export const Unsaved = flag => { unsaved = flag === true || flag === 1 }

export const Measure = (t, size, font) => glue.p.measure(text(t), size, text(font))
export const Line = size => glue.p.line(size)
export const Base = (size, font) => glue.p.base(size, text(font))
let shown = false
export const Mirror = json => { glue.mirrored(text(json)); shown = true }
export const Patch = json => {
  glue.mirrored.patch(text(json))
  shown = true
  if (glue.painted === glue.asked) stats.frames[stats.frames.length - 1] = performance.now() - glue.asked // the frame's work ends here
}
// What a key or a press changed in the hidden DOM (web.Answered), before the frame that draws it: the focus, the caret
// and the selection are there for the next key, paste or copy. A scroller that the page hasn't painted yet has no place for
// its nodes: they wait for the paint (Paint).
let sooner = []
export const Early = json => {
  const p = JSON.parse(text(json))
  if (sooner.length || !shown || p[0].some(e => e[1] === 'scroller' && !glue.scrolls.holder(e[0]))) sooner.push(p)
  else glue.mirrored.patchOf(p)
}
// In a page whose address holds ceres-check: the whole tree after every frame, as the event 'ceres-check' of the window,
// for a test that checks the hidden DOM against it (tests/web/check.js).
export const Check = json => dispatchEvent(new CustomEvent('ceres-check', { detail: text(json) }))
export const Wake = () => glue.wake()
// The page lifted something under the finger held still: the finger drags it from now on, or puts it back (touch's lifted).
export const Held = () => { if (glue && glue.touch) glue.touch.lifted() }
export const Begin = () => { glue.asked = glue.called = performance.now() }
let cursor = 'default'
export const Cursor = name => { const c = text(name); if (c !== cursor) { cursor = c; glue.box.style.cursor = c } }
// The address of a route in the clipboard (web.CopyLink): its own (data-base), or the page's with the route after its #;
// an address of the web or a mail (a link's, web.Editor's popover) as it is.
const copied = r => WEB.test(r) ? r : base !== null ? location.origin + addressOf(r) : location.origin + location.pathname + location.search + '#' + r
export const Copy = route => {
  const to = copied(text(route))
  try { navigator.clipboard.writeText(to).catch(() => { }) } catch (e) { }
}
export const Keep = (name, value) => { try { const k = 'ceres ' + text(name), v = text(value); if (v === '') localStorage.removeItem(k); else localStorage.setItem(k, v) } catch (e) { } }
export const Kept = name => { try { return localStorage.getItem('ceres ' + text(name)) || '' } catch (e) { return '' } }
export const KeptNames = start => {
  const out = []
  try { const s = 'ceres ' + text(start); for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k !== null && k.startsWith(s)) out.push(k.slice(6)) } } catch (e) { }
  return JSON.stringify(out.sort())
}
export function Paint(bytes) {
  const start = performance.now()
  if (glue.size) { glue.p.resize(...glue.size); glue.size = null }
  const sc = glue.scrolls
  glue.p.paint(sc.frame(bytes), sc.scroller(), sc.place13)
  sc.done()
  if (sooner.length) { const ps = sooner; sooner = []; for (const p of ps) glue.mirrored.patchOf(p) }
  const now = performance.now()
  if (stats.firstPaint === null) stats.firstPaint = now
  if (codeMissed) codeWanted()
  stats.frames.push(now - glue.asked)
  glue.painted = glue.asked
  stats.waits.push(glue.called - glue.asked)
  stats.paints.push(now - start)
  if (stats.frames.length > 1000) { stats.frames.shift(); stats.waits.shift(); stats.paints.shift() }
}

// What a test reads: the semantics tree that the hidden DOM keeps, as JSON text, and the times of the frames:
// firstPaint, the time from the page's start, frames, for each, the time from the browser's frame to the page painted
// and its hidden DOM changed, waits, the part of it before the browser called the page (the time of
// requestAnimationFrame's callback is the frame's start, which Chrome takes before it runs the frame), and paints, the
// part that WebGL took, in ms.
const stats = { firstPaint: null, frames: [], waits: [], paints: [] }
export const Tree = () => shown ? JSON.stringify(glue.mirrored.tree()) : null
export const Stats = () => stats
