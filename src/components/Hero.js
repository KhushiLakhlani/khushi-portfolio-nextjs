'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { gradientText, btnGlow, btnOutline } from './styles'
import { hero, links } from '@/content/site'

const words = hero.typedWords

export default function Hero() {
  // Start with the first phrase fully typed, so the server-rendered HTML (and
  // crawlers, slow loads, no-JS visitors) see real text instead of an empty line.
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState(words[0])
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const word = words[wordIndex]
    const fullyTyped = !isDeleting && text === word
    const timeout = setTimeout(() => {
      if (fullyTyped) return setIsDeleting(true)
      if (isDeleting && text === '') {
        setIsDeleting(false)
        return setWordIndex((wordIndex + 1) % words.length)
      }
      setText(isDeleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
    }, fullyTyped ? 1500 : isDeleting ? 40 : 80)
    return () => clearTimeout(timeout)
  }, [text, isDeleting, wordIndex])

  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Gradient orbs */}
      <div style={{ position: 'absolute', top: '-200px', right: '-150px', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-150px', left: '-100px', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: '40%', left: '50%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-5 gap-12 items-center relative z-10">
        {/* Text — 3 cols */}
        <div className="md:col-span-3" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p style={{ color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: '2px', textTransform: 'uppercase' }}>
            {hero.eyebrow}
          </p>

          <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', fontWeight: 700, lineHeight: 1.1, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
            Hi, I&apos;m <span style={gradientText}>{hero.name}</span>
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 8, rowGap: 4, fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}>
            <span className="sr-only">{hero.typedPrefix} {words.join(', ')} {hero.typedSuffix}.</span>
            <span aria-hidden="true" style={{ color: 'var(--text-secondary)' }}>{hero.typedPrefix} </span>
            <span aria-hidden="true" style={{ color: '#c4b5fd', fontWeight: 600, borderRight: '2px solid #a855f7', paddingRight: 4, animation: 'blink 1s step-end infinite' }}>
              {text}
            </span>
            <span aria-hidden="true" style={{ color: 'var(--text-secondary)' }}>{hero.typedSuffix}</span>
          </div>

          <p style={{ fontSize: 18, lineHeight: 1.7, maxWidth: 540, color: 'var(--text-tertiary)' }}>
            {hero.subline}
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, paddingTop: 8 }}>
            <a href={hero.primaryCta.href} style={btnGlow}>{hero.primaryCta.label}</a>
            <a href={hero.secondaryCta.href} style={btnOutline}>{hero.secondaryCta.label}</a>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, paddingTop: 16 }}>
            {[
              { href: links.github, label: 'GitHub', d: 'M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z', fill: true },
              { href: links.linkedin, label: 'LinkedIn', d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z', fill: true },
            ].map(({ href, label, d }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid var(--glass-border)', color: 'var(--text-tertiary)', transition: 'all 0.3s', textDecoration: 'none' }}>
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d={d}/></svg>
              </a>
            ))}
            <a href={`mailto:${links.email}`} aria-label="Email"
              style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid var(--glass-border)', color: 'var(--text-tertiary)', transition: 'all 0.3s', textDecoration: 'none' }}>
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </a>
            <a href={links.resume} download={links.resumeFileName} aria-label="Resume"
              style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: '1px solid var(--glass-border)', color: 'var(--text-tertiary)', transition: 'all 0.3s', textDecoration: 'none' }}>
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            </a>
          </div>
        </div>

        {/* Profile — 2 cols */}
        <div className="md:col-span-2 flex justify-center md:justify-end">
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', inset: -4, borderRadius: 24, opacity: 0.5, filter: 'blur(20px)', background: 'linear-gradient(135deg, #ec4899, #a855f7)' }} />
            <div style={{ position: 'relative', width: 'clamp(280px, 25vw, 320px)', height: 'clamp(280px, 25vw, 320px)', borderRadius: 24, overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
              <Image src="/profile.jpg" alt="Khushi Lakhlani" fill priority sizes="(max-width: 768px) 280px, 320px" style={{ objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}