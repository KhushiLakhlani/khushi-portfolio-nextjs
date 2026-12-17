'use client'

import { useEffect, useRef } from 'react'

// The page's one reveal: each block fades in with an 8px rise the first time it
// scrolls into view, its [data-reveal] children staggered by 80ms (styles in
// globals.css). Content is visible without script; only blocks still below the
// fold when the page hydrates are hidden, so nothing on screen ever flickers.
// Reduced motion: nothing is hidden or animated.
export default function Reveal({ as: Tag = 'div', children, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return // already on screen

    el.querySelectorAll('[data-reveal]').forEach((item, i) => item.style.setProperty('--reveal-index', i))
    el.classList.add('reveal-pending')
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.classList.replace('reveal-pending', 'reveal-in')
      io.disconnect()
    }, { rootMargin: '0px 0px -10% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return <Tag ref={ref} {...props}>{children}</Tag>
}
