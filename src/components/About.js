'use client'

import ScrollReveal from './ScrollReveal'
import GlassCard from './GlassCard'
import { tagPink, tagPurple, tagBlue } from './styles'

import RichText from './RichText'
import Education from './Education'
import { about } from '@/content/site'

export default function About() {

  return (
    <section id="about" style={{ padding: '112px 24px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-100px', right: '-150px', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-150px', left: '-100px', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: '56rem', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <p style={{ color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>About</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: 48, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
            {about.heading}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={1}>
          <GlassCard style={{ padding: '32px 40px', marginBottom: 32 }} hover={false}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, fontSize: 18, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
              {about.paragraphs.map((p, i) => <p key={i}><RichText text={p} /></p>)}
            </div>
          </GlassCard>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {about.journey.map((item, i) => (
            <ScrollReveal key={item.flag} delay={i + 1}>
              <GlassCard style={{ padding: 24, height: '100%' }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{item.flag}</div>
                <p style={{ fontWeight: 600, marginBottom: 8, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>{item.title}</p>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{item.detail}</p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        <Education />

        <ScrollReveal delay={1}>
          <GlassCard style={{ marginTop: 32, padding: 24, borderLeft: '2px solid #a855f7' }} hover={false}>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
              {about.closing}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
              {about.roleTags.map((t, i) => <span key={t} style={[tagPink, tagPurple, tagBlue][i % 3]}>{t}</span>)}
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  )
}