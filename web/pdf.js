// The PDFs of a page of Ceres (src/web/pdf.ce), read by pdf.js (Mozilla, Apache-2.0: pdfjs.js and pdfjs-worker.js, which
// tools/pdfjs.sh takes): imported by web/plus.js the first time a page shows one. Each page is painted out of sight, as
// large as it shows, and given to the page as one of its pictures; its words go to the hidden DOM. No script of a PDF
// runs, nor is one of its forms filled.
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
// picture, width in css pixels], "drop". Tells ['pdf', id, what, ...]: "open" how many pages and the size of the first in css
// pixels, "sizes" [page, width, height] of those of another size, "locked" 1 when a password was wrong, "painted" page,
// number, "text" page, words, and "failed".
export function Act(id, what, x, y, page) {
  const say = (...m) => page.tell('pdf', id, ...m)
  if (what === 'open') { open(id, ...JSON.parse(x), page, say); return }
  const d = docs.get(id)
  if (!d) return
  if (what === 'paint') { const [p, n, w] = JSON.parse(x); paint(id, d, p, n, w, page, say) }
  else if (what === 'drop') { docs.delete(id); d.task && d.task.destroy() }
}
async function open(id, src, password, page, say) {
  const d = { painting: new Map(), read: new Set() }, mine = () => docs.get(id) === d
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
    const first = size(await pdf.getPage(1)), others = []
    if (!mine()) return
    say('open', pdf.numPages, first[0], first[1])
    for (let p = 2; p <= pdf.numPages; p++) {
      const s = size(await pdf.getPage(p))
      if (!mine()) return
      if (s[0] !== first[0] || s[1] !== first[1]) others.push([p, ...s])
    }
    if (others.length) say('sizes', others)
  } catch (e) { if (mine()) { docs.delete(id); say('failed') } }
}
// A page's size at 100 %: a PDF counts in points, 72 an inch, the browser in 96.
const size = p => { const v = p.getViewport({ scale: 96 / 72 }); return [Math.round(v.width), Math.round(v.height)] }

async function paint(id, d, p, n, w, page, say) {
  const before = d.painting.get(p)
  if (before) before.cancel()
  try {
    const one = await d.pdf.getPage(p), v1 = one.getViewport({ scale: 1 })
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
    if (!d.read.has(p)) {
      d.read.add(p)
      const words = (await one.getTextContent()).items.map(i => (i.str || '') + (i.hasEOL ? '\n' : '')).join('')
      if (docs.get(id) === d) say('text', p, words.replace(/[ \t]+/g, ' ').trim().slice(0, 20000))
    }
  } catch (e) { if (e && e.name !== 'RenderingCancelledException' && docs.get(id) === d) say('unpainted', p, n) }
}
