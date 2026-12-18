'use client'

import { useId, useState } from 'react'
import { isDraft } from '@/content/site'
import styles from './About.module.css'

// One recommendation on /about: the pull quote, with the full text behind a
// toggle. A short recommendation without a pull quote shows in full.
export default function Testimonial({ t }) {
  const [open, setOpen] = useState(false)
  const fullId = useId()
  const hasLink = t.linkedin && !isDraft(t.linkedin)

  return (
    <figure className={styles.quote}>
      <blockquote className={styles.blockquote}><p>{t.pullQuote ?? t.text}</p></blockquote>
      <figcaption className={styles.caption}>
        {hasLink ? (
          <a href={t.linkedin} className="text-link" target="_blank" rel="noopener noreferrer">
            {t.name}<span className="visually-hidden"> on LinkedIn (opens in a new tab)</span>
          </a>
        ) : (
          <span className={styles.name}>{t.name}</span>
        )}
        <span className={styles.role}>{[t.title, t.company].filter(Boolean).join(', ')}</span>
      </figcaption>
      {t.pullQuote && (
        <>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={fullId}
            onClick={() => setOpen(!open)}
          >
            {open ? 'Hide full recommendation' : 'Read full recommendation'}
          </button>
          <p id={fullId} hidden={!open} className={styles.full}>{t.text}</p>
        </>
      )}
    </figure>
  )
}
