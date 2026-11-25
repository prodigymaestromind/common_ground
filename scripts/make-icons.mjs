// Makes the app icons in public/ from the logo drawing in src/brandArt.js.
// Run after changing the logo:  npm run icons   (needs rsvg-convert: brew install librsvg)
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { bridgeSvg } from '../src/brandArt.js'

const PUB = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public')
const write = (name, text) => { fs.writeFileSync(path.join(PUB, name), text); console.log('wrote', name) }

write('favicon.svg', bridgeSvg())
write('favicon-christmas.svg', bridgeSvg({ theme: 'christmas' }))
write('favicon-thanksgiving.svg', bridgeSvg({ theme: 'thanksgiving' }))
// Home screen icons: square (phones round the corners), always the regular logo,
// because a phone keeps the icon it saved and never updates it.
fs.writeFileSync('/tmp/cg-icon-square.svg', bridgeSvg({ round: false }))
for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  execFileSync('rsvg-convert', ['-w', String(size), '-h', String(size), '-o', path.join(PUB, name), '/tmp/cg-icon-square.svg'])
  console.log('wrote', name)
}
