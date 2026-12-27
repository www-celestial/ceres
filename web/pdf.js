// The PDFs of a page of Ceres (src/web/pdf.ce), read by pdf.js (Mozilla, Apache-2.0: pdfjs.js and pdfjs-worker.js, which
// tools/pdfjs.sh takes): imported by web/plus.js the first time a page shows one. Each page is painted out of sight, as
// large as it shows, and given to the page as one of its pictures; its words go to the hidden DOM, with where each is,
// so that the page draws what one chooses of them. No script of a PDF runs, nor is one of its forms filled; of its
// links, those to a page of itself and to an address of the web (http, https) are followed, no other is even told.
import * as pdfjs from './pdfjs.js'

// The worker that reads the files. Where the page's rules (its Content-Security-Policy) refuse one, pdf.js says so to
// itself and reads in the page; the import, which nothing calls, has cesia build take the file with the page's.
pdfjs.GlobalWorkerOptions.workerSrc = new URL('./pdfjs-worker.js', import.meta.url).href
export const worker = () => import('./pdfjs-worker.js')

// What pdf.js asks for while it reads some files, by the kind it says: each module imported the first time.
const LETTERS = [[/^(UniGB|GB|Adobe-GB)/, () => import('./pdf-data-gb.js')], [/^(UniCNS|CNS|B5|ET|HK|Adobe-CNS)/, () => import('./pdf-data-cns.js')],
  [/^(UniKS|KSC|Adobe-Korea)/, () => import('./pdf-data-korea.js')], [/^WP-Symbol/, () => import('./pdf-data-other.js')], [/./, () => import('./pdf-data-japan.js')]]
class Data {
  async fetch({ kind, filename }) {
    const from = kind === 'cMapUrl' ? LETTERS.find(([name]) => name.test(filename))[1] : kind === 'wasmUrl' ? () => import('./pdf-data-wasm.js') : () => import('./pdf-data-fonts.js')
    const s = (await from()).default[filename]
    if (!s) throw new Error('No ' + filename)   // a Liberation font: the browser's own stands for it
    const b = atob(s), out = new Uint8Array(b.length)
    for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i)
    return out
  }
}

let reader = null // the one worker, for all the files
const docs = new Map() // the widget's node -> {task, pdf, painting: Map(page -> its render)}

// Does what the page asks of the PDF of the node id: "open" [src, password], "paint" [page, number of the
// picture, width in css pixels, 1 for its words too], "words" (all of the document's), "text" page (the words of one not painted yet), "copy" [page, run, letter, page,
// run, letter] (what is between the two, on the clipboard), "away" address (opened apart), "drop". Tells ['pdf', id,
// what, ...]: "open" how many pages and the size of the first in css pixels, "sizes" [page, width, height] of those of
// another size, "locked" 1 when a password was wrong, "painted" page, number, "text" page, words, runs (runsOf),
// "links" page, [[x, y, width, height, address, page]...], "words" [the text of each page], 1 when they are all there,
// and "failed".
export function Act(id, what, x, y, page) {
  const say = (...m) => page.tell('pdf', id, ...m)
  if (what === 'open') { open(id, ...JSON.parse(x), page, say); return }
  if (what === 'away') { away(x); return }
  const d = docs.get(id)
  if (!d) return
  if (what === 'paint') { const [p, n, w, words] = JSON.parse(x); paint(id, d, p, n, w, words, page, say) }
  else if (what === 'words') words(id, d, say)
  else if (what === 'text') rest().then(() => { if (docs.get(id) === d) return told(id, d, Number(x), say) }).catch(() => { if (docs.get(id) === d) say('text', Number(x), '') })
  else if (what === 'copy') copy(id, d, JSON.parse(x))
  else if (what === 'drop') { docs.delete(id); d.task && d.task.destroy() }
}
// How many pages a file is believed to have, whatever it says: one of a few bytes may claim millions, and each that is
// read keeps some kilobytes. Beyond PAGES it isn't shown; the sizes are read in advance for AHEAD pages, those of the others as they
// come near; LOST pages in a row that can't be read, and the next ones aren't tried.
const PAGES = 50000, AHEAD = 10000, LOST = 100
async function open(id, src, password, page, say) {
  const d = { painting: new Map() }, mine = () => docs.get(id) === d
  const was = docs.get(id)
  if (was && was.task) was.task.destroy()
  docs.set(id, d)
  try {
    const from = src.startsWith('file:') ? { data: new Uint8Array(await (await page.file(src)).arrayBuffer()) } : { url: new URL(src, document.baseURI).href }
    if (!mine()) return
    if (!reader || reader.destroyed) reader = new pdfjs.PDFWorker()
    d.task = pdfjs.getDocument({ ...from, worker: reader, ...(password ? { password } : {}), BinaryDataFactory: Data, cMapUrl: 'cmaps/', standardFontDataUrl: 'fonts/', wasmUrl: 'wasm/', useWorkerFetch: false,
      disableWorkerRendering: true, enableXfa: false, verbosity: pdfjs.VerbosityLevel.ERRORS })
    // the page asks for the password, then opens it again with it
    d.task.onPassword = (_, why) => { if (mine()) { docs.delete(id); d.task.destroy(); say('locked', why === pdfjs.PasswordResponses.INCORRECT_PASSWORD ? 1 : 0) } }
    const pdf = await d.task.promise
    if (!mine()) return
    d.pdf = pdf
    if (pdf.numPages > PAGES) throw new Error('pages')
    // the size of the first page that can be read stands for one that can't, and for those not read yet: a damaged page
    // isn't a damaged document
    const sizeOf = p => pdf.getPage(p).then(size, () => null)
    let first = null, from1 = 0
    while (!first && from1 < Math.min(pdf.numPages, LOST)) { first = await sizeOf(++from1); if (!mine()) return }
    if (!first) throw new Error('no page')
    d.first = first; d.ahead = from1
    say('open', pdf.numPages, first[0], first[1])
    const others = []
    for (let lost = 0; d.ahead < Math.min(pdf.numPages, AHEAD) && lost < LOST;) {
      const s = await sizeOf(d.ahead + 1)
      if (!mine()) return
      d.ahead++
      lost = s ? 0 : lost + 1
      if (s && (s[0] !== first[0] || s[1] !== first[1])) others.push([d.ahead, ...s])
    }
    if (others.length) say('sizes', others)
  } catch (e) {
    if (d.task) d.task.destroy() // the worker keeps nothing of it
    if (mine()) { docs.delete(id); say('failed') }
  }
}
// A page's size at 100 %: a PDF counts in points, 72 an inch, the browser in 96.
const size = p => { const v = p.getViewport({ scale: 96 / 72 }); return [Math.round(v.width), Math.round(v.height)] }

// Tells the size of the page p, one, when it is far in the document and not that of the first.
function measured(d, p, one, say) { const s = size(one); if (p > d.ahead && (s[0] !== d.first[0] || s[1] !== d.first[1])) say('sizes', [[p, ...s]]) }

async function paint(id, d, p, n, w, wanted, page, say) {
  const before = d.painting.get(p)
  if (before) before.cancel()
  try {
    const one = await d.pdf.getPage(p), v1 = one.getViewport({ scale: 1 })
    if (docs.get(id) === d) measured(d, p, one, say)
    // as sharp as the screen, in 16 million pixels and 8192 a side at most: a page seen very near is a little soft
    let k = w * (window.devicePixelRatio || 1) / v1.width
    k = Math.min(k, 8192 / v1.width, 8192 / v1.height, Math.sqrt(16e6 / (v1.width * v1.height)))
    const v = one.getViewport({ scale: k }), c = new OffscreenCanvas(Math.max(1, Math.round(v.width)), Math.max(1, Math.round(v.height)))
    const job = one.render({ canvas: null, canvasContext: c.getContext('2d', { alpha: false }), viewport: v })
    d.painting.set(p, job)
    await job.promise
    if (d.painting.get(p) === job) d.painting.delete(p)
    if (docs.get(id) !== d) return
    page.picture(n, id, c.transferToImageBitmap())
    say('painted', p, n)
  } catch (e) { if (e && e.name !== 'RenderingCancelledException' && docs.get(id) === d) say('unpainted', p, n) }
  if (wanted && docs.get(id) === d) await told(id, d, p, say).catch(() => { })
}
// The words of a page, where they are, and its links; a page whose words can't be read is still seen.
async function told(id, d, p, say) {
  const one = await d.pdf.getPage(p), v96 = one.getViewport({ scale: 96 / 72 }), runs = await runsOf(one, v96, 20000)
  if (docs.get(id) !== d) return
  measured(d, p, one, say)
  say('text', p, tidy(runs.map(r => r[0] + (r[7] ? '\n' : '')).join('')), runs)
  const links = await linksOf(d.pdf, one, v96)
  if (links.length && docs.get(id) === d) say('links', p, links)
}

const tidy = s => s.replace(/[ \t]+/g, ' ').trim()
// The texts of a page as they come, read a part at a time until take says to stop (it gives true).
async function texts(one, take) {
  const from = one.streamTextContent().getReader()
  for (;;) {
    const { done, value } = await from.read()
    if (done) return
    for (const t of value.items) if (t.str !== undefined && take(t, value.styles)) { from.cancel(new pdfjs.AbortException('enough')).catch(() => { }); return }
  }
}
// The runs of letters of a page, in the order it gives them, up to most letters: [text, x, y, width, height, turn, cuts,
// 1 at the end of a line], its box in css pixels at 100 %. turn is where it reads to, 0 right, 1 down, 2 left (Arabic and
// Hebrew too), 3 up; cuts, where each of its letters but the last ends, in thousandths of its length, "310 655", by the
// browser's own font of its family, as the letters of the PDF's are in none that a page could measure.
let ruler = null
async function runsOf(one, v, most) {
  const out = [], widths = new Map()
  let left = most
  ruler = ruler || new OffscreenCanvas(1, 1).getContext('2d')
  await texts(one, (t, styles) => {
    if (!t.str) { if (t.hasEOL && out.length) out[out.length - 1][7] = 1; return false }
    const m = pdfjs.Util.transform(v.transform, t.transform), style = styles[t.fontName] || {}
    const high = Math.hypot(m[2], m[3]), long = Math.abs(t.width * v.scale), q = Math.round(Math.atan2(m[1], m[0]) / (Math.PI / 2)) & 3
    const up = high * (style.ascent || (style.descent ? 1 + style.descent : 0.8)), down = high - up
    const box = q === 0 ? [m[4], m[5] - up, long, high] : q === 1 ? [m[4] - down, m[5], high, long] : q === 2 ? [m[4] - long, m[5] - down, long, high] : [m[4] - up, m[5] - long, high, long]
    const face = style.fontFamily || 'sans-serif', letters = Array.from(t.str).slice(0, left), ends = []
    let at = 0
    for (const c of letters) {
      const k = face + c
      let w = widths.get(k)
      if (w === undefined) { ruler.font = '100px ' + face; w = ruler.measureText(c).width; widths.set(k, w) }
      ends.push(at += w)
    }
    ends.pop()
    out.push([letters.join(''), ...box.map(n => Math.round(n * 100) / 100), t.dir === 'rtl' && q === 0 ? 2 : q, ends.map(e => Math.round(1000 * e / (at || 1))).join(' '), t.hasEOL ? 1 : 0])
    return (left -= letters.length) <= 0
  })
  return out
}
// An address that a link may lead to: one of the web, as the browser resolves it; null for any other.
function web(url) { try { const u = new URL(url); return u.protocol === 'http:' || u.protocol === 'https:' ? u.href : null } catch (e) { return null } }
// The links of a page, 500 at most: [x, y, width, height, address, 0], or a page of the document, [..., "", page].
async function linksOf(pdf, one, v) {
  const out = []
  for (const a of await one.getAnnotations({ intent: 'display' })) {
    if (a.subtype !== 'Link' || out.length >= 500) continue
    const url = a.url ? web(a.url) : null
    let to = 0
    if (!url && a.dest) {
      try {
        const d = typeof a.dest === 'string' ? await pdf.getDestination(a.dest) : a.dest, at = d && d[0]
        to = at && typeof at === 'object' ? await pdf.getPageIndex(at) + 1 : Number.isInteger(at) ? at + 1 : 0
      } catch (e) { }
    }
    if (!url && !(to >= 1 && to <= pdf.numPages)) continue
    const [k, l, m, n, e, f] = v.transform, at = (x, y) => [k * x + m * y + e, l * x + n * y + f]
    const [x1, y1] = at(a.rect[0], a.rect[1]), [x2, y2] = at(a.rect[2], a.rect[3])
    out.push([Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1)].map(n => Math.round(n * 100) / 100).concat(url || '', to))
  }
  return out
}
// Opens an address of the web apart, which knows nothing of this page.
function away(url) { const u = web(url); if (u) window.open(u, '_blank', 'noopener,noreferrer') }

// ---- All the words of a document, a page at a time: the browser draws and answers between two, and a long text is
// not held twice.
const MOST = 2000000 // bytes of UTF-8
const rest = () => new Promise(r => window.requestIdleCallback ? requestIdleCallback(r, { timeout: 100 }) : setTimeout(r, 0))
const bytes = s => { let n = 0; for (const c of s) { const k = c.codePointAt(0); n += k < 0x80 ? 1 : k < 0x800 ? 2 : k < 0x10000 ? 3 : 4 } return n }
// The start of s of most bytes at most, no letter cut.
function start(s, most) { let n = 0, i = 0; for (const c of s) { n += bytes(c); if (n > most) break; i += c.length } return s.slice(0, i) }
async function words(id, d, say) {
  const pages = []
  let left = MOST, whole = 1, more = true, lost = 0
  for (let p = 1; p <= d.pdf.numPages && more; p++) {
    await rest()
    if (docs.get(id) !== d) return
    const parts = []
    try { // a page that can't be read is left out, not those after it
      const one = await d.pdf.getPage(p)
      let room = left
      await texts(one, t => {
        const s = t.str.replace(/\0/g, '') + (t.hasEOL ? '\n' : ''), n = bytes(s)
        if (n > room) { parts.push(start(s, room)); whole = 0; more = false; return true }
        parts.push(s); room -= n
        return false
      })
      if (!d.painting.has(p)) one.cleanup()
      lost = 0
    } catch (e) { whole = 0; more = ++lost < LOST }
    const s = tidy(parts.join(''))
    left -= bytes(s)
    pages.push(s.toWellFormed ? s.toWellFormed() : s)
  }
  if (docs.get(id) === d) say('words', pages, whole)
}
// The letters between two places, on the clipboard: given at once as a promise, while the key that asked still counts.
function copy(id, d, [p1, r1, c1, p2, r2, c2]) {
  const read = async () => {
    const out = []
    let left = MOST
    for (let p = p1; p <= p2 && left > 0; p++) {
      if (docs.get(id) !== d) break // each page waits for the worker, where the browser draws
      let k = 0
      const from = p === p1 ? r1 : 1, to = p === p2 ? r2 : Infinity
      await texts(await d.pdf.getPage(p), t => {
        if (!t.str) { if (t.hasEOL && k > from - 1 && k < to) out.push('\n'); return false }
        k++
        if (k > to) return true
        if (k < from) return false
        const s = Array.from(t.str).slice(p === p1 && k === r1 ? c1 : 0, p === p2 && k === r2 ? c2 : undefined).join('')
        out.push(s); left -= s.length
        if (t.hasEOL && k < to) out.push('\n')
        return left <= 0
      })
      if (p < p2 && out.length && !out[out.length - 1].endsWith('\n')) out.push('\n')
    }
    return out.join('')
  }
  const got = read(), none = () => { }
  if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) navigator.clipboard.write([new ClipboardItem({ 'text/plain': got.then(s => new Blob([s], { type: 'text/plain' })) })]).catch(() => got.then(s => navigator.clipboard.writeText(s)).catch(none))
  else got.then(s => navigator.clipboard.writeText(s)).catch(none)
}
