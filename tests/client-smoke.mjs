/**
 * Smoke the built client bundle without a browser: the loader receives one
 * registration with this package's id, and the factory returns the plugin's
 * exports. Platform rows are stubbed because this process has no module table;
 * the real rows arrive from the loader in the application.
 */
import { readFileSync } from 'node:fs'

const loaded = []
globalThis.window = { __ModuleLoader__: { load: options => loaded.push(options) } }
globalThis.document = {
  createElement: () => ({ setAttribute() {}, textContent: '', style: {}, sheet: null }),
  head: { append() {} },
}

/** A component/function placeholder that tolerates any property access. */
const stub = () => new Proxy(function placeholder() {}, {
  get: () => stub(),
  apply: () => undefined,
})
const platformRequire = () => stub()

const bundle = readFileSync('lib/client.js', 'utf8')
new Function(bundle)()

if (loaded.length !== 1) throw new Error(`expected one registration, got ${loaded.length}`)
const [registration] = loaded
if (registration.id !== 'dsh-plugin-skills-mcp') throw new Error(`unexpected id ${registration.id}`)
if (typeof registration.factory !== 'function') throw new Error('factory is not a function')

const exports = registration.factory(platformRequire)
for (const key of ['apply', 'inject', 'name']) {
  if (!(key in exports)) throw new Error(`missing export ${key}`)
}
console.log('client smoke ok:', registration.id, 'exports', Object.keys(exports).join(','), 'bundle bytes', bundle.length)
