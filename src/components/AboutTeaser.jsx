import Link from 'next/link'
import { aboutTeaser } from '@/content/site'
import Reveal from './Reveal'
import styles from './AboutTeaser.module.css'

// Homepage: who I am in a few lines, then the way to the full /about page.
export default function AboutTeaser() {
  const { heading, opening, more, link } = aboutTeaser
  return (
    <Reveal as="section" id="about" className={`page-width ${styles.section}`} aria-labelledby="about-heading">
      <h2 id="about-heading" className={styles.heading} data-reveal>{heading}</h2>
      <div className={styles.body}>
        {opening.map((t) => <p key={t} className={styles.lede} data-reveal>{t}</p>)}
        <p className={styles.text} data-reveal>{more.join(' ')}</p>
        <p className={styles.more} data-reveal>
          <Link href={link.href} className="text-link">{link.label}</Link>
        </p>
      </div>
    </Reveal>
  )
}
