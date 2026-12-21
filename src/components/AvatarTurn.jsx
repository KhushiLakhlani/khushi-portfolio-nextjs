'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import turn from '@/content/avatarTurn.json'
import styles from './AvatarTurn.module.css'

// Share of the remaining distance the head covers each animation frame (0 to 1).
// Higher is snappier, lower glides longer.
export const EASE = 0.12

// A welcome glance WELCOME ms after the page starts loading, or as soon as every
// frame is decoded if that is later. On touch screens (no cursor) an idle glance
// then follows every IDLE_MIN–IDLE_MAX ms. Each glance holds for IDLE_HOLD ms; a
// tap holds the look for TAP_HOLD ms.
const WELCOME = 1500
const IDLE_MIN = 8000
const IDLE_MAX = 12000
const IDLE_HOLD = 1200
const TAP_HOLD = 900
const DRAG_START = 8 // px of horizontal travel before a touch counts as a drag

// Phones and tablets (no cursor) get a one-time wave instead of the head turn: a short
// muted clip that starts and ends on the still. Tapping her waves again.
const WAVE_SRC = '/avatar/turn/wave.mp4'

// The left turn, written by avatar-src/cut-turn.mjs. She only ever turns left;
// anything to her right keeps the centre frame.
const FRAMES = turn.leftFrames

// Where frame n sits in the sheet, as background-size and background-position.
function spriteStyle(frame) {
  const { count, cols } = FRAMES
  const rows = Math.ceil(count / cols)
  const col = frame % cols
  const row = Math.floor(frame / cols)
  return {
    size: `${cols * 100}% ${rows * 100}%`,
    position: `${cols > 1 ? (col / (cols - 1)) * 100 : 0}% ${rows > 1 ? (row / (rows - 1)) * 100 : 0}%`,
  }
}

export default function AvatarTurn({ alt, sizes }) {
  const boxRef = useRef(null)
  const spriteRef = useRef(null)
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [touch, setTouch] = useState(false)
  const [wave, setWave] = useState(false)

  // Fetch the sheet right after first paint, at high priority, so the headline
  // and the still are never held up; ready only once every frame is decoded, so
  // no glance can stall or jump. Reduced motion keeps the still only.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const net = navigator.connection
    if (net && (net.saveData || /(^|-)2g$/.test(net.effectiveType ?? ''))) return
    if (matchMedia('(hover: none), (pointer: coarse)').matches) {
      setWave(true) // phones and tablets: the wave, no sprite sheet to download
      return
    }

    let cancelled = false
    const sheet = new window.Image() // held so the decoded frames stay in memory
    const load = () => {
      sheet.fetchPriority = 'high'
      sheet.decoding = 'async'
      sheet.src = FRAMES.sheet
      sheet.decode()
        .then(() => {
          if (cancelled) return
          setTouch(matchMedia('(hover: none), (pointer: coarse)').matches)
          setReady(true)
        })
        .catch(() => {}) // the still stays
    }
    // Effects run after hydration; one more frame puts the fetch after first paint.
    const raf = requestAnimationFrame(() => setTimeout(load, 0))
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
    }
  }, [])

  // Phones and tablets: wave once WELCOME ms after the page starts loading, then rest
  // on the still. A tap waves again. If the browser blocks playback (e.g. Low Power
  // Mode), the still simply stays.
  useEffect(() => {
    if (!wave) return
    const box = boxRef.current
    const video = videoRef.current
    const show = () => { video.style.visibility = 'visible' }
    const hide = () => { video.style.visibility = 'hidden' }
    const play = () => {
      if (!video.paused && !video.ended) return
      try { video.currentTime = 0 } catch {}
      const p = video.play()
      if (p) p.catch(hide)
    }
    video.addEventListener('playing', show)
    video.addEventListener('ended', hide)
    box.addEventListener('click', play)
    const timer = setTimeout(play, Math.max(0, WELCOME - performance.now()))
    return () => {
      clearTimeout(timer)
      video.removeEventListener('playing', show)
      video.removeEventListener('ended', hide)
      box.removeEventListener('click', play)
    }
  }, [wave])

  useEffect(() => {
    if (!ready) return
    const box = boxRef.current
    const sprite = spriteRef.current
    // pos runs from 0 (centre, looking at the visitor) to 1 (fully turned left)
    let pos = 0
    let target = 0
    let raf = 0
    let shown = 'rest'

    const draw = () => {
      const frame = Math.round(pos * (FRAMES.count - 1))
      const key = frame === 0 ? 'rest' : frame
      if (key === shown) return
      shown = key
      // Frame 0 is the still underneath, so the sprite only shows when turned.
      if (frame === 0) {
        sprite.style.visibility = 'hidden'
        return
      }
      const { size, position } = spriteStyle(frame)
      sprite.style.backgroundImage = `url(${FRAMES.sheet})`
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

    const clamp = (p) => Math.min(1, Math.max(0, p))
    const home = () => aim(0)
    const glance = () => aim(1)
    // Wait until WELCOME ms after the page started loading; frames are decoded already.
    const welcomeDelay = Math.max(0, WELCOME - performance.now())

    if (!touch) {
      // A welcome glance only while the mouse hasn't moved; the first move hands
      // over to cursor tracking.
      let welcomeTimer = 0
      let backTimer = 0
      let moved = false
      welcomeTimer = setTimeout(() => {
        if (moved || document.hidden) return
        glance()
        backTimer = setTimeout(() => { if (!moved) home() }, IDLE_HOLD)
      }, welcomeDelay)
      // Left of the avatar's centre: fully turned at the window's left edge.
      // Right of it: the centre frame.
      const onMove = (e) => {
        if (!moved) { moved = true; clearTimeout(welcomeTimer); clearTimeout(backTimer) }
        const r = box.getBoundingClientRect()
        const cx = r.left + r.width / 2
        aim(clamp((cx - e.clientX) / Math.max(cx, 1)))
      }
      const onOut = (e) => { if (!e.relatedTarget) home() } // the cursor left the window
      window.addEventListener('mousemove', onMove, { passive: true })
      document.addEventListener('mouseout', onOut)
      window.addEventListener('blur', home)
      return () => {
        clearTimeout(welcomeTimer)
        clearTimeout(backTimer)
        window.removeEventListener('mousemove', onMove)
        document.removeEventListener('mouseout', onOut)
        window.removeEventListener('blur', home)
        cancelAnimationFrame(raf)
      }
    }

    // Touch: an idle glance now and then; a tap on her left turns her that way, a
    // drag to the left scrubs the turn; letting go eases back to centre.
    let idleTimer = 0
    let holdTimer = 0
    let inView = true
    let touching = null // { id, x, dragging }

    const clearTimers = () => { clearTimeout(idleTimer); clearTimeout(holdTimer) }
    const canIdle = () => inView && !document.hidden && !touching
    const scheduleIdle = (delay = IDLE_MIN + Math.random() * (IDLE_MAX - IDLE_MIN)) => {
      clearTimeout(idleTimer)
      idleTimer = setTimeout(() => {
        if (!canIdle()) return // resumes when she is back in view
        glance()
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
      aim(clamp((cx - e.clientX) / Math.max(half, 1)))
    }
    const onUp = (e) => {
      if (!touching || e.pointerId !== touching.id) return
      const wasTap = !touching.dragging && e.type === 'pointerup'
      touching = null
      if (wasTap) {
        const { cx } = centre()
        aim(e.clientX < cx ? 1 : 0)
        holdTimer = setTimeout(() => { home(); resume() }, TAP_HOLD)
      } else {
        home()
        resume()
      }
    }

    let firstReport = true // the welcome glance keeps its own timing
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
    scheduleIdle(welcomeDelay)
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
    <div ref={boxRef} className={(touch && ready) || wave ? `${styles.stack} ${styles.touch}` : styles.stack}>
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
      {wave && (
        <video
          ref={videoRef}
          className={styles.wave}
          src={WAVE_SRC}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
        />
      )}
    </div>
  )
}
