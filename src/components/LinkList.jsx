import Link from 'next/link'
import styles from './Page.module.css'

/** A row of text links; external ones open in a new tab. */
export default function LinkList({ links }) {
  if (!links?.length) return null
  return (
    <ul className={styles.links}>
      {links.map((link) => (
        <li key={link.label}>
          {link.external ? (
            <a href={link.href} className="text-link" target="_blank" rel="noopener noreferrer">
              {link.label}<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          ) : (
            <Link href={link.href} className="text-link">{link.label}</Link>
          )}
        </li>
      ))}
    </ul>
  )
}
