'use client'

import Link from 'next/link'
import ScrollReveal from './ScrollReveal'
import GlassCard from './GlassCard'
import { gradientText } from './styles'

import { experience as experiences, leadership, published } from '@/content/site'

export default function Experience() {


  return (
    <section id="experience" style={{ padding: '112px 24px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '-100px', right: '-150px', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '-150px', left: '-100px', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: '56rem', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <ScrollReveal>
          <p style={{ color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>Experience</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: 64, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>Where I&apos;ve worked</h2>
        </ScrollReveal>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {experiences.filter(exp => published(exp.description).length > 0).map((exp, i) => (
            <ScrollReveal key={i} delay={i + 1}>
              <GlassCard style={{ padding: 28, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${exp.accent}, transparent)` }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 4, marginBottom: 20 }}>
                  <div>
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>{exp.role}</h3>
                    <p style={{ marginTop: 4, ...gradientText, fontWeight: 600 }}>{exp.company}</p>
                    {exp.summary && <p style={{ marginTop: 4, fontSize: 13, color: 'var(--text-tertiary)' }}>{exp.summary}</p>}
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <p style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>{exp.period}</p>
                    <p style={{ fontSize: 14, color: 'var(--text-tertiary)' }}>{exp.location}</p>
                  </div>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {published(exp.description).map((item, j) => (
                    <li key={j} style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--text-secondary)', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <span style={{ marginTop: 8, width: 6, height: 6, borderRadius: '50%', flexShrink: 0, background: exp.accent }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {exp.readMore && (
                  <Link href={exp.readMore} style={{ display: 'inline-block', marginTop: 20, fontSize: 14, fontWeight: 600, color: '#c4b5fd', textDecoration: 'none' }}>
                    Read more →
                  </Link>
                )}
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div style={{ marginTop: 64 }}>
            <p style={{ color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 24 }}>Leadership & Community</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
              {leadership.map((item, i) => (
                <ScrollReveal key={i} delay={i + 1}>
                  <GlassCard style={{ padding: 20 }}>
                    <p style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>{item.role}</p>
                    <p style={{ fontSize: 14, marginTop: 4, ...gradientText }}>{item.org}</p>
                    <p style={{ fontSize: 12, marginTop: 8, color: 'var(--text-tertiary)' }}>{item.period}</p>
                  </GlassCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}