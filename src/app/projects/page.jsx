import Navbar from '@/components/Navbar'
import Closing from '@/components/Closing'
import LinkList from '@/components/LinkList'
import Tags from '@/components/Tags'
import ProjectFigure from '@/components/ProjectFigure'
import Reveal from '@/components/Reveal'
import { projectList } from '@/content/site'
import styles from '@/components/Page.module.css'

export const metadata = {
  title: 'Projects — Khushi Lakhlani',
  description: 'AuditLens, ClauseIQ, HeatSink, PitWall AI and Predictive Maintenance.',
}

export default function ProjectsPage() {
  return (
    <>
      <Navbar current="/projects" />
      <main className={`page-width ${styles.main}`}>
        <header className={styles.header}>
          <h1 className={styles.title}>Projects</h1>
        </header>

        <ul className={styles.list}>
          {projectList.map((p, i) => (
            <Reveal as="li" key={p.title} className={styles.entry}>
              <div data-reveal>
                <p className={styles.meta}>{String(i + 1).padStart(2, '0')}</p>
                <ProjectFigure name={p.figure} />
              </div>
              <div className={styles.body} data-reveal>
                <h2 className={styles.entryTitle}>{p.title}</h2>
                {p.subtitle && <p className={styles.entrySub}>{p.subtitle}</p>}
                <p className={styles.text}>{p.description}</p>
                {p.points && (
                  <ul className={styles.points}>
                    {p.points.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                )}
                <Tags items={p.tech} />
                <LinkList links={p.links} />
              </div>
            </Reveal>
          ))}
        </ul>
      </main>
      <Closing />
    </>
  )
}
