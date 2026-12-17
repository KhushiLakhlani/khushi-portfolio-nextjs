// node stab.mjs <still> <framesDir> <out.json> [s0 left0 top0]
// Fits every clip frame onto the still: still = (left + u*s, top + v*s) for frame pixel (u,v).
// Frame 0 is matched whole; later frames ignore the head box, so only the body, hair and
// background (which should not move) drive the fit. Each frame starts from the previous fit.
import { createRequire } from 'node:module'; import { readdirSync, writeFileSync } from 'node:fs'; import { join } from 'node:path'
const sharp = createRequire(import.meta.url)('sharp')
const [stillPath, dir, out, a0, b0, c0] = process.argv.slice(2)
const HEAD = { x0: 250, x1: 790, y0: 250, y1: 900 } // still coords: hair crown to below chin

async function grey(input, w) { const { data, info } = await sharp(input).greyscale().resize({ width: w }).raw().toBuffer({ resolveWithObject: true }); return { d: data, w: info.width, h: info.height } }
const { width: SW } = await sharp(stillPath).metadata()
const stills = { 4: await grey(stillPath, SW / 4), 2: await grey(stillPath, SW / 2), 1: await grey(stillPath, SW) }

function score(fr, L, st, s, left, top, mask) {
  let sum = 0, n = 0
  for (let fy = 0; fy < fr.h; fy++) for (let fx = 0; fx < fr.w; fx++) {
    const x = left + fx * L * s, y = top + fy * L * s
    if (mask && x > HEAD.x0 && x < HEAD.x1 && y > HEAD.y0 && y < HEAD.y1) continue
    const sx = x / L, sy = y / L // still sampled at the same level
    if (sx < 0 || sy < 0 || sx >= st.w - 1 || sy >= st.h - 1) continue
    const x0 = sx | 0, y0 = sy | 0, a = sx - x0, b = sy - y0, i = y0 * st.w + x0
    const v = (st.d[i] * (1 - a) + st.d[i + 1] * a) * (1 - b) + (st.d[i + st.w] * (1 - a) + st.d[i + st.w + 1] * a) * b
    sum += Math.abs(v - fr.d[fy * fr.w + fx]); n++
  }
  return n < fr.w * fr.h * 0.15 ? Infinity : sum / n
}
function search(fr, L, c, ds, ss, dd, sd, mask) {
  let best = { ...c, err: Infinity }
  for (let s = c.s - ds; s <= c.s + ds + 1e-9; s += ss)
    for (let l = c.left - dd; l <= c.left + dd + 1e-9; l += sd)
      for (let t = c.top - dd; t <= c.top + dd + 1e-9; t += sd) {
        const err = score(fr, L, stills[L], s, l, t, mask)
        if (err < best.err) best = { s, left: l, top: t, err }
      }
  return best
}

const files = readdirSync(dir).filter((f) => f.endsWith('.png')).sort()
let cur = { s: Number(a0 ?? 0.82), left: Number(b0 ?? 0), top: Number(c0 ?? 450) }
const fits = []
for (const [k, f] of files.entries()) {
  const mask = k > 0
  const f4 = await grey(join(dir, f), 320), f2 = await grey(join(dir, f), 640)
  if (k === 0) cur = search(f4, 4, cur, 0.08, 0.01, 64, 8, false)
  cur = search(f4, 4, cur, 0.024, 0.006, 12, 4, mask)
  cur = search(f2, 2, cur, 0.006, 0.002, 4, 1, mask)
  cur = search(f2, 2, cur, 0.002, 0.001, 1, 0.5, mask)
  fits.push({ f, s: +cur.s.toFixed(4), left: +cur.left.toFixed(1), top: +cur.top.toFixed(1), err: +cur.err.toFixed(2) })
  if (k % 8 === 0 || k === files.length - 1) console.log(JSON.stringify(fits.at(-1)))
}
writeFileSync(out, JSON.stringify(fits, null, 1))
