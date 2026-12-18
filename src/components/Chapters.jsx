import { Drawer, Sieve, Terrain } from '@lucasmarkes/hairline/react'
import { chapters, isProduction, moreWork } from '@/content/site'
import Reveal from './Reveal'
import styles from './Chapters.module.css'

function ActionLink({ link }) {
  return (
    <a
      href={link.href}
      className="text-link"
      target={link.external ? '_blank' : undefined}
      rel={link.external ? 'noopener noreferrer' : undefined}
    >
      {link.label}
    </a>
  )
}

// Hairline figures by the name each chapter gives (@lucasmarkes/hairline).
const FIGURES = { sieve: Sieve, drawer: Drawer, terrain: Terrain }

// One featured project per scroll section, the visual alternating sides.
function Chapter({ chapter, index }) {
  const headingId = `chapter-${chapter.number}-title`
  const Figure = FIGURES[chapter.illustration]
  return (
    <Reveal
      as="article"
      id={`chapter-${chapter.number}`}
      className={index % 2 === 1 ? `${styles.chapter} ${styles.flip}` : styles.chapter}
      aria-labelledby={headingId}
    >
      <div className={styles.text}>
        <h2 id={headingId} className={styles.heading} data-reveal>
          <span className={styles.kicker}>{chapter.number} {chapter.name}</span>
          <span className={styles.title}>{chapter.title}</span>
        </h2>

        <dl className={styles.rows}>
          {chapter.rows.map((row) => (
            <div key={row.label} className={styles.row} data-reveal>
              <dt className={styles.label}>{row.label}</dt>
              <dd className={styles.value}>{row.text}</dd>
            </div>
          ))}
        </dl>

        {chapter.links.length > 0 && (
          <p className={styles.links} data-reveal>
            {chapter.links.map((link) => <ActionLink key={link.label} link={link} />)}
          </p>
        )}
      </div>

      {/* The project's Hairline figure, or an empty slot until one is chosen (its
          label shows on previews only). Decorative, so hidden from screen readers. */}
      {Figure ? (
        <div className={styles.figure} aria-hidden="true" data-reveal>
          <Figure theme="light" intensity={0.35} />
        </div>
      ) : (
        <div className={styles.visual} aria-hidden="true" data-reveal>
          {!isProduction && <span className={styles.slotLabel}>[ADD illustration: {chapter.illustration}]</span>}
        </div>
      )}
    </Reveal>
  )
}

export default function Chapters() {
  return (
    <section id="work" className={`page-width ${styles.section}`} aria-label="Featured projects">
      {chapters.map((chapter, i) => <Chapter key={chapter.number} chapter={chapter} index={i} />)}
      <p className={styles.more}>
        <a href={moreWork.href} className="text-link">{moreWork.label}</a>
      </p>
    </section>
  )
}
