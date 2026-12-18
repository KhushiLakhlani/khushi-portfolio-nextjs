'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import turn from '@/content/avatarTurn.json'
import styles from './AvatarTurn.module.css'

// Share of the remaining distance the head covers each animation frame (0 to 1).
// Higher is snappier, lower glides longer.
export const EASE = 0.12

// Touch screens (no cursor): an idle glance every IDLE_MIN–IDLE_MAX ms, held
// for IDLE_HOLD ms; a tap holds the look for TAP_HOLD ms.
const IDLE_FIRST = 2000
const IDLE_MIN = 8000
const IDLE_MAX = 12000
const IDLE_HOLD = 1200
const TAP_HOLD = 900
const DRAG_START = 8 // px of horizontal travel before a touch counts as a drag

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
  const [touch, setTouch] = useState(false)

  // Load the sheets only after the page has loaded, so they never hold up the
  // headline, the fonts or the still. Reduced motion keeps the still only.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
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
        .then(() => {
          if (cancelled) return
          setTouch(matchMedia('(hover: none), (pointer: coarse)').matches)
          setReady(true)
        })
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

    // A side with no frames yet holds the centre.
    const clampSide = (p) => (p < 0 ? (SIDES.left ? Math.max(-1, p) : 0) : (SIDES.right ? Math.min(1, p) : 0))
    const home = () => aim(0)

    if (!touch) {
      // Left of the avatar's centre: fully turned at the window's left edge.
      // Right of it: fully turned at the right edge, once there are right frames.
      const onMove = (e) => {
        const r = box.getBoundingClientRect()
        const cx = r.left + r.width / 2
        aim(e.clientX < cx ? clampSide(-(cx - e.clientX) / Math.max(cx, 1))
          : clampSide((e.clientX - cx) / Math.max(window.innerWidth - cx, 1)))
      }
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
    }

    // Touch: an idle glance now and then, a tap looks toward the tapped side,
    // a horizontal drag scrubs the turn; letting go eases back to centre.
    const turnable = [SIDES.left && -1, SIDES.right && 1].filter(Boolean)
    let idleTimer = 0
    let holdTimer = 0
    let inView = true
    let touching = null // { id, x, dragging }

    const clearTimers = () => { clearTimeout(idleTimer); clearTimeout(holdTimer) }
    const canIdle = () => inView && !document.hidden && !touching
    const scheduleIdle = (delay = IDLE_MIN + Math.random() * (IDLE_MAX - IDLE_MIN)) => {
      clearTimeout(idleTimer)
      if (!turnable.length) return
      idleTimer = setTimeout(() => {
        if (!canIdle()) return // resumes when she is back in view
        aim(turnable[Math.floor(Math.random() * turnable.length)])
        holdTimer = setTimeout(() => { home(); scheduleIdle() }, IDLE_HOLD)
      }, delay)
    }
    const pause = () => { clearTimers(); home() }
    const resume = () => { if (canIdle()) scheduleIdle() }

    const centre = () => {
      const r = box.getBoundingClientRect()
      return { cx: r.left + r.width / 2, half: r.width / 2 }
    }
    const onDown = (e) => {
      if (touching) return
      clearTimers()
      touching = { id: e.pointerId, x: e.clientX, dragging: false }
    }
    const onMovePointer = (e) => {
      if (!touching || e.pointerId !== touching.id) return
      if (!touching.dragging && Math.abs(e.clientX - touching.x) < DRAG_START) return
      touching.dragging = true
      const { cx, half } = centre()
      aim(clampSide((e.clientX - cx) / Math.max(half, 1)))
    }
    const onUp = (e) => {
      if (!touching || e.pointerId !== touching.id) return
      const wasTap = !touching.dragging && e.type === 'pointerup'
      touching = null
      if (wasTap) {
        const { cx } = centre()
        aim(clampSide(e.clientX < cx ? -1 : 1))
        holdTimer = setTimeout(() => { home(); resume() }, TAP_HOLD)
      } else {
        home()
        resume()
      }
    }

    let firstReport = true // the first glance keeps its IDLE_FIRST timing
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (firstReport) { firstReport = false; if (inView) return }
      if (inView) resume()
      else pause()
    })
    io.observe(box)
    const onVisibility = () => (document.hidden ? pause() : resume())

    box.addEventListener('pointerdown', onDown)
    box.addEventListener('pointermove', onMovePointer)
    box.addEventListener('pointerup', onUp)
    box.addEventListener('pointercancel', onUp)
    document.addEventListener('visibilitychange', onVisibility)
    scheduleIdle(IDLE_FIRST)
    return () => {
      clearTimers()
      io.disconnect()
      box.removeEventListener('pointerdown', onDown)
      box.removeEventListener('pointermove', onMovePointer)
      box.removeEventListener('pointerup', onUp)
      box.removeEventListener('pointercancel', onUp)
      document.removeEventListener('visibilitychange', onVisibility)
      cancelAnimationFrame(raf)
    }
  }, [ready, touch])

  return (
    <div ref={boxRef} className={touch && ready ? `${styles.stack} ${styles.touch}` : styles.stack}>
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
