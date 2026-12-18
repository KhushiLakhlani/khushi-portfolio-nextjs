import Navbar from '@/components/Navbar'
import Closing from '@/components/Closing'
import CompanyLogo from '@/components/CompanyLogo'
import LinkList from '@/components/LinkList'
import Reveal from '@/components/Reveal'
import { experience, published, isDraft } from '@/content/site'
import styles from '@/components/Page.module.css'

export const metadata = {
  title: 'Work experience — Khushi Lakhlani',
  description: 'Product analyst roles at Linedata, Northeastern University, EY and Intel.',
}

export default function WorkPage() {
  return (
    <>
      <Navbar current="/work" />
      <main className={`page-width ${styles.main}`}>
        <header className={styles.header}>
          <h1 className={styles.title}>Work experience</h1>
        </header>

        <ol className={styles.list}>
          {experience.map((job) => {
            const highlights = published((job.highlights ?? []).map((i) => job.description[i]))
            return (
              <Reveal as="li" key={job.company} className={styles.entry}>
                <div data-reveal>
                  <CompanyLogo logo={job.logo} name={job.company} />
                  <p className={styles.meta}>{job.period}<br />{job.location}</p>
                </div>
                <div className={styles.body} data-reveal>
                  <h2 className={styles.entryTitle}>{job.role}</h2>
                  <p className={styles.entrySub}>{job.company}</p>
                  {job.summary && <p className={styles.text}>{job.summary}</p>}
                  {highlights.length > 0 && (
                    <ul className={styles.points}>
                      {highlights.map((h) => (
                        <li key={h} className={isDraft(h) ? styles.draft : undefined}>{h}</li>
                      ))}
                    </ul>
                  )}
                  {job.readMore && <LinkList links={[{ label: 'Read the full story', href: job.readMore }]} />}
                </div>
              </Reveal>
            )
          })}
        </ol>
      </main>
      <Closing />
    </>
  )
}
