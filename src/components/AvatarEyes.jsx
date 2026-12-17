'use client'

import { useEffect, useRef } from 'react'
import { preload } from 'react-dom'
import Image from 'next/image'
import styles from './AvatarEyes.module.css'

// ─── Tuning: everything about the eyes lives here ─────────────────────────────
// All distances are pixels at the image's native 1040px width; they scale with
// the rendered size.
export const EYES = {
  // Rest pose: how far each iris is shifted. 0 is the original drawing.
  rest: { left: { x: 0, y: 0 }, right: { x: 0, y: 0 } },
  // How far an iris may move from rest towards the cursor. Keep y below x.
  range: { x: 8, y: 5 },
  // Eye centres, measured from the openings in eye-mask.png (centroids).
  centres: { left: { x: 399.8, y: 593.4 }, right: { x: 594.9, y: 585.2 } },
  // Cursor distance (screen px) at which an iris reaches its full range.
  reach: 320,
  // Share of the remaining distance covered each frame; lower glides slower.
  ease: 0.12,
  // Touch devices: a small glance to one side every few seconds.
  glance: { every: 5200, hold: 1100, amount: 0.5 },
}
// ──────────────────────────────────────────────────────────────────────────────

const W = 1040
const H = 1512
// Built from the original avatar by scripts/build-avatar-eyes.mjs, so at rest
// the avatar is the original drawing: the irises are its own iris pixels, and
// the base is the original with its own eye white painted in behind them.
const SRC = {
  base: '/avatar/eyes-base.webp',
  left: '/avatar/eyes-iris-left.webp',
  right: '/avatar/eyes-iris-right.webp',
  mask: '/avatar/eye-mask.webp',
}

// Iris offset (px at 1040 wide) to a CSS translate: % of the layer's own box,
// which is the full image, so it scales with the rendered avatar.
const toTransform = ({ x, y }) => `translate(${(x / W) * 100}%, ${(y / H) * 100}%)`

export default function AvatarEyes({ alt, sizes }) {
  preload(SRC.mask, { as: 'image', type: 'image/webp' })

  const boxRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return undefined

    const sides = ['left', 'right']
    const els = { left: leftRef.current, right: rightRef.current }
    // Offsets from rest, in px at 1040 wide.
    const current = { left: { x: 0, y: 0 }, right: { x: 0, y: 0 } }
    const target = { left: { x: 0, y: 0 }, right: { x: 0, y: 0 } }
    let frame = 0

    const paint = () => {
      for (const s of sides) {
        const r = EYES.rest[s]
        els[s].style.transform = toTransform({ x: r.x + current[s].x, y: r.y + current[s].y })
      }
    }

    const tick = () => {
      let moving = false
      for (const s of sides) {
        for (const k of ['x', 'y']) {
          const d = target[s][k] - current[s][k]
          if (Math.abs(d) > 0.01) { current[s][k] += d * EYES.ease; moving = true }
          else current[s][k] = target[s][k]
        }
      }
      paint()
      frame = moving ? requestAnimationFrame(tick) : 0
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick) }

    const lookAt = (px, py) => {
      const box = boxRef.current.getBoundingClientRect()
      const scale = box.width / W
      for (const s of sides) {
        const c = EYES.centres[s]
        const dx = px - (box.left + c.x * scale)
        const dy = py - (box.top + c.y * scale)
        const dist = Math.hypot(dx, dy) || 1
        const pull = Math.min(1, dist / EYES.reach)
        target[s].x = (dx / dist) * pull * EYES.range.x
        target[s].y = (dy / dist) * pull * EYES.range.y
      }
      wake()
    }
    const lookHome = () => {
      for (const s of sides) { target[s].x = 0; target[s].y = 0 }
      wake()
    }

    const touch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (touch) {
      // No cursor: a slow glance left or right now and then, then back.
      let side = 1
      let back = 0
      const timer = setInterval(() => {
        side = -side
        for (const s of sides) { target[s].x = side * EYES.glance.amount * EYES.range.x; target[s].y = 0 }
        wake()
        back = setTimeout(lookHome, EYES.glance.hold)
      }, EYES.glance.every)
      return () => { clearInterval(timer); clearTimeout(back); cancelAnimationFrame(frame) }
    }

    const onMove = (e) => lookAt(e.clientX, e.clientY)
    const onOut = (e) => { if (!e.relatedTarget) lookHome() }
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseout', onOut)
    window.addEventListener('blur', lookHome)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseout', onOut)
      window.removeEventListener('blur', lookHome)
      cancelAnimationFrame(frame)
    }
  }, [])

  const layer = { width: W, height: H, 'aria-hidden': true, priority: true, unoptimized: true, sizes }

  return (
    <div ref={boxRef} className={styles.stack} role="img" aria-label={alt}>
      <Image src={SRC.base} alt="" {...layer} className={styles.base} />
      <div className={styles.irisLayer} style={{ '--eye-mask': `url(${SRC.mask})` }} aria-hidden="true">
        <Image ref={leftRef} src={SRC.left} alt="" {...layer} className={styles.iris} style={{ transform: toTransform(EYES.rest.left) }} />
      </div>
      <div className={styles.irisLayer} style={{ '--eye-mask': `url(${SRC.mask})` }} aria-hidden="true">
        <Image ref={rightRef} src={SRC.right} alt="" {...layer} className={styles.iris} style={{ transform: toTransform(EYES.rest.right) }} />
      </div>
    </div>
  )
}
