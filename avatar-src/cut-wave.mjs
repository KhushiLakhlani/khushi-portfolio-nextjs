// Cuts the wave clip into the hero avatar's phone greeting: a sprite sheet laid over
// the still, like the head turn.
//
//   node avatar-src/cut-wave.mjs avatar-src/wave-source.mp4
//
// Options: --count 24 (frames kept), --max 490 (sheet budget in KB), --cols 4.
//
// The clip is 720x1280 and closer in than the still. The script:
//  1. extracts every frame (macOS AVFoundation, scripts/extract-frames.swift);
//  2. places each frame in the still at scale 0.562, x 45, y 0 (found by matching the
//     face against public/avatar/turn/still.webp), feathers the clip's left and right
//     edges 24px into the still so the raised hand fades instead of being cut, and
//     eases the first and last 4 frames from the still;
//  3. keeps one wave: clip frames 3-28 then 43-79 (the splice at 28 -> 43 is almost
//     invisible);
//  4. keeps two frames inside each ease and spreads the rest evenly by movement, each
//     holding until the next one's time in the clip (24 fps), so the wave keeps its
//     real timing;
//  5. packs them into public/avatar/turn/wave.webp and records waveFrames (sheet,
//     count, cols, lead, holds) in src/content/avatarTurn.json.
import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sharp = createRequire(join(root, 'package.json'))('sharp')
const [clip, ...rest] = process.argv.slice(2)
if (!clip) {
  console.error('usage: node avatar-src/cut-wave.mjs <clip.mp4> [--count 24] [--max 490] [--cols 4]')
  process.exit(2)
}
const opt = {}
for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, '')] = rest[i + 1]
const COUNT = Number(opt.count ?? 24)
const MAX_KB = Number(opt.max ?? 490)
const COLS = Number(opt.cols ?? 4)
const STILL = join(root, 'public/avatar/turn/still.webp')
const OUT = join(root, 'public/avatar/turn/wave.webp')
const CONFIG = join(root, 'src/content/avatarTurn.json')

const SCALE = 0.562, X0 = 45, Y0 = 0, FEATHER = 24, EASE_N = 4, FPS = 24
const WAVE = [...range(3, 28), ...range(43, 79)]
const DRIFT = 0.8 // frame-to-frame change (0-255) when nothing moves; ignored when spreading frames
function range(a, b) { return Array.from({ length: b - a + 1 }, (_, i) => a + i) }

// 1. frames
const framesDir = join(root, 'avatar-src', '.frames-wave')
rmSync(framesDir, { recursive: true, force: true })
console.log(execFileSync('swift', ['-suppress-warnings', join(root, 'scripts/extract-frames.swift'), resolve(clip), framesDir]).toString().trim())
const files = readdirSync(framesDir).filter((f) => f.endsWith('.png')).sort().map((f) => join(framesDir, f))
const { width: FW, height: FH } = await sharp(files[0]).metadata()
const CW = Math.round(FW * SCALE), CH = Math.round(FH * SCALE)

// 2-3. composite each wave frame into the still
const { width: SW, height: SH } = await sharp(STILL).metadata()
const still = await sharp(STILL).removeAlpha().raw().toBuffer()
const smooth = (u) => { const t = Math.min(1, Math.max(0, u)); return t * t * (3 - 2 * t) }
const frames = []
for (const [k, f] of WAVE.entries()) {
  const c = await sharp(files[f]).removeAlpha().resize(CW, CH, { kernel: 'lanczos3' }).raw().toBuffer()
  const w = smooth((Math.min(k, WAVE.length - 1 - k) + 1) / (EASE_N + 1)) // ease from and back to the still
  const buf = Buffer.from(still)
  for (let y = 0; y < SH; y++) {
    const cy = y - Y0
    if (cy < 0 || cy >= CH) continue
    for (let x = X0; x < Math.min(SW, X0 + CW); x++) {
      const cx = x - X0
      const a = w * smooth(Math.min(cx, CW - 1 - cx) / FEATHER)
      if (a <= 0) continue
      const i = (y * SW + x) * 3, j = (cy * CW + cx) * 3
      for (let ch = 0; ch < 3; ch++) buf[i + ch] = Math.round(still[i + ch] * (1 - a) + c[j + ch] * a)
    }
  }
  frames.push(buf)
}
rmSync(framesDir, { recursive: true, force: true })

// 4. two frames inside each ease, the rest spread evenly by movement
const diff = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]); return s / a.length }
const last = frames.length - 1
const cum = [0]
for (let k = 1; k <= last; k++) cum.push(cum[k - 1] + Math.max(0.15, diff(frames[k], frames[k - 1]) - DRIFT))
const START = [2, 5], END = [last - 4, last - 1], LO = 6, HI = last - 5
const mid = []
const m = COUNT - START.length - END.length
for (let i = 0; i < m; i++) {
  const goal = cum[LO] + ((cum[HI] - cum[LO]) * (i + 0.5)) / m
  let k = Math.max(LO, cum.findIndex((c) => c >= goal))
  if (mid.length && k <= mid[mid.length - 1]) k = mid[mid.length - 1] + 1
  mid.push(Math.min(HI, k))
}
const picks = [...START, ...mid, ...END]
const holds = picks.map((k, i) => Math.round(((i + 1 < picks.length ? picks[i + 1] : frames.length) - k) * 1000 / FPS))
const lead = Math.round((picks[0] * 1000) / FPS)
console.log(`frames kept: ${picks.join(',')}`)
console.log(`holds (ms): ${holds.join(',')}; still for ${lead} ms first; ${lead + holds.reduce((a, b) => a + b, 0)} ms in all`)

// 5. pack and record
const rows = Math.ceil(picks.length / COLS)
const tiles = await Promise.all(picks.map(async (k, i) => ({
  input: await sharp(frames[k], { raw: { width: SW, height: SH, channels: 3 } }).png().toBuffer(),
  left: (i % COLS) * SW,
  top: Math.floor(i / COLS) * SH,
})))
const grid = await sharp({ create: { width: COLS * SW, height: rows * SH, channels: 3, background: '#fcf0e6' } })
  .composite(tiles).png().toBuffer()
let sheet
for (let q = 92; q >= 50; q -= 2) {
  sheet = { q, buf: await sharp(grid).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer() }
  if (sheet.buf.length <= MAX_KB * 1024) break
}
writeFileSync(OUT, sheet.buf)
console.log(`wave.webp: ${COLS * SW}x${rows * SH}, quality ${sheet.q}, ${Math.round(sheet.buf.length / 1024)} KB`)

const config = JSON.parse(readFileSync(CONFIG, 'utf8'))
config.waveFrames = {
  sheet: '/avatar/turn/wave.webp',
  count: picks.length,
  cols: COLS,
  lead,
  holds,
  clipFrames: picks.map((k) => WAVE[k]),
}
writeFileSync(CONFIG, JSON.stringify(config, null, 2) + '\n')
