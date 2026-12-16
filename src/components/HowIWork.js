'use client'

import ScrollReveal from './ScrollReveal'
import GlassCard from './GlassCard'
import { tagPink, tagPurple, tagBlue, gradientText } from './styles'
import { howIWork, certifications, published } from '@/content/site'

const tc = [tagPink, tagPurple, tagBlue]
const accents = ['#ec4899', '#a855f7', '#3b82f6', '#10b981']

export default function HowIWork() {
  return (
    <section id="how-i-work" style={{ padding: '112px 24px' }}>
      <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
        <ScrollReveal>
          <p style={{ color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>How I work</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: 16, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>{howIWork.heading}</h2>
          <p style={{ fontSize: 18, lineHeight: 1.7, maxWidth: 640, marginBottom: 56, color: 'var(--text-secondary)' }}>{howIWork.intro}</p>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: 20, marginBottom: 40 }}>
          {howIWork.pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.title} delay={(i % 2) + 1}>
              <GlassCard style={{ padding: 28, height: '100%', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${accents[i % 4]}, transparent)` }} />
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>{pillar.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 16, color: 'var(--text-secondary)' }}>{pillar.line}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {published(pillar.evidence).map((item, j) => (
                    <li key={j} style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--text-tertiary)', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <span style={{ marginTop: 6, width: 4, height: 4, borderRadius: '50%', flexShrink: 0, background: accents[i % 4] }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <GlassCard style={{ padding: 32, borderLeft: '2px solid #a855f7' }} hover={false}>
            <p style={{ color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>Tools</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
              {howIWork.tools.map((t, j) => <span key={t} style={tc[j % 3]}>{t}</span>)}
            </div>
            <p style={{ color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>Certifications</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
              {certifications.map((cert, i) => (
                <div key={cert} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <span style={{ ...gradientText, fontWeight: 700, fontSize: 14, marginTop: 2 }}>{String(i + 1).padStart(2, '0')}</span>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{cert}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  )
}
