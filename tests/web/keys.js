// Which keys stay the browser's (run: node tests/web/keys.js). ceres.js is a browser module, so its `browsers` is cut out.
const fs = require('fs'), path = require('path')
const src = fs.readFileSync(path.join(__dirname, '../../web/ceres.js'), 'utf8')
const z = src.match(/^const ZOOM = .*$/m), m = src.match(/^const browsers = ev => \{[\s\S]*?^\}$/m)
if (!m) { console.log('FAILED: browsers not found'); process.exit(1) }
const browsers = new Function(z[0] + '\n' + m[0] + '; return browsers')()
const k = (key, o = {}) => ({ code: '', key, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, ...o })
const cases = [
  ['F5', k('F5'), 1], ['Ctrl+R', k('r', { ctrlKey: 1 }), 1], ['Cmd+Shift+R', k('R', { metaKey: 1, shiftKey: 1 }), 1],
  ['F11', k('F11'), 1], ['F12', k('F12'), 1], ['Ctrl+L', k('l', { ctrlKey: 1 }), 1], ['Ctrl+Shift+I', k('I', { ctrlKey: 1, shiftKey: 1 }), 1],
  ['Ctrl+-', k('-', { ctrlKey: 1 }), 1], ['Ctrl+0', k('0', { ctrlKey: 1 }), 1], ['Alt+Left', k('ArrowLeft', { altKey: 1 }), 1],
  ['Ctrl+Shift++', k('+', { ctrlKey: 1, shiftKey: 1, code: 'Equal' }), 1], ['Ctrl+=', k('=', { ctrlKey: 1, code: 'Equal' }), 1], ['Cmd+=', k('=', { metaKey: 1, code: 'Equal' }), 1],
  ['AZERTY Ctrl+0', k('à', { ctrlKey: 1, code: 'Digit0' }), 1], ['AZERTY Ctrl+Shift+0', k('0', { ctrlKey: 1, shiftKey: 1, code: 'Digit0' }), 1],
  ['Ctrl+K', k('k', { ctrlKey: 1 }), 0], ['Alt+N', k('n', { altKey: 1 }), 0], ['Escape', k('Escape'), 0], ['Enter', k('Enter'), 0],
  ['a', k('a'), 0], ['F6', k('F6'), 0], ['Ctrl+Alt+R', k('r', { ctrlKey: 1, altKey: 1 }), 0], ['Ctrl+Shift+K', k('K', { ctrlKey: 1, shiftKey: 1 }), 0],
  // the developer tools' other keys, and Cmd (Meta) as Ctrl
  ['Ctrl+Shift+J', k('J', { ctrlKey: 1, shiftKey: 1 }), 1], ['Ctrl+Shift+C', k('C', { ctrlKey: 1, shiftKey: 1 }), 1],
  ['Cmd+R', k('r', { metaKey: 1 }), 1], ['Cmd+L', k('l', { metaKey: 1 }), 1], ['Cmd+Shift+J', k('J', { metaKey: 1, shiftKey: 1 }), 1],
  ['Cmd+-', k('-', { metaKey: 1, code: 'Minus' }), 1], ['Cmd+0', k('0', { metaKey: 1, code: 'Digit0' }), 1], ['Cmd+K', k('k', { metaKey: 1 }), 0],
  ['Cmd+S', k('s', { metaKey: 1 }), 0], ['Ctrl+Shift+J without its code', k('J', { ctrlKey: 1, shiftKey: 1, code: undefined }), 1],
  // = alone types; with Ctrl it zooms whatever its code
  ['=', k('=', { code: 'Equal' }), 0], ['Ctrl+= without its code', k('=', { ctrlKey: 1 }), 1], ['Shift+=', k('+', { shiftKey: 1, code: 'Equal' }), 0],
  // Caps Lock: the letter comes in capital without Shift, or small with it, and is the same key
  ['CapsLock', k('CapsLock'), 0], ['Caps Lock Ctrl+R', k('R', { ctrlKey: 1 }), 1], ['Caps Lock Ctrl+L', k('L', { ctrlKey: 1 }), 1],
  ['Caps Lock Ctrl+Shift+I', k('i', { ctrlKey: 1, shiftKey: 1 }), 1], ['Caps Lock Ctrl+K', k('K', { ctrlKey: 1 }), 0],
]
let bad = 0
// the keys of a Mac that edit a text, as the fields know them (macKey); null for every other, and on another system
const macKey = new Function('const MAC = false; ' + src.match(/^export function macKey[\s\S]*?^\}$/m)[0].replace('export ', '') + '; return macKey')()
const macs = [
  ['Cmd+Left', 'left', k('ArrowLeft', { metaKey: true }), 'home'], ['Cmd+Shift+Right', 'right', k('ArrowRight', { metaKey: true, shiftKey: true }), 'Shift end'],
  ['Cmd+Up', 'up', k('ArrowUp', { metaKey: true }), 'Ctrl home'], ['Option+Left', 'left', k('ArrowLeft', { altKey: true }), 'Ctrl left'],
  ['Option+Shift+Right', 'right', k('ArrowRight', { altKey: true, shiftKey: true }), 'Ctrl Shift right'], ['Option+Backspace', 'backspace', k('Backspace', { altKey: true }), 'Ctrl backspace'],
  ['Ctrl+A', 'a', k('a', { ctrlKey: true }), 'home'], ['Ctrl+E', 'e', k('e', { ctrlKey: true }), 'end'], ['Cmd+A', 'a', k('a', { metaKey: true }), ''],
  ['Left', 'left', k('ArrowLeft'), ''], ['Shift+Home', 'home', k('Home', { shiftKey: true }), ''],
]
const named = e => e ? (e.Ctrl ? 'Ctrl ' : '') + (e.Shift ? 'Shift ' : '') + e.Key : ''
for (const [name, key, ev, want] of macs) if (named(macKey(key, ev, true)) !== want) { bad++; console.log('FAIL', name, named(macKey(key, ev, true))) }
if (macKey('left', k('ArrowLeft', { metaKey: true })) !== null) { bad++; console.log('FAIL not a Mac') }
for (const [name, ev, want] of cases) if (!!browsers(ev) !== !!want) { bad++; console.log('FAIL', name) }
console.log(bad ? 'FAILED' : 'ok ' + (cases.length + macs.length + 1))
process.exit(bad ? 1 : 0)
