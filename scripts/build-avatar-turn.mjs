// Builds the head-turn sprite sheet for the hero avatar from two clips that start on the
// eyes-centred still: clip A turns one way, clip B the other.
//
// Step 1, frames: extract both clips, line them up with the still, pick evenly spaced frames
// (A reversed, then the still, then B) and write a contact sheet to check by eye.
//   node scripts/build-avatar-turn.mjs frames --a <clipA> --b <clipB> \
//     [--still public/avatar/khushi-avatar-looking-at-you.png] [--count 25] \
//     [--body-from <y>] [--order ab|ba] [--centre still|clip] [--work .avatar-turn]
//   --body-from y  keep the clips above y (pixels in the still) and take the body and laptop
//                  from the still below it, with a soft blend, for when only the body drifts.
//   --order ba     put clip B first, if the sheet comes out mirrored (index 0 must look toward
//                  the left of the screen, because the cursor on the left shows index 0).
//
// Step 2, pack: join the chosen frames into one WebP grid inside a size budget.
//   node scripts/build-avatar-turn.mjs pack [--width 640] [--cols 5] [--min 400] [--max 600] \
//     [--work .avatar-turn] [--out public/avatar]
//   Writes turn-sheet.webp and turn-sheet.json (frame size, grid, count, centre index).
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const sharp = createRequire(import.meta.url)('sharp')
const here = dirname(fileURLToPath(import.meta.url))

const [cmd, ...rest] = process.argv.slice(2)
const opt = {}
for (let i = 0; i < rest.length; i += 2) opt[rest[i].replace(/^--/, '')] = rest[i + 1]
const work = opt.work ?? '.avatar-turn'

if (cmd === 'frames') await frames()
else if (cmd === 'pack') await pack()
else {
  console.error('usage: build-avatar-turn.mjs frames --a <clip> --b <clip> [...] | pack [...]')
  process.exit(2)
}

async function frames() {
  if (!opt.a || !opt.b) throw new Error('frames needs --a and --b')
  const stillPath = opt.still ?? 'public/avatar/khushi-avatar-looking-at-you.png'
  const count = Number(opt.count ?? 25)
  if (count % 2 === 0) throw new Error('--count must be odd so the still sits in the middle')
  const half = (count - 1) / 2

  const still = sharp(stillPath).removeAlpha()
  const { width: W, height: H } = await still.metadata()
  const stillRaw = await still.raw().toBuffer()

  const clips = {}
  for (const name of ['a', 'b']) {
    const dir = join(work, `clip-${name}`)
    rmSync(dir, { recursive: true, force: true })
    console.log(execFileSync('swift', ['-suppress-warnings', join(here, 'extract-frames.swift'), opt[name], dir]).toString().trim())
    const files = readdirSync(dir).filter((f) => f.endsWith('.png')).sort().map((f) => join(dir, f))
    if (files.length < half + 1) throw new Error(`clip ${name} has only ${files.length} frames`)
    const fit = await align(files[0], stillPath, W, H)
    console.log(`clip ${name}: ${files.length} frames, scale ${fit.s.toFixed(4)}, offset ${fit.dx},${fit.dy}, ` +
      `first frame vs still: mean difference ${fit.err.toFixed(1)}/255`)
    // evenly spaced in time from just after the centre frame to the last frame
    const picks = Array.from({ length: half }, (_, k) => Math.round(((k + 1) * (files.length - 1)) / half))
    const ref = await (await placed(files[0], fit, W, H, stillRaw)).raw().toBuffer()
    clips[name] = { files, fit, picks, ref }
  }

  const [first, second] = opt.order === 'ba' ? ['b', 'a'] : ['a', 'b']
  const seq = [
    ...clips[first].picks.slice().reverse().map((i) => ({ clip: first, i })),
    { clip: opt.centre === 'clip' ? second : 'still', i: 0 },
    ...clips[second].picks.map((i) => ({ clip: second, i })),
  ]

  const bodyFrom = opt['body-from'] ? Number(opt['body-from']) : null
  const bodyLayer = bodyFrom == null ? null : await stillBelow(stillRaw, W, H, bodyFrom)

  const outDir = join(work, 'selected')
  rmSync(outDir, { recursive: true, force: true })
  mkdirSync(outDir, { recursive: true })
  const bodyTop = Math.round(H * 0.62) // laptop and lower body, for the drift report
  const report = []
  for (const [n, f] of seq.entries()) {
    let img = f.clip === 'still'
      ? sharp(stillRaw, { raw: { width: W, height: H, channels: 3 } })
      : await placed(clips[f.clip].files[f.i], clips[f.clip].fit, W, H, stillRaw)
    let raw = await img.raw().toBuffer()
    // drift against the clip's own first frame (before any compositing), so cropping and
    // compression don't count
    const ref = f.clip === 'still' ? stillRaw : clips[f.clip].ref
    const bodyDrift = meanDiff(raw, ref, W, bodyTop, H)
    if (bodyLayer) {
      raw = await sharp(raw, { raw: { width: W, height: H, channels: 3 } })
        .composite([{ input: bodyLayer, raw: { width: W, height: H, channels: 4 } }]).removeAlpha().raw().toBuffer()
    }
    writeFileSync(join(outDir, `${String(n).padStart(2, '0')}.png`),
      await sharp(raw, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer())
    report.push({ n, from: f.clip === 'still' ? 'still' : `${f.clip.toUpperCase()}${f.i}`, bodyDrift })
  }
  writeFileSync(join(work, 'frames.json'), JSON.stringify({ W, H, count, centre: half, frames: report }, null, 1))
  console.log(`body and laptop drift vs each clip's first frame (mean difference below y=${bodyTop}, out of 255; under ~3 is steady):`)
  console.log(report.map((r) => `${r.n}:${r.from}=${r.bodyDrift.toFixed(1)}`).join('  '))
  await contactSheet(outDir, report, join(work, 'contact-sheet.png'))
  console.log(`contact sheet: ${join(work, 'contact-sheet.png')}`)
}

async function pack() {
  const dir = join(work, 'selected')
  const files = readdirSync(dir).filter((f) => f.endsWith('.png')).sort().map((f) => join(dir, f))
  const meta = JSON.parse(readFileSync(join(work, 'frames.json'), 'utf8'))
  const fw = Number(opt.width ?? 640)
  const fh = Math.round((fw * meta.H) / meta.W)
  const cols = Number(opt.cols ?? 5)
  const rows = Math.ceil(files.length / cols)
  const min = Number(opt.min ?? 400) * 1024
  const max = Number(opt.max ?? 600) * 1024
  const tiles = await Promise.all(files.map(async (f, i) => ({
    input: await sharp(f).resize(fw, fh, { kernel: 'lanczos3' }).toBuffer(),
    left: (i % cols) * fw, top: Math.floor(i / cols) * fh,
  })))
  const grid = await sharp({ create: { width: cols * fw, height: rows * fh, channels: 3, background: '#ffffff' } })
    .composite(tiles).png().toBuffer()
  // highest quality that fits under the budget
  let best
  for (let q = 90; q >= 40; q -= 4) {
    best = { q, buf: await sharp(grid).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer() }
    if (best.buf.length <= max) break
  }
  const out = opt.out ?? 'public/avatar'
  mkdirSync(out, { recursive: true })
  writeFileSync(join(out, 'turn-sheet.webp'), best.buf)
  const info = { count: files.length, cols, rows, frameWidth: fw, frameHeight: fh, centre: meta.centre }
  writeFileSync(join(out, 'turn-sheet.json'), JSON.stringify(info, null, 2) + '\n')
  const kb = Math.round(best.buf.length / 1024)
  console.log(`turn-sheet.webp: ${cols * fw}x${rows * fh}, quality ${best.q}, ${kb} KB` +
    (best.buf.length > max ? ' (over budget even at the lowest quality: try a smaller --width)' : '') +
    (best.buf.length < min ? ' (under budget: a larger --width would look sharper)' : ''))
}

// ---- alignment: find the scale and offset that make a clip frame sit on the still ----

async function grey(input, width) {
  const { data, info } = await sharp(input).removeAlpha().greyscale().resize(width ? { width } : undefined).raw()
    .toBuffer({ resolveWithObject: true })
  return { data, w: info.width, h: info.height }
}

async function align(framePath, stillPath, W, H) {
  const { width: fw, height: fh } = await sharp(framePath).metadata()
  // The tool either cropped the still to its own aspect ratio (frame inside the still: contain)
  // or padded it (still inside the frame: cover). Search the whole span between the two.
  const contain = Math.min(W / fw, H / fh)
  const cover = Math.max(W / fw, H / fh)
  const levels = [
    { L: 8, lo: contain * 0.92, hi: cover * 1.08, ss: 0.01, dd: 48, sd: 8 },
    { L: 4, ds: 0.012, ss: 0.002, dd: 10, sd: 2 },
    { L: 2, ds: 0.003, ss: 0.001, dd: 2, sd: 1 },
  ]
  let best = { s: (contain + cover) / 2, dx: 0, dy: 0, err: Infinity }
  for (const { L, lo, hi, ds, ss, dd, sd } of levels) {
    const st = await grey(stillPath, Math.round(W / L))
    const g = cover / L // frame pixels -> grid pixels at this level
    const fr = await grey(framePath, Math.round(fw * g))
    const c = best
    best = { ...c, err: Infinity }
    for (let s = lo ?? c.s - ds; s <= (hi ?? c.s + ds) + 1e-9; s += ss) {
      for (let dx = c.dx - dd; dx <= c.dx + dd; dx += sd) {
        for (let dy = c.dy - dd; dy <= c.dy + dd; dy += sd) {
          const err = score(st, fr, W, H, fw, fh, L, g, s, dx, dy)
          if (err < best.err) best = { s, dx, dy, err }
        }
      }
    }
  }
  if (!Number.isFinite(best.err)) throw new Error(`could not line up ${framePath} with the still`)
  return best
}

function score(st, fr, W, H, fw, fh, L, g, s, dx, dy) {
  const left = (W - fw * s) / 2 + dx
  const top = (H - fh * s) / 2 + dy
  let sum = 0, n = 0
  for (let y = 0; y < st.h; y += 1) {
    for (let x = 0; x < st.w; x += 1) {
      const u = ((x * L - left) / s) * g
      const v = ((y * L - top) / s) * g
      if (u < 0 || v < 0 || u >= fr.w - 1 || v >= fr.h - 1) continue
      const x0 = u | 0, y0 = v | 0, a = u - x0, b = v - y0, i = y0 * fr.w + x0
      const val = (fr.data[i] * (1 - a) + fr.data[i + 1] * a) * (1 - b) + (fr.data[i + fr.w] * (1 - a) + fr.data[i + fr.w + 1] * a) * b
      sum += Math.abs(val - st.data[y * st.w + x]); n++
    }
  }
  return n < st.w * st.h * 0.6 ? Infinity : sum / n
}

// resize and crop a clip frame onto the still's canvas using the fitted scale and offset
// anything the clip does not cover (a cropped edge) comes from the still
async function placed(framePath, { s, dx, dy }, W, H, stillRaw) {
  const { width: fw, height: fh } = await sharp(framePath).metadata()
  const rw = Math.round(fw * s), rh = Math.round(fh * s)
  const left = Math.round((W - rw) / 2 + dx), top = Math.round((H - rh) / 2 + dy)
  const resized = await sharp(framePath).removeAlpha().resize(rw, rh, { kernel: 'lanczos3' }).raw().toBuffer()
  const out = Buffer.alloc(W * H * 3)
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const sx = x - left, sy = y - top, o = (y * W + x) * 3
      if (sx >= 0 && sy >= 0 && sx < rw && sy < rh) resized.copy(out, o, (sy * rw + sx) * 3, (sy * rw + sx) * 3 + 3)
      else stillRaw.copy(out, o, o, o + 3)
    }
  }
  return sharp(out, { raw: { width: W, height: H, channels: 3 } })
}

// the still below y, fading in over 48px, as an RGBA layer to lay over a frame
async function stillBelow(stillRaw, W, H, y0) {
  const feather = 48
  const out = Buffer.alloc(W * H * 4)
  for (let y = 0; y < H; y++) {
    const a = Math.round(255 * Math.min(1, Math.max(0, (y - y0 + feather / 2) / feather)))
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3, o = (y * W + x) * 4
      out[o] = stillRaw[i]; out[o + 1] = stillRaw[i + 1]; out[o + 2] = stillRaw[i + 2]; out[o + 3] = a
    }
  }
  return out
}

function meanDiff(a, b, W, y0, y1) {
  let sum = 0
  for (let i = y0 * W * 3; i < y1 * W * 3; i++) sum += Math.abs(a[i] - b[i])
  return sum / ((y1 - y0) * W * 3)
}

async function contactSheet(dir, report, outPath) {
  const files = readdirSync(dir).filter((f) => f.endsWith('.png')).sort()
  const tw = 208, cols = 5
  const { width, height } = await sharp(join(dir, files[0])).metadata()
  const th = Math.round((tw * height) / width), lh = 22
  const rows = Math.ceil(files.length / cols)
  const tiles = []
  for (const [i, f] of files.entries()) {
    const left = (i % cols) * tw, top = Math.floor(i / cols) * (th + lh)
    tiles.push({ input: await sharp(join(dir, f)).resize(tw, th).toBuffer(), left, top })
    const label = `${i}  ${report[i].from}${i === (files.length - 1) / 2 ? '  (centre)' : ''}`
    tiles.push({
      input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${lh}"><text x="6" y="16" font-family="Helvetica" font-size="13" fill="#222">${label}</text></svg>`),
      left, top: top + th,
    })
  }
  await sharp({ create: { width: cols * tw, height: rows * (th + lh), channels: 3, background: '#f4f2f0' } })
    .composite(tiles).png().toFile(outPath)
}

