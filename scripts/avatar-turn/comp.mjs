// node comp.mjs <still> <leftDir> <leftFit> <rightDir> <rightFit> <outDir> [skipLeft e.g. 12-20] [skipRight]
// Picks 12 frames per clip by how far the face has turned, composites the head of each
// (soft oval, also faded where the clip frame runs out) onto the still, and writes the
// frames, a contact sheet, a GIF sweep and a stats file.
import { createRequire } from 'node:module'; import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'; import { join } from 'node:path'
const sharp = createRequire(import.meta.url)('sharp')
const [stillPath, lDir, lFit, rDir, rFit, out, skipL, skipR] = process.argv.slice(2)
const W = 1040, H = 1512, HALF = 12
const OVAL = { cx: Number(process.env.CX ?? 520), cy: Number(process.env.CY ?? 545), rx: Number(process.env.RX ?? 265), ry: Number(process.env.RY ?? 345), feather: Number(process.env.FEATHER ?? 70) }
const EDGE = 40 // fade where the clip frame ends
const range = (s) => { if (!s) return new Set(); const [a, b] = s.split('-').map(Number); return new Set(Array.from({ length: b - a + 1 }, (_, i) => a + i)) }
const stillRaw = await sharp(stillPath).removeAlpha().raw().toBuffer()

async function placedRaw(framePath, { s, left, top }) {
  const { data: fr, info } = await sharp(framePath).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const fw = info.width, fh = info.height
  const out = Buffer.alloc(W * H * 3), cover = new Float32Array(W * H)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = (x - left) / s, v = (y - top) / s, o = (y * W + x) * 3
    if (u < 0 || v < 0 || u >= fw - 1 || v >= fh - 1) { stillRaw.copy(out, o, o, o + 3); continue }
    const x0 = u | 0, y0 = v | 0, a = u - x0, b = v - y0, i = (y0 * fw + x0) * 3
    for (let c = 0; c < 3; c++) out[o + c] = (fr[i + c] * (1 - a) + fr[i + 3 + c] * a) * (1 - b) + (fr[i + fw * 3 + c] * (1 - a) + fr[i + fw * 3 + 3 + c] * a) * b
    // distance to the frame's edge, in still pixels
    cover[y * W + x] = Math.min(1, Math.min(u, v, fw - 1 - u, fh - 1 - v) * s / EDGE)
  }
  return { out, cover }
}
function faceCentre(get) { // mean x of skin pixels between brows and mouth
  let sx = 0, n = 0
  for (let y = 520; y <= 760; y += 4) for (let x = 250; x <= 790; x += 2) { const p = get(x, y); if (p && p[0] > 140 && p[0] > p[1] && p[1] > p[2] && p[0] - p[2] > 45) { sx += x; n++ } }
  return n ? sx / n : NaN
}
const ovalW = new Float32Array(W * H)
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const d = Math.hypot((x - OVAL.cx) / OVAL.rx, (y - OVAL.cy) / OVAL.ry) // 1 at the oval's edge
  const r = Math.min(OVAL.rx, OVAL.ry), dist = (d - 1) * r // ~pixels outside the edge
  ovalW[y * W + x] = Math.min(1, Math.max(0, 0.5 - dist / OVAL.feather))
}

async function pick(dir, fitPath, skip) {
  const fits = JSON.parse(readFileSync(fitPath, 'utf8'))
  const prog = []
  for (const f of fits) {
    const { data: fr, info } = await sharp(join(dir, f.f)).removeAlpha().raw().toBuffer({ resolveWithObject: true })
    const get = (x, y) => { const u = Math.round((x - f.left) / f.s), v = Math.round((y - f.top) / f.s); if (u < 0 || v < 0 || u >= info.width || v >= info.height) return null; const i = (v * info.width + u) * 3; return [fr[i], fr[i + 1], fr[i + 2]] }
    prog.push(faceCentre(get))
  }
  const p = prog.map((c) => Math.abs(c - prog[0]))
  const mono = []; p.reduce((m, v, i) => (mono[i] = Math.max(m, v)), 0)
  const pmax = mono.at(-1)
  const picks = []
  for (let k = 1; k <= HALF; k++) {
    const target = (pmax * 0.97 * k) / HALF
    let i = mono.findIndex((m, j) => m >= target && !skip.has(j) && !picks.includes(j))
    if (i < 0) i = fits.length - 1
    picks.push(i)
  }
  return { fits, picks, prog: p.map((v) => +v.toFixed(1)) }
}

rmSync(out, { recursive: true, force: true }); mkdirSync(join(out, 'frames'), { recursive: true })
const L = await pick(lDir, lFit, range(skipL)), R = await pick(rDir, rFit, range(skipR))
const seq = [...L.picks.slice().reverse().map((i) => ({ c: 'L', dir: lDir, fit: L.fits[i], i })), { c: 'still' }, ...R.picks.map((i) => ({ c: 'R', dir: rDir, fit: R.fits[i], i }))]
const labels = []
for (const [n, f] of seq.entries()) {
  let buf
  if (f.c === 'still') buf = stillRaw
  else {
    const { out: pl, cover } = await placedRaw(join(f.dir, f.fit.f), f.fit)
    buf = Buffer.alloc(W * H * 3)
    for (let j = 0; j < W * H; j++) { const w = ovalW[j] * cover[j]; for (let c = 0; c < 3; c++) buf[j * 3 + c] = pl[j * 3 + c] * w + stillRaw[j * 3 + c] * (1 - w) }
  }
  await sharp(buf, { raw: { width: W, height: H, channels: 3 } }).png().toFile(join(out, 'frames', `${String(n).padStart(2, '0')}.png`))
  labels.push(f.c === 'still' ? 'still' : `${f.c}${f.i} s${f.fit.s}`)
}
writeFileSync(join(out, 'stats.json'), JSON.stringify({ oval: OVAL, leftPicks: L.picks, rightPicks: R.picks, leftProgress: L.prog, rightProgress: R.prog, labels }, null, 1))
// contact sheet
const tw = 208, th = Math.round(tw * H / W), cols = 5, lh = 20, tiles = []
for (let n = 0; n < seq.length; n++) {
  const left = (n % cols) * tw, top = Math.floor(n / cols) * (th + lh)
  tiles.push({ input: await sharp(join(out, 'frames', `${String(n).padStart(2, '0')}.png`)).resize(tw, th).toBuffer(), left, top })
  tiles.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${lh}"><text x="4" y="14" font-size="12" font-family="Helvetica">${n}  ${labels[n]}</text></svg>`), left, top: top + th })
}
await sharp({ create: { width: cols * tw, height: Math.ceil(seq.length / cols) * (th + lh), channels: 3, background: '#fff' } }).composite(tiles).png().toFile(join(out, 'contact-sheet.png'))
// head close-up sheet, to judge seams and size
const crop = { left: 220, top: 180, width: 600, height: 800 }, cw = 200, ch = 267, ctiles = []
for (let n = 0; n < seq.length; n++) ctiles.push({ input: await sharp(join(out, 'frames', `${String(n).padStart(2, '0')}.png`)).extract(crop).resize(cw, ch).toBuffer(), left: (n % 9) * cw, top: Math.floor(n / 9) * ch })
await sharp({ create: { width: 9 * cw, height: Math.ceil(seq.length / 9) * ch, channels: 3, background: '#fff' } }).composite(ctiles).png().toFile(join(out, 'heads.png'))
// GIF sweep left -> right -> left
const order = [...seq.keys(), ...[...seq.keys()].reverse().slice(1, -1)]
const gifFrames = await Promise.all(order.map((n) => sharp(join(out, 'frames', `${String(n).padStart(2, '0')}.png`)).resize(360).png().toBuffer()))
await sharp(gifFrames, { join: { animated: true } }).gif({ delay: order.map(() => 70), loop: 0 }).toFile(join(out, 'sweep.gif'))
console.log('left picks', L.picks.join(','), '\nright picks', R.picks.join(','))
