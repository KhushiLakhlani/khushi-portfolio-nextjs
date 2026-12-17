import Link from 'next/link'
import { nav } from '@/content/site'
import styles from './Navbar.module.css'

/**
 * The site's one nav. On the homepage it sits over the hero (absolute, from
 * 56rem up); on inner pages it takes its own place in the flow.
 * @param {{ current?: string, overlay?: boolean }} props current: the href of this page.
 */
export default function Navbar({ current, overlay = false }) {
  return (
    <header className={`${styles.bar} ${overlay ? styles.overlay : ''}`}>
      <div className={`page-width ${styles.inner}`}>
        <Link href="/" className={styles.name}>
          Khushi<span className={styles.surname}> Lakhlani</span>
        </Link>
        <nav aria-label="Main">
          <ul className={styles.links}>
            {nav.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  aria-current={item.href === current ? 'page' : undefined}
                  aria-label={item.label}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={`quiet-link ${styles.link}`}
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
