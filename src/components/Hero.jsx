import Image from 'next/image'
import { hero } from '@/content/site'
import styles from './Hero.module.css'

// Server-rendered: the text and buttons are in the first HTML and never wait on
// the avatar image, which loads on its own.
export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.inner}>
        <div className={styles.text}>
          <h1 id="hero-title" className={styles.title}>{hero.headline}</h1>
          <p className={styles.subline}>{hero.subline}</p>

          <div className={styles.actions}>
            <a href={hero.primaryCta.href} className={styles.primary}>{hero.primaryCta.label}</a>
            <a href={hero.secondaryCta.href} className={styles.secondary}>{hero.secondaryCta.label}</a>
          </div>

          <div className={styles.now}>
            {hero.now.map((line) => <p key={line}>{line}</p>)}
          </div>
        </div>

        <div className={styles.avatar}>
          <Image
            src={hero.avatar.src}
            alt={hero.avatar.alt}
            width={hero.avatar.width}
            height={hero.avatar.height}
            priority
            sizes="(min-width: 56rem) 560px, 90vw"
            className={styles.avatarImage}
          />
        </div>
      </div>
    </section>
  )
}
