// The videos, the sounds and the frames of other sites of a page of Ceres (src/web/media.ce, embed.ce): imported by
// web/plus.js the first time a page shows one. The page draws all that is theirs, their buttons, their bars; what the
// browser alone can show, the pictures of a video, a frame, is a real element in the hidden DOM's node of the widget, over
// the canvas, cut where something of the page is over it. A sound's element is in no page.

const text = v => typeof v === 'string' ? v : v === null || v === undefined ? '' : String(v)
const players = new Map() // the widget's node -> its <video> or <audio>
const homes = new Map() // the widget's node -> the hidden DOM's element that shows it

// Does what the page asks of the player id: "open" [kind, src], "play", "pause", "seek" seconds, "volume" 0 to 1,
// "muted" 1 or 0, "rate", "full", "peaks" how many, "drop";
// or of the frame of the widget id, "enter": the focus goes in it. Tells ['media', id, what, ...]: "size" width, height and
// seconds, "time" seconds and how far it is loaded, "play", "pause", "ended", "wait" 1 or 0, "peaks" a list, "failed".
export function Act(id, what, x, y, tell) {
  if (what === 'open') { open(id, text(x), text(y), tell); return }
  if (what === 'enter') { const f = document.querySelector('iframe[data-of="' + Number(id) + '"]'); if (f) (f._in || f).focus(); return }
  const p = players.get(id)
  if (!p) return
  if (what === 'play') { for (const o of players.values()) if (o !== p && !o.paused) o.pause(); p.play().catch(e => { if (e.name !== 'AbortError') tell('media', id, 'pause') }) }
  else if (what === 'pause') p.pause()
  else if (what === 'seek') { const t = Math.max(0, x); if (p.readyState > 0) p.currentTime = Math.min(t, p.duration || t); else p._at = t }
  else if (what === 'volume') p.volume = Math.max(0, Math.min(1, x))
  else if (what === 'muted') p.muted = !!x
  else if (what === 'rate') p.playbackRate = p.defaultPlaybackRate = x
  else if (what === 'full') { if (p.requestFullscreen) p.requestFullscreen().catch(() => { }); else if (p.webkitEnterFullscreen) p.webkitEnterFullscreen() }
  else if (what === 'peaks') peaks(id, p, x, tell)
  else if (what === 'drop') { players.delete(id); homes.delete(id); p.pause(); p.removeAttribute('src'); p.load(); p.remove() }
}
function open(id, kind, src, tell) {
  const p = document.createElement(kind === 'video' ? 'video' : 'audio')
  p.preload = 'metadata'
  p.playsInline = true
  p.tabIndex = -1
  p.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;pointer-events:none'
  const say = (what, ...more) => { if (players.get(id) === p) tell('media', id, what, ...more) }
  const loaded = () => p.buffered.length ? p.buffered.end(p.buffered.length - 1) : 0
  // (a sound read whole says its length better than the browser's guess, where the server gives no parts of a file)
  const long = () => Math.max(p._long || 0, Number.isFinite(p.duration) ? p.duration : 0)
  p.addEventListener('loadedmetadata', () => { if (p._at) p.currentTime = p._at; say('size', p.videoWidth || 0, p.videoHeight || 0, long()) })
  p.addEventListener('durationchange', () => say('size', p.videoWidth || 0, p.videoHeight || 0, long()))
  for (const ev of ['timeupdate', 'seeked', 'progress']) p.addEventListener(ev, () => say('time', p.currentTime, loaded()))
  p.addEventListener('play', () => say('play'))
  p.addEventListener('pause', () => say('pause'))
  p.addEventListener('ended', () => say('ended'))
  p.addEventListener('waiting', () => say('wait', 1))
  p.addEventListener('playing', () => say('wait', 0))
  p.addEventListener('error', () => say('failed'))
  // in full screen the browser's own buttons, since the page's are under it
  p.addEventListener('fullscreenchange', () => { const on = document.fullscreenElement === p; p.controls = on; p.style.pointerEvents = on ? 'auto' : 'none' })
  players.set(id, p)
  p.src = src
  home(id)
}
function home(id) { const p = players.get(id), el = homes.get(id); if (p && el && p.parentNode !== el) el.appendChild(p) }

// The loudest of a sound in each of n parts of it, from 0 to 1: read whole at 8 kHz, for one of 4 MB and ten minutes at
// most, which another site's file mostly refuses; an empty list when it can't be.
async function peaks(id, p, n, tell) {
  let out = []
  try {
    if (p.duration > 600) throw 0
    const r = await fetch(p.currentSrc || p.src, { credentials: 'same-origin' }), size = Number(r.headers.get('Content-Length'))
    if (!r.ok || !r.body || size > 4e6) { if (r.body) r.body.cancel(); throw 0 }
    // (a server that sends it as it reads it gives no length: it is counted as it comes)
    const parts = [], from = r.body.getReader()
    for (let all = 0, one; !(one = await from.read()).done;) { all += one.value.length; if (all > 4e6) { from.cancel(); throw 0 } parts.push(one.value) }
    const sound = await new OfflineAudioContext(1, 1, 8000).decodeAudioData(await new Blob(parts).arrayBuffer()), d = sound.getChannelData(0), each = Math.max(1, Math.floor(d.length / n))
    p._long = sound.duration
    if (players.get(id) === p) tell('media', id, 'size', 0, 0, sound.duration)
    let top = 0
    for (let i = 0; i < n; i++) { let m = 0; for (let j = i * each; j < Math.min(d.length, (i + 1) * each); j++) m = Math.max(m, Math.abs(d[j])); out.push(m); top = Math.max(top, m) }
    out = out.map(v => top > 0 ? Math.round(100 * v / top) / 100 : 0)
  } catch (e) { out = [] }
  if (players.get(id) === p) tell('media', id, 'peaks', out)
}

// What the node's element el shows: spec, {Of, Kind, Src, Title, Cut}, "video" the pictures of the player Of, "frame" the
// page Src of another site, for the widget Of, Trusted the origins that it may keep its own; Cut, the parts of its box that something of the page covers, [x, y, w, h] each, or "all".
export function Show(el, spec) {
  if (!spec) { if (el._frame) { el._frame.remove(); el._frame = null } return }
  if (spec.Kind === 'video') { homes.set(spec.Of, el); home(spec.Of) }
  else if (!el._frame || el._frame._src !== spec.Src) {
    if (el._frame) el._frame.remove()
    const f = document.createElement('iframe')
    f.dataset.of = spec.Of
    f.loading = 'lazy'
    f.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;border:0;border-radius:3px;pointer-events:auto;background:#fff;color-scheme:light'
    f._src = spec.Src
    site(f, spec.Src, spec.Title, trusted(spec.Trusted))
    el._frame = f
    el.appendChild(f)
  }
  // (a filter that changes nothing: the element is then no opaque layer, under which Chromium, where it draws without a
  // graphics card, leaves out another part of the canvas than the one covered)
  el.style.filter = 'brightness(1)'
  cut(el, spec.Cut)
}
// The origins of a list that a site shown may keep: those of the web in https (or of this machine), never the page's own.
function trusted(list) {
  return (list || []).map(u => { try { return new URL(u) } catch (e) { return null } })
    .filter(u => u && (u.protocol === 'https:' || u.hostname === 'localhost') && u.origin !== location.origin).map(u => u.origin)
}
// The frame f made to show src. A site that isn't trusted never has the rights of the page, wherever it goes from there, nor
// do the frames it holds and the windows it opens. One that is trusted hasn't them either, sent on or not; but a page of the
// app's own address, in a frame that this site holds or in a window that it opens, is there what it is anywhere, a page of the app:
// were it written by a person who sent it as a file, it would have all the rights. No rule of a frame reaches that far:
// the app serves such a file with Content-Security-Policy: sandbox, which leaves it none.
// Its sandbox lets it run its programs, take what is typed in it, open a window at a click (shut in the same sandbox) and
// show itself on another screen; it can't change the address of the page, download, nor open a dialog over it.
const LETS = 'allow-scripts allow-forms allow-popups allow-presentation'
function site(f, src, title, origins) {
  f.title = title
  f.setAttribute('allow', 'fullscreen; picture-in-picture')
  if (!origins.length) {
    // no allow-same-origin: it is of no origin, without cookies nor storage, and so is what it goes to, the page's own site too
    f.setAttribute('sandbox', LETS)
    f.referrerPolicy = 'no-referrer'
    f.src = src
    return
  }
  // One that the app trusts keeps its own origin (allow-same-origin), its cookies and its storage, without which a site of
  // videos doesn't play. Sent on to the page's own site, that frame would then have all its rights: so it is in a frame inside an
  // empty document of ours, whose rule (frame-src) lets that frame show those origins only, wherever it is sent.
  f.srcdoc = '<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; frame-src ' + origins.join(' ') + '">'
  f.addEventListener('load', () => {
    const d = f.contentDocument
    if (!d || !d.body || d.body.firstChild) return
    const g = f._in = d.createElement('iframe')
    g.setAttribute('sandbox', LETS + ' allow-same-origin')
    g.setAttribute('allow', 'fullscreen; picture-in-picture')
    g.referrerPolicy = 'strict-origin' // the page's site, not its address: a site of videos asks who shows it
    g.title = title
    d.body.style.cssText = 'margin:0;overflow:hidden'
    g.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;border:0'
    g.src = src
    d.body.appendChild(g)
  })
}
// While the mouse is held on the page, a frame lets it through: a drag that goes over it isn't lost in it.
const through = on => { for (const f of document.querySelectorAll('iframe[data-of]')) f.style.pointerEvents = on ? 'none' : 'auto' }
addEventListener('pointerdown', () => through(true), true)
for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, () => through(false), true)

// The element el seen only out of the boxes that cover it: what is left of its own box, in rectangles apart.
function cut(el, holes) {
  if (holes === 'all') { el.style.visibility = 'hidden'; return }
  el.style.visibility = ''
  if (!holes || !holes.length) { el.style.clipPath = ''; return }
  let left = [[0, 0, el.offsetWidth || 1e4, el.offsetHeight || 1e4]]
  for (const [x, y, w, h] of holes) {
    const next = []
    for (const [a, b, c, d] of left) {
      const x0 = Math.max(a, x), y0 = Math.max(b, y), x1 = Math.min(a + c, x + w), y1 = Math.min(b + d, y + h)
      if (x1 <= x0 || y1 <= y0) { next.push([a, b, c, d]); continue }
      if (y0 > b) next.push([a, b, c, y0 - b])
      if (y1 < b + d) next.push([a, y1, c, b + d - y1])
      if (x0 > a) next.push([a, y0, x0 - a, y1 - y0])
      if (x1 < a + c) next.push([x1, y0, a + c - x1, y1 - y0])
    }
    left = next
  }
  el.style.clipPath = left.length ? 'path("' + left.map(([a, b, c, d]) => 'M' + a + ' ' + b + 'h' + c + 'v' + d + 'h' + -c + 'z').join('') + '")' : 'inset(50%)'
}
