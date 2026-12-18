import Link from 'next/link'
import { homeExperience } from '@/content/site'
import Reveal from './Reveal'
import styles from './Experience.module.css'

// Homepage: three roles, one line each, Linedata's numbers beside it.
export default function Experience() {
  const { heading, roles, stats, link } = homeExperience
  return (
    <Reveal as="section" id="experience" className={`page-width ${styles.section}`} aria-labelledby="experience-heading">
      <h2 id="experience-heading" className={styles.heading} data-reveal>{heading}</h2>
      <ol className={styles.list}>
        {roles.map((job) => (
          <li key={job.company} className={styles.role} data-reveal>
            <p className={styles.period}>{job.period}</p>
            <div className={styles.body}>
              <h3 className={styles.title}>
                {job.role}<span className={styles.company}>{job.company}</span>
              </h3>
              <p className={styles.line}>{job.summary}</p>
              {stats[job.company] && (
                <ul className={styles.stats} aria-label={`${job.company} in numbers`}>
                  {stats[job.company].map((stat) => (
                    <li key={stat.label} className={styles.stat}>
                      <span className={styles.figure}>{stat.figure}</span>
                      <span className={styles.statLabel}>{stat.label}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
      <p className={styles.more} data-reveal>
        <Link href={link.href} className="text-link">{link.label}</Link>
      </p>
    </Reveal>
  )
}
