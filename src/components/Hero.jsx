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

          <div className={styles.actions}>
            <a href={hero.primaryCta.href} className="button">{hero.primaryCta.label}</a>
            <a href={hero.secondaryCta.href} className="text-link" target="_blank" rel="noopener noreferrer">
              {hero.secondaryCta.label}<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className={styles.avatar}>
          <AvatarTurn alt={hero.avatar.alt} sizes="(min-width: 56rem) 560px, 90vw" />
        </div>
      </div>
    </section>
  )
}
