'use client'

import { useId, useState } from 'react'
import { isDraft, proof } from '@/content/site'
import Reveal from './Reveal'
import styles from './Proof.module.css'

// Michael's recommendation on deep burgundy, the full text behind a toggle,
// then the companies line back on the page colour.
export default function Proof() {
  const t = proof.testimonial
  const [open, setOpen] = useState(false)
  const fullId = useId()
  const hasLink = t.linkedin && !isDraft(t.linkedin)

  return (
    <>
      <section className={styles.band} aria-labelledby="proof-heading">
        <Reveal className={`page-width ${styles.inner}`}>
          <h2 id="proof-heading" className="visually-hidden">What people say</h2>
          <figure className={styles.figure}>
            <blockquote className={styles.quote} data-reveal>
              <p>{t.pullQuote}</p>
            </blockquote>
            <figcaption className={styles.caption} data-reveal>
              {hasLink
                ? <a href={t.linkedin} target="_blank" rel="noopener noreferrer" className={styles.name}>{t.name}</a>
                : <span className={styles.name}>{t.name}</span>}
              <span>{t.title}</span>
              {t.relationship && <span>{t.relationship}</span>}
            </figcaption>
          </figure>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={fullId}
            onClick={() => setOpen(!open)}
            data-reveal
          >
            {open ? 'Hide full recommendation' : 'Read full recommendation'}
          </button>
          <p id={fullId} hidden={!open} className={styles.full}>{t.text}</p>
        </Reveal>
      </section>
      <p className={`page-width ${styles.companies}`}>{proof.companies}</p>
    </>
  )
}
