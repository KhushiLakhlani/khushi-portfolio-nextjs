import fs from 'node:fs'
import path from 'node:path'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Closing from '@/components/Closing'
import LinkList from '@/components/LinkList'
import Tags from '@/components/Tags'
import { LINEDATA_APPROVED, showLinedataCaseStudy } from '@/content/site'
import styles from '@/components/Page.module.css'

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

function Blocks({ blocks }) {
  return blocks.map((b, i) =>
    b.type === 'ul' ? (
      <ul key={i} className={styles.points}>
        {b.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    ) : (
      <p key={i} className={styles.text}>{b.text}</p>
    )
  )
}

function Section({ section }) {
  const { heading, blocks } = section
  const id = heading.toLowerCase().replace(/[^a-z]+/g, '-')

  // "What I worked on": one hairline entry per ### workstream.
  if (blocks.some((b) => b.type === 'h3')) {
    const items = []
    for (const b of blocks) {
      if (b.type === 'h3') items.push({ title: b.text, blocks: [] })
      else items.at(-1)?.blocks.push(b)
    }
    return (
      <section className={styles.section} aria-labelledby={id}>
        <h2 id={id} className={styles.sectionHeading}>{heading}</h2>
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.title} className={styles.entry}>
              <h3 className={styles.entryTitle}>{item.title}</h3>
              <div className={styles.body}><Blocks blocks={item.blocks} /></div>
            </li>
          ))}
        </ul>
      </section>
    )
  }

  // "Skills and tools": the " · " separated line becomes tags.
  if (heading === 'Skills and tools') {
    const skills = blocks.map((b) => b.text).join(' · ').split(' · ')
    return (
      <section className={styles.section} aria-labelledby={id}>
        <h2 id={id} className={styles.sectionHeading}>{heading}</h2>
        <div className={styles.offset}><Tags items={skills} label="Skills and tools" /></div>
      </section>
    )
  }

  return (
    <section className={styles.section} aria-labelledby={id}>
      <h2 id={id} className={styles.sectionHeading}>{heading}</h2>
      <div className={`${styles.body} ${styles.offset}`}><Blocks blocks={blocks} /></div>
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
      <Navbar current="/work" />
      <main className={`page-width ${styles.main}`}>
        <header className={styles.header}>
          <p className={styles.meta}>{location}</p>
          <h1 className={styles.title}>{role} · {company}</h1>
          {about.map((t) => <p key={t} className={styles.lede}>{t}</p>)}
        </header>

        {sections.map((s) => <Section key={s.heading} section={s} />)}

        <div className={styles.offset}><LinkList links={[{ label: 'All work experience', href: '/work' }]} /></div>
      </main>
      <Closing />
    </>
  )
}
