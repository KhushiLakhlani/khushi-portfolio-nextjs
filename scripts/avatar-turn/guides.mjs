// node guides.mjs <still> <dir> <fit.json> <idx,...> <out> : placed frames cropped to the head, with guide lines at the still's eye and chin lines
import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs'; import { join } from 'node:path'
const sharp = createRequire(import.meta.url)('sharp')
const [stillPath, dir, fitPath, list, out, ...lineArgs] = process.argv.slice(2)
const fits = JSON.parse(readFileSync(fitPath, 'utf8'))
const lines = lineArgs.length ? lineArgs.map(Number) : [585, 832]
async function place(framePath, { s, left, top }) {
  const { width: fw, height: fh } = await sharp(framePath).metadata()
  const rw = Math.round(fw * s), rh = Math.round(fh * s), img = await sharp(framePath).resize(rw, rh).toBuffer()
  const L = Math.round(left), T = Math.round(top), cx = Math.max(0, -L), cy = Math.max(0, -T)
  const w = Math.min(rw - cx, 1040 - Math.max(0, L)), h = Math.min(rh - cy, 1512 - Math.max(0, T))
  return sharp(stillPath).composite([{ input: await sharp(img).extract({ left: cx, top: cy, width: w, height: h }).toBuffer(), left: Math.max(0, L), top: Math.max(0, T) }]).png().toBuffer()
}
const crop = { left: 200, top: 200, width: 640, height: 760 }, tw = 320, th = 380
const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="760">${lines.map((y) => `<line x1="0" x2="640" y1="${y - 200}" y2="${y - 200}" stroke="#00b3ff" stroke-width="2"/>`).join('')}</svg>`)
const tiles = []
const items = [['still', null], ...list.split(',').map((i) => [i, Number(i)])]
for (const [k, [label, i]] of items.entries()) {
  const base = i == null ? await sharp(stillPath).png().toBuffer() : await place(join(dir, fits[i].f), fits[i])
  const t = await sharp(await sharp(base).extract(crop).composite([{ input: svg }]).png().toBuffer()).resize(tw, th).toBuffer()
  tiles.push({ input: t, left: k * tw, top: 0 }, { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="20"><text x="4" y="15" font-size="14" font-family="Helvetica">${label}</text></svg>`), left: k * tw, top: th })
}
await sharp({ create: { width: items.length * tw, height: th + 20, channels: 3, background: '#fff' } }).composite(tiles).png().toFile(out)
