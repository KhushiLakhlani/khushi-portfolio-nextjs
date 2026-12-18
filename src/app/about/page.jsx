import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Closing from '@/components/Closing'
import Tags from '@/components/Tags'
import Reveal from '@/components/Reveal'
import { aboutPage, howIWork, education, leadership, certifications, published, isDraft } from '@/content/site'
import styles from '@/components/Page.module.css'
import own from '@/components/About.module.css'

export const metadata = {
  title: 'About — Khushi Lakhlani',
  description: 'From computer science at Coventry to Intel, EY, Northeastern and product analysis at Linedata.',
}

/** Paragraphs with drafts left out of production and marked elsewhere. */
function Paragraphs({ items, className = styles.text }) {
  return published(items).map((t) => (
    <p key={t} className={`${className} ${isDraft(t) ? styles.draft : ''}`}>{t}</p>
  ))
}

function Section({ id, title, children }) {
  return (
    <Reveal as="section" className={styles.section} aria-labelledby={id}>
      <h2 id={id} className={styles.sectionHeading} data-reveal>{title}</h2>
      <div data-reveal>{children}</div>
    </Reveal>
  )
}

export default function AboutPage() {
  const { opening, journey, interests, testimonials } = aboutPage
  return (
    <>
      <Navbar current="/about" />
      <main className={`page-width ${styles.main}`}>
        <header className={styles.header}>
          <h1 className={styles.title}>{aboutPage.title}</h1>
          <Paragraphs items={opening} className={styles.lede} />
        </header>

        <Section id="journey" title="My journey">
          <ol className={styles.list}>
            {journey.map((step) => (
              <li key={step.place} className={styles.entry}>
                <p className={styles.meta}>{step.period}</p>
                <div className={styles.body}>
                  <h3 className={styles.entryTitle}>{step.place}</h3>
                  <p className={styles.entrySub}>{step.detail}</p>
                  <Paragraphs items={step.paragraphs} />
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="interests" title="What I’m interested in">
          <div className={`${styles.body} ${styles.offset}`}>
            <Paragraphs items={interests.paragraphs} />
            <h3 className={own.minorHeading}>Roles I’m open to</h3>
            <Tags items={interests.roles} label="Roles" />
            <h3 className={own.minorHeading}>Outside work</h3>
            <Paragraphs items={interests.outside} />
          </div>
        </Section>

        <Section id="how-i-work" title="How I work">
          <p className={`${styles.lede} ${styles.offset} ${own.intro}`}>
            <span className={own.flow}>{howIWork.heading}.</span> {howIWork.intro}
          </p>
          <ul className={styles.list}>
            {howIWork.pillars.map((pillar) => (
              <li key={pillar.title} className={styles.entry}>
                <h3 className={`${styles.meta} ${own.pillar}`}>{pillar.title}</h3>
                <div className={styles.body}>
                  <p className={own.line}>{pillar.line}</p>
                  <ul className={styles.points}>
                    {published(pillar.evidence).map((e) => (
                      <li key={e} className={isDraft(e) ? styles.draft : undefined}>{e}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.offset}>
            <h3 className={own.minorHeading}>Tools</h3>
            <Tags items={howIWork.tools} />
          </div>
        </Section>

        <Section id="education" title="Education">
          <ul className={styles.list}>
            {education.map((school) => (
              <li key={school.name} className={styles.entry}>
                <p className={styles.meta}>{school.period}<br />{school.location}</p>
                <div className={`${styles.body} ${own.school}`}>
                  <Image src={school.logo} alt="" width={48} height={48} className={own.logo} />
                  <div>
                    <h3 className={styles.entryTitle}>{school.name}</h3>
                    <p className={styles.entrySub}>{school.degree}</p>
                    {school.gpa && <p className={styles.meta}>GPA {school.gpa}</p>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="leadership" title="Leadership">
          <ul className={styles.list}>
            {leadership.map((item) => (
              <li key={item.role + item.org} className={`${styles.entry} ${styles.compact}`}>
                <p className={styles.meta}>{item.period}</p>
                <div className={styles.body}>
                  <h3 className={styles.entryTitle}>{item.role}</h3>
                  <p className={styles.entrySub}>{item.org}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="certifications" title="Certifications">
          <ul className={`${styles.points} ${styles.offset} ${own.certs}`}>
            {certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Section>

        <Section id="testimonials" title="What people say">
          <ul className={styles.list}>
            {testimonials.map((t) => (
              <li key={t.name} className={styles.entry}>
                <p className={styles.meta}>{t.relationship ?? t.company}</p>
                <figure className={`${styles.body} ${own.quote}`}>
                  <blockquote className={own.blockquote}><p>{t.text}</p></blockquote>
                  <figcaption className={own.caption}>
                    {t.linkedin && !isDraft(t.linkedin) ? (
                      <a href={t.linkedin} className="text-link" target="_blank" rel="noopener noreferrer">
                        {t.name}<span className="visually-hidden"> on LinkedIn (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className={own.name}>{t.name}</span>
                    )}
                    <span className={own.role}>{[t.title, t.company].filter(Boolean).join(', ')}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Closing />
    </>
  )
}
