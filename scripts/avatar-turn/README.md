# Head-turn clip tools

Tools from the first attempt at the head-turn avatar, kept for the next clips. The first
clips were landscape crops with a zooming camera; these handle that case.

- `../extract-frames.swift <video> <dir>`: every frame as PNG (macOS AVFoundation, no ffmpeg).
- `stab.mjs <still> <framesDir> <fit.json> [s left top]`: fits each frame onto the still
  (scale + shift), ignoring the head box so the body drives the fit; each frame starts from
  the previous fit. The optional start values are the first frame's rough scale and position.
- `guides.mjs <still> <dir> <fit.json> <idx,...> <out.png> [y ...]`: head crops of placed
  frames with guide lines (the still's eye and chin lines by default) to check head size.
- `comp.mjs <still> <leftDir> <leftFit> <rightDir> <rightFit> <outDir> [skipLeft] [skipRight]`:
  picks 12 frames per side by how far the face has turned, blends each head onto the still
  through a soft oval (env CX, CY, RX, RY, FEATHER), and writes frames, a contact sheet, head
  close-ups and a GIF sweep. Skips take a range such as `14-17` (a blink).
- `strip.mjs <dir> <out.png> <idx,...> [cols]`: quick labelled grid of frames.
- `write-video.swift <pngDir> <out.mp4> <fps>`: PNG frames to H.264, for previews and tests.

Lesson from the first clips: compositing can't invent what the clip never shows. They cut
off the top of the head, so the turned faces had to borrow a front-facing crown from the
still, which left a seam at the hairline. Clips with the whole head in frame and a locked
camera need little of this: `../build-avatar-turn.mjs` alone cuts and packs them.
