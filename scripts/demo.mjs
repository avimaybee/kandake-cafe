import { build } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

// Build the same app with data URLs for assets. This version is for opening by
// double-click without a dev server. The normal web build keeps its own cacheable files.
const result = await build({
  build: {
    write: false,
    assetsInlineLimit: 10_000_000,
    cssCodeSplit: false,
    modulePreload: false,
    reportCompressedSize: false,
    chunkSizeWarningLimit: 5000,
  },
})
const files = (Array.isArray(result) ? result : [result]).flatMap((bundle) => bundle.output)
const page = files.find((file) => file.fileName === 'index.html')
const scripts = files.filter((file) => file.type === 'chunk')
const styles = files.filter((file) => file.fileName.endsWith('.css'))
const icon = files.find((file) => file.fileName.endsWith('.svg'))
if (!page || scripts.length !== 1 || styles.length !== 1 || files.length !== (icon ? 4 : 3)) {
  throw Error(
    'The demo expects just one script, one stylesheet, and an index. Found ' +
      files.map((file) => file.fileName),
  )
}

const document = icon
  ? page.source.replace(
      './' + icon.fileName,
      'data:image/svg+xml;base64,' + Buffer.from(icon.source).toString('base64'),
    )
  : page.source
const notices = await readFile('public/THIRD_PARTY_NOTICES.txt', 'utf8')
const html = document
  .replace(
    '</body>',
    () => `<script type="text/plain" id="third-party-notices">${notices}</script></body>`,
  )
  .replace(/<link\s+rel="stylesheet"[^>]*>/, () => `<style>${styles[0].source}</style>`)
  .replace(
    /<script\s+type="module"[^>]*><\/script>/,
    () => `<script type="module">${scripts[0].code.replaceAll('</script', '<\\/script')}</script>`,
  )
if (
  html.includes(scripts[0].fileName) ||
  html.includes(styles[0].fileName) ||
  (icon && html.includes(icon.fileName))
) {
  throw Error('Some resources still require a server.')
}

await mkdir('demo', { recursive: true })
await writeFile('demo/Kandake-Cafe.html', html)
console.log('Saved demo/Kandake-Cafe.html')
