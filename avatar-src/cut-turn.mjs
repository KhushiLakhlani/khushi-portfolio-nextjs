// Cuts one head-turn clip into the hero avatar's sprite sheet.
//
//   node avatar-src/cut-turn.mjs left  avatar-src/clip-left-v2.mp4
//   node avatar-src/cut-turn.mjs right avatar-src/clip-right-v2.mp4
//
// Options: --count 16 (frames kept, frame 0 included), --end <n> (last frame of the turn;
// found automatically), --blink a-b (blink frames, noted in the config for later),
// --max 400 (sheet budget in KB), --cols 4.
//
// The clip must start on the eyes-centred still with a locked camera. The script:
//  1. extracts every frame (macOS AVFoundation, scripts/extract-frames.swift);
//  2. finds the still inside frame 0 and crops every frame to that box, so the frames
//     line up with the still and keep its proportions;
//  3. tracks the face sideways to find where the turn ends and the head holds;
//  4. keeps --count frames evenly spaced in time from 0 to the end of the turn;
//  5. packs them into public/avatar/turn/<side>.webp and writes frame 0 as the still,
//     public/avatar/turn/still.webp;
//  6. records the side in src/content/avatarTurn.json (the other side is left alone) and
//     writes a contact sheet to avatar-src/contact-<side>.png.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sharp = createRequire(join(root, 'package.json'))('sharp')
const [side, clip, ...rest] = process.argv.slice(2)
if (!['left', 'right'].includes(side) || !clip) {
  console.error('usage: node avatar-src/cut-turn.mjs left|right <clip.mp4> [--count 16] [--end n] [--max 400] [--cols 4]')
  process.exit(2)
}
const opt = {}
for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, '')] = rest[i + 1]
const COUNT = Number(opt.count ?? 16)
const MAX_KB = Number(opt.max ?? 400)
const COLS = Number(opt.cols ?? 4)
const STILL = join(root, 'public/avatar/khushi-avatar-looking-at-you.png')
const OUT = join(root, 'public/avatar/turn')
const CONFIG = join(root, 'src/content/avatarTurn.json')

// 1. frames
const framesDir = join(root, 'avatar-src', `.frames-${side}`)
rmSync(framesDir, { recursive: true, force: true })
console.log(execFileSync('swift', ['-suppress-warnings', join(root, 'scripts/extract-frames.swift'), resolve(clip), framesDir]).toString().trim())
const files = readdirSync(framesDir).filter((f) => f.endsWith('.png')).sort().map((f) => join(framesDir, f))
const { width: FW, height: FH } = await sharp(files[0]).metadata()

// 2. where the still sits in frame 0 (height and position; the camera never moves)
const f0 = await sharp(files[0]).removeAlpha().greyscale().raw().toBuffer()
let box = { err: Infinity }
for (let h = FH - 12; h <= FH + 4; h++) {
  const w = Math.round((h * 1040) / 1512)
  const st = await sharp(STILL).resize(w, h).greyscale().raw().toBuffer()
  const cx = Math.round((FW - w) / 2)
  for (let x0 = cx - 30; x0 <= cx + 30; x0++) {
    for (let y0 = -3; y0 <= FH - h + 3; y0++) {
      let s = 0, n = 0
      for (let y = 0; y < h; y += 4) {
        const fy = y + y0
        if (fy < 0 || fy >= FH) continue
        for (let x = 0; x < w; x += 4) { s += Math.abs(st[y * w + x] - f0[fy * FW + x + x0]); n++ }
      }
      if (s / n < box.err) box = { err: s / n, left: x0, top: y0, width: w, height: h }
    }
  }
}
// keep the box inside the frame
box.top = Math.max(0, box.top)
box.height = Math.min(box.height, FH - box.top)
box.width = Math.round((box.height * 1040) / 1512)
console.log(`still found at x ${box.left}, y ${box.top}, ${box.width}x${box.height} (mean difference ${box.err.toFixed(1)}/255)`)

// 3. face position per frame (skin centroid between brows and mouth), in the cropped box
const skin = (r, g, b) => r > 140 && r > g && g > b && r - b > 45
const band = (y) => Math.round(box.top + y * box.height)
const faceX = []
for (const f of files) {
  const d = await sharp(f).removeAlpha().raw().toBuffer()
  let sx = 0, n = 0
  for (let y = band(0.32); y <= band(0.5); y += 2) {
    for (let x = box.left; x < box.left + box.width; x++) {
      const i = (y * FW + x) * 3
      if (skin(d[i], d[i + 1], d[i + 2])) { sx += x; n++ }
    }
  }
  faceX.push(n ? sx / n : NaN)
}
const moved = faceX.map((x) => Math.abs(x - faceX[0]))
const tail = moved.slice(Math.floor(moved.length * 0.7)).sort((a, b) => a - b)
const hold = tail[Math.floor(tail.length / 2)]
const end = opt.end ? Number(opt.end) : moved.findIndex((m) => m >= hold * 0.97)
// blinks: given with --blink a-b after looking at the clip (eye brightness drifts as the
// face settles, so they are not detected automatically)
const blinks = opt.blink ? (([a, b]) => Array.from({ length: b - a + 1 }, (_, k) => a + k))(opt.blink.split('-').map(Number)) : []
console.log(`face moves ${hold.toFixed(1)}px; the turn ends at frame ${end}` + (blinks.length ? `; blink frames: ${blinks.join(',')}` : ''))

// 4. frames evenly spaced in time from 0 to the end of the turn
const picks = Array.from({ length: COUNT }, (_, k) => Math.round((k * end) / (COUNT - 1)))
console.log(`frames kept: ${picks.join(',')}`)

// 5. crop, pack, still
mkdirSync(OUT, { recursive: true })
const crop = (f) => sharp(f).removeAlpha().extract({ left: box.left, top: box.top, width: box.width, height: box.height })
const tiles = await Promise.all(picks.map(async (p, k) => ({
  input: await crop(files[p]).png().toBuffer(),
  left: (k % COLS) * box.width,
  top: Math.floor(k / COLS) * box.height,
})))
const rows = Math.ceil(picks.length / COLS)
const grid = await sharp({ create: { width: COLS * box.width, height: rows * box.height, channels: 3, background: '#fcf0e6' } })
  .composite(tiles).png().toBuffer()
let sheet
for (let q = 92; q >= 40; q -= 4) {
  sheet = { q, buf: await sharp(grid).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer() }
  if (sheet.buf.length <= MAX_KB * 1024) break
}
writeFileSync(join(OUT, `${side}.webp`), sheet.buf)
const stillPath = join(OUT, 'still.webp')
if (side === 'left' || !existsSync(stillPath)) {
  writeFileSync(stillPath, await crop(files[0]).webp({ quality: 92, effort: 6, smartSubsample: true }).toBuffer())
}
console.log(`${side}.webp: ${COLS * box.width}x${rows * box.height}, quality ${sheet.q}, ${Math.round(sheet.buf.length / 1024)} KB`)

// 6. config + contact sheet
const config = existsSync(CONFIG) ? JSON.parse(readFileSync(CONFIG, 'utf8')) : {}
config.still = '/avatar/turn/still.webp'
config.frameWidth = box.width
config.frameHeight = box.height
config.leftFrames ??= null
config.rightFrames ??= null
config[`${side}Frames`] = {
  sheet: `/avatar/turn/${side}.webp`,
  count: picks.length,
  cols: COLS,
  clipFrames: picks,
  blinkFrames: blinks,
}
writeFileSync(CONFIG, JSON.stringify(config, null, 2) + '\n')

const tw = 180, th = Math.round((tw * box.height) / box.width), lh = 18, cs = []
for (const [k, p] of picks.entries()) {
  const left = (k % 8) * tw, top = Math.floor(k / 8) * (th + lh)
  cs.push({ input: await crop(files[p]).resize(tw, th).toBuffer(), left, top })
  cs.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${lh}"><text x="4" y="13" font-size="12" font-family="Helvetica">${k}: clip frame ${p}</text></svg>`), left, top: top + th })
}
const contact = join(root, 'avatar-src', `contact-${side}.png`)
await sharp({ create: { width: 8 * tw, height: Math.ceil(picks.length / 8) * (th + lh), channels: 3, background: '#ffffff' } })
  .composite(cs).png().toFile(contact)
console.log(`contact sheet: ${contact}`)
