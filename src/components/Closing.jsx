import { closing, contact } from '@/content/site'
import Reveal from './Reveal'
import styles from './Closing.module.css'

export default function Closing() {
  return (
    <>
      <Reveal as="section" id="contact" className={`page-width ${styles.section}`} aria-labelledby="contact-heading">
        <h2 id="contact-heading" className={styles.heading} data-reveal>{closing.heading}</h2>
        <p className={styles.blurb} data-reveal>{contact.blurb}</p>
        <ul className={styles.links} data-reveal>
          {closing.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-link"
                download={link.download}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.location} data-reveal>{contact.location}</p>
      </Reveal>
      <footer className="page-width">
        <p className={styles.footer}>© {contact.footerYear} Khushi Lakhlani. {contact.builtWith}.</p>
      </footer>
    </>
  )
}
