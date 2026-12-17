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

// One featured project per scroll section, the visual alternating sides.
function Chapter({ chapter, index }) {
  const headingId = `chapter-${chapter.number}-title`
  return (
    <Reveal
      as="article"
      id={`chapter-${chapter.number}`}
      className={[styles.chapter, index % 2 === 1 && styles.flip, chapter.stats && styles.withStats].filter(Boolean).join(' ')}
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

      {/* Illustration slot: a Hairline figure goes here later. The label shows on
          previews only. */}
      <div className={styles.visual} aria-hidden="true" data-reveal>
        {!isProduction && <span className={styles.slotLabel}>[ADD illustration: {chapter.illustration}]</span>}
      </div>

      {chapter.stats && (
        <ul className={styles.stats} aria-label={`${chapter.name} in numbers`}>
          {chapter.stats.map((stat) => (
            <li key={stat.label} className={styles.stat} data-reveal>
              <span className={styles.figure}>{stat.figure}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  )
}

export default function Chapters() {
  return (
    <section id="work" className={`page-width ${styles.section}`} aria-label="Featured work">
      {chapters.map((chapter, i) => <Chapter key={chapter.number} chapter={chapter} index={i} />)}
      <p className={styles.more}>
        <a href={moreWork.href} className="text-link">{moreWork.label}</a>
      </p>
    </section>
  )
}
