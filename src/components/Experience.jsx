import Link from 'next/link'
import { homeExperience } from '@/content/site'
import CompanyLogo from './CompanyLogo'
import Reveal from './Reveal'
import styles from './Experience.module.css'

// Homepage: three roles, one line each, then links to /work and /projects.
export default function Experience() {
  const { heading, roles, links } = homeExperience
  return (
    <Reveal as="section" id="experience" className={`page-width ${styles.section}`} aria-labelledby="experience-heading">
      <h2 id="experience-heading" className={styles.heading} data-reveal>{heading}</h2>
      <ol className={styles.list}>
        {roles.map((job) => (
          <li key={job.company} className={styles.role} data-reveal>
            <div>
              <CompanyLogo logo={job.logo} name={job.short ?? job.company} />
              <p className={styles.period}>{job.period}</p>
            </div>
            <div className={styles.body}>
              <h3 className={styles.title}>
                {job.role}<span className={styles.company}>{job.short ?? job.company}</span>
              </h3>
              <p className={styles.line}>{job.summary}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={styles.more} data-reveal>
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="text-link">{link.label}</Link>
        ))}
      </p>
    </Reveal>
  )
}
