import Link from 'next/link'
import { nav } from '@/content/site'
import styles from './Navbar.module.css'

// Quiet edge-aligned bar over the first screen; it scrolls away with the hero.
export default function Navbar() {
  return (
    <header className={styles.bar}>
      <div className={`page-width ${styles.inner}`}>
        <Link href="/" className={styles.name}>
          Khushi<span className={styles.surname}> Lakhlani</span>
        </Link>
        <nav aria-label="Main">
          <ul className={styles.links}>
            {nav.map((item) => (
              <li key={item.name}>
                <a href={item.href} download={item.download} className={`quiet-link ${styles.link}`}>{item.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
