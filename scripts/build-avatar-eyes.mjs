// Builds the hero avatar's eye layers from the original avatar, so at rest the
// avatar looks like the original drawing:
//  - irises: the original's own iris pixels, cut out with iris-*.png's shape
//  - base:   the original, with each iris painted over by the original's own
//            eye white (one colour per row, keeping the lid shadow), so only
//            matching white shows when an iris moves
// Usage: node scripts/build-avatar-eyes.mjs public/avatar public/avatar
// Reads khushi-avatar-master.webp, eye-mask.png, iris-left.png, iris-right.png;
// writes eyes-base.webp, eyes-iris-left.webp, eyes-iris-right.webp.
import { createRequire } from 'module'
const sharp = createRequire(import.meta.url)('sharp')

const [dir, outDir] = process.argv.slice(2)
const W = 1040, H = 1512, N = W * H

const master = await sharp(`${dir}/khushi-avatar-master.webp`).removeAlpha().raw().toBuffer()
const eye = await sharp(`${dir}/eye-mask.png`).toColourspace('b-w').raw().toBuffer()
const irisAlpha = async (f) => {
  const b = await sharp(`${dir}/${f}.png`).ensureAlpha().extractChannel(3).raw().toBuffer()
  return b
}
const aL = await irisAlpha('iris-left')
const aR = await irisAlpha('iris-right')

// Binary iris, dilated by r px, so the fill also covers the iris's soft rim.
const dilate = (a, r) => {
  const out = new Uint8Array(N)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (a[y * W + x] < 40) continue
    for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
      const yy = y + dy, xx = x + dx
      if (yy >= 0 && yy < H && xx >= 0 && xx < W && dx * dx + dy * dy <= r * r) out[yy * W + xx] = 1
    }
  }
  return out
}
const holeL = dilate(aL, 3), holeR = dilate(aR, 3)
const hole = new Uint8Array(N)
for (let i = 0; i < N; i++) hole[i] = (holeL[i] || holeR[i]) && eye[i] > 127 ? 1 : 0

// Base: each eye's white is rebuilt as one clean colour per row, taken from
// the original's own visible white in that row (so the lid shadow and the
// shading are kept), then smoothed down the eye. Lashes, rims and the iris
// are left out of the samples.
const base = Buffer.from(master)
const lum = (i) => 0.299 * master[i * 3] + 0.587 * master[i * 3 + 1] + 0.114 * master[i * 3 + 2]
const avoidL = dilate(aL, 6), avoidR = dilate(aR, 6)
for (const [hole1, avoid, xMin, xMax] of [[holeL, avoidL, 0, W / 2], [holeR, avoidR, W / 2, W]]) {
  let yTop = H, yBot = -1
  for (let i = 0; i < N; i++) if (hole1[i] && eye[i] > 127) { const y = (i / W) | 0; yTop = Math.min(yTop, y); yBot = Math.max(yBot, y) }
  const rows = []
  for (let y = yTop - 2; y <= yBot + 2; y++) {
    const s = [], all = []
    for (let x = xMin; x < xMax; x++) {
      const i = y * W + x
      if (eye[i] < 250 || avoid[i]) continue
      const c = [master[i * 3], master[i * 3 + 1], master[i * 3 + 2], lum(i)]
      all.push(c)
      if (c[3] >= 140) s.push(c)
    }
    s.sort((p, q) => p[3] - q[3]); all.sort((p, q) => p[3] - q[3])
    // Clear white if the row has it; otherwise the row is under the lid, so
    // use the lid shadow's own colour from the same row.
    rows.push(s.length >= 3 ? s[(s.length * 0.7) | 0].slice(0, 3) : all.length >= 3 ? all[(all.length / 2) | 0].slice(0, 3) : null)
  }
  // Rows with no samples at all are filled from the nearest row below.
  for (let k = rows.length - 1; k >= 0; k--) if (!rows[k]) rows[k] = rows[k + 1] || null
  for (let k = 0; k < rows.length; k++) if (!rows[k]) rows[k] = rows[k - 1] || null
  // Smooth down the eye.
  const sm = rows.map((r0, k) => {
    if (!r0) return null
    const c = [0, 0, 0]; let n = 0
    for (let j = k - 3; j <= k + 3; j++) if (rows[j]) { c[0] += rows[j][0]; c[1] += rows[j][1]; c[2] += rows[j][2]; n++ }
    return c.map((v) => v / n)
  })
  for (let y = yTop - 3; y <= yBot + 3; y++) for (let x = xMin; x < xMax; x++) {
    const i = y * W + x
    if (eye[i] < 250) continue
    // Feathered weight: 1 inside the hole, fading to 0 over 3px outside it.
    let s = 0, n = 0
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { s += hole1[(y + dy) * W + x + dx]; n++ }
    const w = Math.min(1, (s / n) * 1.6)
    if (!w) continue
    const c = sm[Math.max(0, Math.min(sm.length - 1, y - (yTop - 2)))]
    if (!c) continue
    for (let k = 0; k < 3; k++) base[i * 3 + k] = master[i * 3 + k] * (1 - w) + c[k] * w
  }
}
await sharp(base, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: 82, effort: 6 }).toFile(`${outDir}/eyes-base.webp`)

// Irises: the original's pixels inside the (slightly grown, feathered) iris shape.
const coreL = dilate(aL, 2), coreR = dilate(aR, 2)
for (const [name, h] of [['left', coreL], ['right', coreR]]) {
  const a = new Uint8Array(N)
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    let s = 0
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += h[(y + dy) * W + x + dx]
    a[y * W + x] = Math.round((s / 9) * 255)
  }
  const rgba = Buffer.alloc(N * 4)
  for (let i = 0; i < N; i++) {
    rgba[i * 4] = master[i * 3]; rgba[i * 4 + 1] = master[i * 3 + 1]; rgba[i * 4 + 2] = master[i * 3 + 2]
    rgba[i * 4 + 3] = a[i]
  }
  await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 88, alphaQuality: 100, effort: 6 }).toFile(`${outDir}/eyes-iris-${name}.webp`)
}
console.log('done')
