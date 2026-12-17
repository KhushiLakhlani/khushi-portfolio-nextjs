import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import StarBackground from '@/components/StarBackground'
import GlassCard from '@/components/GlassCard'
import { gradientText, tagColors } from '@/components/styles'
import { LINEDATA_APPROVED, showLinedataCaseStudy } from '@/content/site'

// The approved wording lives in content/linedata.md; this page only lays it out.

/** Parses the small markdown subset the file uses: #, ##, ### headings, paragraphs and "- " lists. */
function parse(md) {
  const blocks = []
  for (const raw of md.split('\n')) {
    const line = raw.trimEnd()
    const heading = line.match(/^(#{1,3}) (.*)$/)
    if (heading) blocks.push({ type: `h${heading[1].length}`, text: heading[2] })
    else if (line.startsWith('- ')) {
      const last = blocks.at(-1)
      if (last?.type === 'ul') last.items.push(line.slice(2))
      else blocks.push({ type: 'ul', items: [line.slice(2)] })
    } else if (line.trim()) blocks.push({ type: 'p', text: line.trim() })
  }
  return blocks
}

/** Splits the document into the H1 intro and one section per H2. */
function load() {
  const blocks = parse(fs.readFileSync(path.join(process.cwd(), 'content', 'linedata.md'), 'utf8'))
  const title = blocks.find((b) => b.type === 'h1').text
  const firstH2 = blocks.findIndex((b) => b.type === 'h2')
  const intro = blocks.slice(1, firstH2).map((b) => b.text)
  const sections = []
  for (const b of blocks.slice(firstH2)) {
    if (b.type === 'h2') sections.push({ heading: b.text, blocks: [] })
    else sections.at(-1).blocks.push(b)
  }
  // Results shows only once its [ADD METRIC] placeholder has been replaced.
  const visible = sections.filter((s) => !(s.heading === 'Results' && JSON.stringify(s.blocks).includes('[ADD')))
  return { title, intro, sections: visible }
}

export const metadata = {
  title: 'Product Analyst Co-op · Linedata — Khushi Lakhlani',
  // Keep the preview out of search engines until it is approved.
  robots: LINEDATA_APPROVED ? undefined : { index: false, follow: false },
}

const eyebrow = { color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }
const h2Style = { fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: 20 }
const body = { fontSize: 16, lineHeight: 1.75, color: 'var(--text-secondary)' }
const backLink = { fontSize: 14, fontWeight: 600, color: '#c4b5fd', textDecoration: 'none' }

function Blocks({ blocks }) {
  return blocks.map((b, i) =>
    b.type === 'ul' ? (
      <ul key={i} style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {b.items.map((item, j) => (
          <li key={j} style={{ ...body, display: 'flex', alignItems: 'flex-start', gap: 12 }}>
            <span style={{ marginTop: 11, width: 6, height: 6, borderRadius: '50%', flexShrink: 0, background: '#10b981' }} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    ) : (
      <p key={i} style={body}>{b.text}</p>
    )
  )
}

function Section({ section }) {
  const { heading, blocks } = section

  // "What I worked on": one card per ### workstream.
  if (blocks.some((b) => b.type === 'h3')) {
    const cards = []
    for (const b of blocks) {
      if (b.type === 'h3') cards.push({ title: b.text, blocks: [] })
      else cards.at(-1)?.blocks.push(b)
    }
    return (
      <section style={{ marginTop: 64 }}>
        <h2 style={h2Style}>{heading}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: 20 }}>
          {cards.map((c) => (
            <GlassCard key={c.title} style={{ padding: 28, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #10b981, transparent)' }} />
              <h3 style={{ fontSize: 18, fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)', marginBottom: 12 }}>{c.title}</h3>
              <Blocks blocks={c.blocks} />
            </GlassCard>
          ))}
        </div>
      </section>
    )
  }

  // "Skills and tools": the " · " separated line becomes tags.
  if (heading === 'Skills and tools') {
    const skills = blocks.map((b) => b.text).join(' · ').split(' · ')
    return (
      <section style={{ marginTop: 64 }}>
        <h2 style={h2Style}>{heading}</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {skills.map((s, i) => <span key={s} style={tagColors[i % tagColors.length]}>{s}</span>)}
        </div>
      </section>
    )
  }

  return (
    <section style={{ marginTop: 64 }}>
      <h2 style={h2Style}>{heading}</h2>
      <GlassCard hover={false} style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Blocks blocks={blocks} />
      </GlassCard>
    </section>
  )
}

export default function LinedataPage() {
  if (!showLinedataCaseStudy) notFound()
  const { title, intro, sections } = load()
  const [role, company] = title.split(' · ')
  const [location, ...about] = intro

  return (
    <>
      <StarBackground />
      <main style={{ position: 'relative', zIndex: 1, overflowX: 'clip', padding: '64px 24px 112px' }}>
        <div style={{ position: 'absolute', top: -200, right: -150, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,0.18) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '56rem', margin: '0 auto', position: 'relative' }}>
          <Link href="/#experience" style={backLink}>← Back to home</Link>

          <header style={{ marginTop: 48 }}>
            <p style={eyebrow}>{location}</p>
            <h1 style={{ fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', fontWeight: 700, lineHeight: 1.1, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>
              {role} <span style={{ color: 'var(--text-tertiary)' }}>·</span> <span style={gradientText}>{company}</span>
            </h1>
            {about.map((t) => <p key={t} style={{ ...body, marginTop: 20, maxWidth: 640 }}>{t}</p>)}
          </header>

          {sections.map((s) => <Section key={s.heading} section={s} />)}

          <div style={{ marginTop: 64 }}>
            <Link href="/#experience" style={backLink}>← Back to home</Link>
          </div>
        </div>
      </main>
    </>
  )
}
