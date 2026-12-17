'use client'

import { useEffect } from 'react'
import { track } from '@vercel/analytics'
import { links } from '@/content/site'

// Sends one custom Vercel Analytics event per click on my LinkedIn or a case
// study link, wherever it sits on the page. `location` is the section it was
// clicked in (navbar, hero, contact, …) so we can see which placements work.
function eventFor(href) {
  if (!href) return null
  if (href.startsWith('/work/')) return 'Read case study'
  if (href === links.linkedin) return 'LinkedIn' // not testimonial authors' profiles
  return null
}

export default function LinkClickTracker() {
  useEffect(() => {
    function onClick(e) {
      const a = e.target.closest?.('a[href]')
      if (!a) return
      const name = eventFor(a.getAttribute('href'))
      if (!name) return
      const location = a.closest('nav') ? 'navbar'
        : a.closest('footer') ? 'footer'
        : a.closest('section[id]')?.id || 'hero'
      track(name, { location })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}
