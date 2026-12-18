import AvatarTurn from './AvatarTurn'
import { hero } from '@/content/site'
import styles from './Hero.module.css'

// Server-rendered: the text and buttons are in the first HTML and never wait on
// the avatar, whose head-turn frames load after the page and start after
// hydration.
export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`page-width ${styles.inner}`}>
        <div className={styles.text}>
          <h1 id="hero-title" className={styles.title}>{hero.headline}</h1>
          <p className={styles.subline}>{hero.subline}</p>

          <a href={hero.scrollCue.href} className={`quiet-link ${styles.cue}`}>
            {hero.scrollCue.label}
            <svg className={styles.arrow} viewBox="0 0 10 16" aria-hidden="true">
              <path d="M5 1v13M1 10l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
          </a>
        </div>

        <div className={styles.avatar}>
          <AvatarTurn alt={hero.avatar.alt} sizes="(min-width: 56rem) 560px, 90vw" />
        </div>
      </div>
    </section>
  )
}
