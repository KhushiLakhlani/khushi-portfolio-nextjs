'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import turn from '@/content/avatarTurn.json'
import styles from './AvatarTurn.module.css'

// Share of the remaining distance the head covers each animation frame (0 to 1).
// Higher is snappier, lower glides longer.
export const EASE = 0.12

// Frame lists, written by avatar-src/cut-turn.mjs. A side that is null holds the
// centre frame; adding the right turn only means running the script for it.
const SIDES = { left: turn.leftFrames, right: turn.rightFrames }

// Where frame n of a side's sheet sits, as background-size and background-position.
function spriteStyle(side, frame) {
  const rows = Math.ceil(side.count / side.cols)
  const col = frame % side.cols
  const row = Math.floor(frame / side.cols)
  return {
    size: `${side.cols * 100}% ${rows * 100}%`,
    position: `${side.cols > 1 ? (col / (side.cols - 1)) * 100 : 0}% ${rows > 1 ? (row / (rows - 1)) * 100 : 0}%`,
  }
}

export default function AvatarTurn({ alt, sizes }) {
  const boxRef = useRef(null)
  const spriteRef = useRef(null)
  const [ready, setReady] = useState(false)

  // Load the sheets only where the turn will run, and only after the page has
  // loaded, so they never hold up the headline, the fonts or the still.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (matchMedia('(hover: none), (pointer: coarse)').matches) return
    const net = navigator.connection
    if (net && (net.saveData || /(^|-)2g$/.test(net.effectiveType ?? ''))) return

    let cancelled = false
    const load = () => {
      const sheets = Object.values(SIDES).filter(Boolean).map((side) => side.sheet)
      Promise.all(sheets.map((src) => new Promise((resolve, reject) => {
        const img = new window.Image()
        img.onload = resolve
        img.onerror = reject
        img.src = src
      })))
        .then(() => { if (!cancelled) setReady(true) })
        .catch(() => {}) // the still stays
    }
    if (document.readyState === 'complete') load()
    else window.addEventListener('load', load, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('load', load)
    }
  }, [])

  useEffect(() => {
    if (!ready) return
    const box = boxRef.current
    const sprite = spriteRef.current
    // pos runs from -1 (fully turned left) through 0 (centre) to 1 (fully turned right)
    let pos = 0
    let target = 0
    let raf = 0
    let shown = 'rest'

    const draw = () => {
      const side = pos < 0 ? SIDES.left : SIDES.right
      const frame = side ? Math.round(Math.abs(pos) * (side.count - 1)) : 0
      const key = frame === 0 ? 'rest' : `${side.sheet}#${frame}`
      if (key === shown) return
      shown = key
      // Frame 0 is the still underneath, so the sprite only shows when turned.
      if (frame === 0) {
        sprite.style.visibility = 'hidden'
        return
      }
      const { size, position } = spriteStyle(side, frame)
      sprite.style.backgroundImage = `url(${side.sheet})`
      sprite.style.backgroundSize = size
      sprite.style.backgroundPosition = position
      sprite.style.visibility = 'visible'
    }

    const tick = () => {
      pos += (target - pos) * EASE
      if (Math.abs(target - pos) < 0.002) pos = target
      draw()
      raf = pos === target ? 0 : requestAnimationFrame(tick)
    }
    const aim = (t) => {
      target = t
      if (!raf) raf = requestAnimationFrame(tick)
    }

    // Left of the avatar's centre: fully turned at the window's left edge.
    // Right of it: fully turned at the right edge, once there are right frames.
    const onMove = (e) => {
      const r = box.getBoundingClientRect()
      const cx = r.left + r.width / 2
      if (e.clientX < cx) aim(SIDES.left ? -Math.min(1, (cx - e.clientX) / Math.max(cx, 1)) : 0)
      else aim(SIDES.right ? Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth - cx, 1)) : 0)
    }
    const home = () => aim(0)
    const onOut = (e) => { if (!e.relatedTarget) home() } // the cursor left the window

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseout', onOut)
    window.addEventListener('blur', home)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseout', onOut)
      window.removeEventListener('blur', home)
      cancelAnimationFrame(raf)
    }
  }, [ready])

  return (
    <div ref={boxRef} className={styles.stack}>
      <Image
        src={turn.still}
        alt={alt}
        width={turn.frameWidth}
        height={turn.frameHeight}
        priority
        unoptimized // the exact pixels of frame 0, so rest and motion match
        sizes={sizes}
        className={styles.still}
      />
      <div ref={spriteRef} className={styles.sprite} aria-hidden="true" />
    </div>
  )
}
