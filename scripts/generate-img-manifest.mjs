// Regenerates app/assets/img-manifest.json from public/img.
// Run after adding images: node scripts/generate-img-manifest.mjs
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, relative } from 'node:path'

const root = new URL('../public/img', import.meta.url).pathname
const out = []
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (/\.(jpe?g|png|webp|gif)$/i.test(entry.name)) {
      out.push('/img/' + relative(root, full))
    }
  }
}
walk(root)
out.sort()
const dest = new URL('../app/assets/img-manifest.json', import.meta.url).pathname
mkdirSync(new URL('../app/assets', import.meta.url).pathname, { recursive: true })
writeFileSync(dest, JSON.stringify(out, null, 2) + '\n')
console.log(`Wrote ${out.length} image paths to app/assets/img-manifest.json`)
