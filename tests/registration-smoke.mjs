/**
 * Run the built client entry against a stub context: both tab registrations
 * must appear, the second one after the manager remote mounts.
 */
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const loaded = []
globalThis.window = { __ModuleLoader__: { load: options => loaded.push(options) } }
globalThis.document = {
  createElement: () => ({ setAttribute() {}, textContent: '', style: {}, sheet: null }),
  head: { append() {} },
}

const stub = () => new Proxy(function placeholder() {}, { get: () => stub(), apply: () => undefined })
const never = () => ({ [Symbol.asyncIterator]: () => ({ next: () => new Promise(() => {}) }) })
const platformRequire = (specifier) => {
  if (specifier === '@deepseek-ai/dsh-client-store') return require(specifier)
  return stub()
}

new Function(readFileSync('lib/client.js', 'utf8'))()
const exports = loaded[0].factory(platformRequire)

const registrations = []
const deferred = []
const makeContext = (withMcp) => {
  const ctx = {
    effect: (fn) => { fn(); return () => {} },
    locale: { register: () => () => {}, bind: () => (key) => key },
    slots: {
      inject: (name, register) => register(),
      register: (options) => { registrations.push(options); return () => {} },
    },
    inject: (deps, callback) => { deferred.push({ deps, callback }) },
    uiWorkspace: { startSession: () => {} },
  }
  if (withMcp) {
    ctx.remote = { mcpManager: stub(), $stream: never }
    ctx.configForms = stub()
  }
  return ctx
}

exports.apply(makeContext(false))
if (registrations.length !== 1 || registrations[0].id !== 'skills-mcp-skills') {
  throw new Error(`Skills tab registration missing: ${JSON.stringify(registrations.map(r => r.id))}`)
}
if (deferred.length !== 1 || deferred[0].deps.join() !== 'remote.mcpManager,configForms') {
  throw new Error(`manager services were not requested: ${JSON.stringify(deferred.map(d => d.deps))}`)
}
deferred[0].callback(makeContext(true))
if (registrations.length !== 2 || registrations[1].id !== 'skills-mcp-mcp') {
  throw new Error(`MCP tab registration missing: ${JSON.stringify(registrations.map(r => r.id))}`)
}
console.log('registration ok:', registrations.map(r => `${r.id}@${String(r.order)}`).join(', '))
