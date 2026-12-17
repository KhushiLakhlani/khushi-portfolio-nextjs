'use client'

import Image from 'next/image'
import ScrollReveal from './ScrollReveal'
import GlassCard from './GlassCard'

import { education as schools } from '@/content/site'

export default function Education() {

  return (
    <div style={{ marginTop: 48 }}>
      <ScrollReveal>
        <p style={{ color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 20 }}>Education</p>
      </ScrollReveal>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {schools.map((school, i) => (
          <ScrollReveal key={i} delay={i + 1}>
            <GlassCard style={{ padding: 0, overflow: 'hidden', borderRadius: 16 }}>
              <div style={{ display: 'flex', borderLeft: `3px solid ${school.accent}` }}>
                <div style={{ padding: '20px 24px', display: 'flex', gap: 20, alignItems: 'flex-start', width: '100%' }}>
                  {/* Logo */}
                  <div style={{
                    width: 56, height: 56, borderRadius: 14, flexShrink: 0,
                    background: 'var(--bg-surface-hover)',
                    border: '1px solid var(--glass-border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden',
                  }}>
                    <Image
                      src={school.logo}
                      alt={school.name}
                      width={56}
                      height={56}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 14, padding: '6px', background: 'white' }}
                      onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.parentNode.innerHTML = `<span style="font-size:14px;font-weight:700;color:var(--text-secondary)">${school.logoFallback}</span>`
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)', marginBottom: 4 }}>
                      {school.name}
                    </h3>
                    <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 14 }}>
                      {school.degree}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      <span style={{
                        fontSize: 13, padding: '4px 14px', borderRadius: 8,
                        border: '1px solid var(--glass-border)',
                        color: 'var(--text-secondary)', background: 'transparent',
                      }}>
                        {school.period}
                      </span>
                      {school.gpa && (
                        <span style={{
                          fontSize: 13, padding: '4px 14px', borderRadius: 8,
                          border: '1px solid var(--glass-border)',
                          color: 'var(--text-secondary)', background: 'transparent',
                        }}>
                          GPA {school.gpa}
                        </span>
                      )}
                      <span style={{
                        fontSize: 13, padding: '4px 14px', borderRadius: 8,
                        border: '1px solid var(--glass-border)',
                        color: 'var(--text-secondary)', background: 'transparent',
                      }}>
                        {school.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}
