'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import turn from '@/content/avatarTurn.json'
import styles from './AvatarTurn.module.css'

// Share of the remaining distance the head covers each animation frame (0 to 1).
// Higher is snappier, lower glides longer.
export const EASE = 0.12

// Every visitor gets one greeting WELCOME ms after the page starts loading, or as
// soon as every frame is decoded if that is later. On a laptop it is a glance that
// holds for IDLE_HOLD ms, then the cursor takes over. On phones and tablets she
// waves once, then rests on the still; a tap waves again.
const WELCOME = 1500
const IDLE_HOLD = 1200

// The left turn, written by avatar-src/cut-turn.mjs. She only ever turns left;
// anything to her right keeps the centre frame.
const FRAMES = turn.leftFrames
// The wave, written by avatar-src/cut-wave.mjs: the still for lead ms, then each
// frame for its hold, then the still again.
const WAVE = turn.waveFrames

const TOUCH = '(hover: none), (pointer: coarse)'

// Where frame n of a sheet sits, as background-size and background-position.
function spriteStyle(frame, { count, cols } = FRAMES) {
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
  const [ready, setReady] = useState(false)
  const [touch, setTouch] = useState(false)

  // Fetch the sheet right after first paint, at high priority, so the headline
  // and the still are never held up; ready only once every frame is decoded, so
  // no greeting can stall or jump. Touch screens fetch only the wave, laptops only
  // the turn. Reduced motion and save-data keep the still only.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const net = navigator.connection
    if (net && (net.saveData || /(^|-)2g$/.test(net.effectiveType ?? ''))) return

    let cancelled = false
    const isTouch = matchMedia(TOUCH).matches
    const sheet = new window.Image() // held so the decoded frames stay in memory
    const load = () => {
      sheet.fetchPriority = 'high'
      sheet.decoding = 'async'
      sheet.src = isTouch ? WAVE.sheet : FRAMES.sheet
      sheet.decode()
        .then(() => {
          if (cancelled) return
          setTouch(isTouch)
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
      // The welcome glance always plays once; mouse movement doesn't cancel it.
      // Cursor tracking starts when she is back from the greeting.
      let welcomeTimer = 0
      let backTimer = 0
      let tracking = false
      let lastX = null
      const follow = (x) => {
        const r = box.getBoundingClientRect()
        const cx = r.left + r.width / 2
        aim(clamp((cx - x) / Math.max(cx, 1)))
      }
      const startTracking = () => {
        tracking = true
        if (lastX !== null) follow(lastX) // pick up wherever the cursor is now
      }
      welcomeTimer = setTimeout(() => {
        if (document.hidden) { startTracking(); return }
        glance()
        backTimer = setTimeout(() => { home(); startTracking() }, IDLE_HOLD)
      }, welcomeDelay)
      // Left of the avatar's centre: fully turned at the window's left edge.
      // Right of it: the centre frame.
      const onMove = (e) => {
        lastX = e.clientX
        if (tracking) follow(e.clientX)
      }
      const onOut = (e) => { if (tracking && !e.relatedTarget) home() } // the cursor left the window
      window.addEventListener('mousemove', onMove, { passive: true })
      document.addEventListener('mouseout', onOut)
      const onBlur = () => { if (tracking) home() }
      window.addEventListener('blur', onBlur)
      return () => {
        clearTimeout(welcomeTimer)
        clearTimeout(backTimer)
        window.removeEventListener('mousemove', onMove)
        document.removeEventListener('mouseout', onOut)
        window.removeEventListener('blur', onBlur)
        cancelAnimationFrame(raf)
      }
    }

    // Phones and tablets: one wave, then she rests on the still. A tap waves again
    // (a tap during a wave is ignored). The welcome wave waits until she is in view
    // with the tab showing; leaving view or hiding the tab mid-wave stops it on the
    // still.
    let waveRaf = 0
    let waveStart = 0
    let welcomeTimer = 0
    let welcomed = false
    let inView = true
    const ends = [] // when each frame stops showing, in ms from the start of the wave
    WAVE.holds.reduce((t, h) => { ends.push(t + h); return t + h }, WAVE.lead)
    let waveShown = -1

    const showWave = (i) => {
      if (i === waveShown) return
      waveShown = i
      if (i < 0) { sprite.style.visibility = 'hidden'; return }
      const { size, position } = spriteStyle(i, WAVE)
      sprite.style.backgroundImage = `url(${WAVE.sheet})`
      sprite.style.backgroundSize = size
      sprite.style.backgroundPosition = position
      sprite.style.visibility = 'visible'
    }
    const stopWave = () => {
      cancelAnimationFrame(waveRaf)
      waveRaf = 0
      showWave(-1)
    }
    const step = (now) => {
      const t = now - waveStart
      if (t >= ends[ends.length - 1]) { stopWave(); return }
      showWave(t < WAVE.lead ? -1 : ends.findIndex((e) => t < e))
      waveRaf = requestAnimationFrame(step)
    }
    const wave = () => {
      if (waveRaf) return
      waveStart = performance.now()
      waveRaf = requestAnimationFrame(step)
    }

    const canWave = () => inView && !document.hidden
    const welcome = (delay = 0) => {
      if (welcomed) return
      clearTimeout(welcomeTimer)
      welcomeTimer = setTimeout(() => {
        if (!canWave()) return // tried again when she is back
        welcomed = true
        wave()
      }, delay)
    }
    const pause = () => { clearTimeout(welcomeTimer); stopWave() }
    const resume = () => { if (canWave()) welcome() }

    const onTap = () => wave()
    let firstReport = true // the welcome wave keeps its own timing
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (firstReport) { firstReport = false; if (inView) return }
      if (inView) resume()
      else pause()
    })
    io.observe(box)
    const onVisibility = () => (document.hidden ? pause() : resume())

    box.addEventListener('click', onTap)
    document.addEventListener('visibilitychange', onVisibility)
    welcome(welcomeDelay)
    return () => {
      clearTimeout(welcomeTimer)
      cancelAnimationFrame(waveRaf)
      io.disconnect()
      box.removeEventListener('click', onTap)
      document.removeEventListener('visibilitychange', onVisibility)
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
