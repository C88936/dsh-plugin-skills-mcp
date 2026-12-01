/**
 * Build the plugin's client half as a DeepSeek Harness module-loader bundle.
 *
 * The loader hands the factory a `require` limited to the platform module
 * table, so every other import is bundled here. CSS Modules compile through
 * esbuild's `local-css` loader; the emitted stylesheet is injected once, when
 * the factory runs, because the loader applies no stylesheet of its own for an
 * out-of-tree plugin.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { build } from 'esbuild'

/** Module-table rows the Client bundle resolves through the loader. */
const PLATFORM = [
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-client-store',
  '@deepseek-ai/dsh-client-ui-dockkit',
  '@deepseek-ai/dsh-client-ui-primitives',
  '@deepseek-ai/dsh-client-ui-slots',
]

/** Bundle name the loader sees. */
const ID = 'dsh-plugin-skills-mcp'

await mkdir('.tmp', { recursive: true })
await mkdir('lib', { recursive: true })
await build({
  entryPoints: ['src/client/index.ts'],
  bundle: true,
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  jsx: 'automatic',
  legalComments: 'none',
  loader: { '.module.css': 'local-css' },
  external: PLATFORM,
  outfile: '.tmp/client.bundle.cjs',
})

const js = await readFile('.tmp/client.bundle.cjs', 'utf8')
const css = await readFile('.tmp/client.bundle.css', 'utf8')
const styles = JSON.stringify(css)

const wrapped = `window.__ModuleLoader__.load({id:\`${ID}\`,factory:require=>{
var module={exports:{}};var exports=module.exports;
var style=document.createElement('style');style.setAttribute('data-dsh-plugin','${ID}');style.textContent=${styles};document.head.append(style);
(function(require,module,exports){
${js}
})(require,module,exports);
return module.exports;
}});`

await writeFile('lib/client.js', wrapped)
process.stdout.write(`client bundle: ${String(wrapped.length)} bytes, ${String(css.length)} bytes of CSS\n`)
