// node strip.mjs <dir> <out> <idx,idx,...> : grid of frames with labels
import { createRequire } from 'node:module'; import { join } from 'node:path'
const sharp = createRequire(import.meta.url)('sharp')
const [dir, out, list, colsArg] = process.argv.slice(2)
const idx = list.split(',').map(Number); const tw = 320, cols = Number(colsArg ?? 4)
const { width, height } = await sharp(join(dir, '0000.png')).metadata(); const th = Math.round(tw * height / width)
const tiles = []
for (const [k, i] of idx.entries()) {
  const left = (k % cols) * tw, top = Math.floor(k / cols) * (th + 20)
  tiles.push({ input: await sharp(join(dir, String(i).padStart(4, '0') + '.png')).resize(tw, th).toBuffer(), left, top })
  tiles.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="20"><text x="4" y="15" font-size="13" font-family="Helvetica">${i}</text></svg>`), left, top: top + th })
}
await sharp({ create: { width: cols * tw, height: Math.ceil(idx.length / cols) * (th + 20), channels: 3, background: '#fff' } }).composite(tiles).png().toFile(out)
