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
]
let bad = 0
for (const [name, ev, want] of cases) if (!!browsers(ev) !== !!want) { bad++; console.log('FAIL', name) }
console.log(bad ? 'FAILED' : 'ok ' + cases.length)
process.exit(bad ? 1 : 0)
