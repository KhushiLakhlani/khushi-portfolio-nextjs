// All site copy lives here, so content edits never need component changes.
//
// Placeholders: any text containing "[ADD" is a draft. Drafts show locally and on
// Vercel preview deployments, but are filtered out of production builds (see
// `published` below), so placeholder text never reaches the live site.

/**
 * @typedef {{ label: string, href: string }} Link
 * @typedef {{ company: string, role: string, period: string, location: string,
 *   summary?: string, highlights?: number[], tools?: string[],
 *   logo?: { src: string, width: number, height: number, size?: 'seal' | 'mark' },
 *   description: string[] }} Job
 * @typedef {{ role: string, org: string, period: string }} LeadershipRole
 * @typedef {{ title: string, description: string, points: string[],
 *   tech: string[], github: string, demo?: string }} Project
 * @typedef {{ name: string, degree: string, period: string, location: string,
 *   gpa?: string, logo: { src: string, width: number, height: number, size?: 'seal' | 'mark' } }} School
 * @typedef {{ name: string, title: string, company?: string, relationship?: string,
 *   initials: string, pullQuote?: string, text: string, linkedin: string,
 *   hidden?: boolean }} Testimonial
 */

export const isProduction = process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'

/** True when a string still contains a placeholder. */
export const isDraft = (text) => typeof text === 'string' && text.includes('[ADD')

/** Drops draft strings in production; keeps everything elsewhere. */
export const published = (items) => (isProduction ? items.filter((t) => !isDraft(t)) : items)

export const EY = 'Ernst & Young – Parthenon'

export const links = {
  github: 'https://github.com/KhushiLakhlani',
  linkedin: 'https://linkedin.com/in/khushilakhlani',
}

export const meta = {
  siteUrl: 'https://khushilakhlani.vercel.app',
  title: 'Khushi Lakhlani — Product',
  description: 'Product analyst. I use data to uncover product problems worth solving. Open to associate PM / APM, product analyst, AI product manager, technical PM, and forward deployed PM roles.',
}

// The share image (src/app/opengraph-image.png, twitter-image.png). The home page
// gets it from those files; inner pages name it, since their own openGraph
// block would otherwise drop it.
const shareImage = {
  width: 1200,
  height: 630,
  alt: 'Khushi Lakhlani: I use data to uncover product problems worth solving. Illustrated avatar of Khushi at a laptop.',
}

/** Page metadata with its own canonical and OpenGraph URL (relative to siteUrl). */
export function pageMeta(path, title, description) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'Khushi Lakhlani', type: 'website',
      images: [{ url: '/opengraph-image.png', ...shareImage }] },
    twitter: { card: 'summary_large_image', title, description,
      images: [{ url: '/twitter-image.png', ...shareImage }] },
  }
}

/** Public pages, for the sitemap. */
export const pages = ['/', '/work', '/projects', '/about']

export const hero = {
  headline: 'Hi, I’m Khushi',
  subline: 'I use data to uncover product problems worth solving.',
  scrollCue: { label: 'About me', href: '#about' },
  avatar: { alt: 'Illustrated avatar of Khushi' }, // image and frames: src/content/avatarTurn.json
}

export const about = {
  heading: 'The why behind the work',
  roleTags: ['Associate PM / APM', 'Product Analyst', 'AI Product Manager', 'Technical PM', 'Forward Deployed PM'],
}

/** @type {School[]} */
export const education = [
  { name: 'Northeastern University', degree: 'MS · Information Systems', period: 'Sep 2025 – Dec 2027', location: 'Boston, MA', gpa: '3.8', logo: { src: '/neu-logo.png', width: 750, height: 750, size: 'seal' } },
  { name: 'Coventry University', degree: 'BSc · Computer Science (First Class Honours)', period: 'Jan 2021 – Jul 2024', location: 'Coventry, UK', logo: { src: '/logos/coventry.svg', width: 200, height: 56 } },
]

/** @type {Job[]} */
export const experience = [
  { company: 'Linedata', role: 'Product Analyst Co-op', period: 'Sep 2026 — Dec 2026', location: 'Boston, MA',
    logo: { src: '/logos/linedata.svg', width: 647, height: 165 },
    summary: 'Evaluation, issue analysis and reporting for an AI portfolio assistant.',
    highlights: [0, 1, 2],
    tools: ['Jira', 'Productboard', 'Python', 'SQL', 'Playwright', 'Postman', 'GitHub', 'Excel'],
    description: [
      'Built the evaluation framework for an AI portfolio assistant, covering accuracy, grounding, hallucinations, entitlements, and write safety across 47+ real use cases, and cut retest time per build roughly in half.',
      'Traced 26 issues to recurring failure patterns such as invented capabilities and mixed-up versions, which drove a blocking knowledge-base fix and new high-priority engineering work.',
      'Built an evidence workbook linking tests, issues, and stakeholder feedback to the roadmap, which the team adopted as its working priority list.',
      'Turned a single-owner Python reporting pipeline into a team-run process: automated its AI steps, halved weekly refresh time, and trained teammates to run it.',
    ] },
  { company: 'Northeastern University', role: 'Instructional Assistant', period: 'Jan 2026 — Mar 2026', location: 'Boston, MA',
    logo: { src: '/neu-logo.png', width: 750, height: 750, size: 'seal' },
    tools: ['Canvas', 'Panopto', 'MS Teams', 'Zoom'],
    summary: 'Supporting teaching and students in the Information Systems program.',
    highlights: [1],
    description: ['Supporting teaching and students in the Information Systems program.', 'Provided campus-wide technical troubleshooting support for faculty and staff, resolving system and classroom technology issues to ensure smooth lecture delivery.'] },
  { company: EY, short: 'EY', role: 'Data Analyst Intern', period: 'Jan 2025 — Apr 2025', location: 'Mumbai, India',
    logo: { src: '/logos/ey.svg', width: 392, height: 402, size: 'mark' },
    tools: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel', 'Tableau', 'Power BI'],
    summary: 'Data analysis and automation on 44K+ manufacturing time-series records.',
    highlights: [0, 1, 2],
    description: [
      'Automated analysis of 44K+ manufacturing time-series records, saving the team 10+ hours of manual work every week',
      'Cut data quality issues by 35% with automated validation checks, so analysis started from data the team could trust',
      'Rebuilt data processing as reusable Pandas/NumPy pipelines, improving process efficiency by 18%',
    ] },
  { company: 'Intel Corporation', role: 'Technical Sales Specialist Intern', period: 'Jul 2022 — Sep 2023', location: 'Swindon, UK',
    logo: { src: '/logos/intel.svg', width: 388, height: 151 },
    tools: ['Salesforce', 'Python', 'SQL', 'PowerPoint', 'Excel', 'Tableau', 'Power BI'],
    summary: 'Partner and customer data analysis for go-to-market strategy across EMEA.',
    highlights: [0, 1, 2, 3],
    description: [
      'Embedded within the EMEA analytics and partner data team, supporting data-driven sales strategy.',
      '$3.2M in business value generated by analyzing partner engagement data and delivering competitive research that shaped quarterly go-to-market strategy across EMEA.',
      '$2M in new opportunities identified by synthesizing customer data from Salesforce and e-commerce platforms (Python, SQL) and applying segmentation analysis to surface growth patterns.',
      '50+ cross-functional team members trained through custom materials and presentations, translating complex data into actionable business insights.',
    ] },
]

/** @type {LeadershipRole[]} */
export const leadership = [
  { role: 'Vice President', org: 'Women in Engineering Society', period: 'Sep 2023 — Sep 2024' },
  { role: 'Student Ambassador', org: 'Coventry University', period: 'Oct 2023 — Jul 2024' },
  { role: 'Committee Member', org: 'BCS, The Chartered Institute for IT', period: 'Sep 2021 — Jul 2022' },
  { role: 'Course Representative', org: 'Coventry University Students’ Union', period: 'Sep 2021 — Jun 2022' },
]

/** @type {Project[]} */
export const projects = [
  { title: 'AuditLens', description: 'ML-powered fraud detection that flags accounting anomalies in SEC EDGAR filings for 500 S&P 500 companies, 2006–2026.',
    points: ['XGBoost + SMOTE model ranked every confirmed SEC enforcement case in its top 20 most suspicious filings (0.8% fraud rate)', '13 forensic features based on the Beneish M-Score, plus a PyTorch autoencoder and NLP analysis of 10-K filing text', 'Streamlit dashboard to explore fraud risk scores, history, and feature breakdowns per company'],
    tech: ['Python', 'XGBoost', 'Scikit-learn', 'PyTorch', 'NLP', 'Streamlit', 'SEC EDGAR'],
    github: 'https://github.com/KhushiLakhlani/AuditLens',
    demo: 'https://auditlens.streamlit.app' },
  { title: 'ClauseIQ', description: 'Classifies, explains and clusters legal contract clauses with machine learning.',
    points: ['TF-IDF + Logistic Regression pipeline achieving 90.5% accuracy and 0.86 macro F1 across 7 legal categories', 'LIME explainability layer surfacing word-level drivers behind each classification decision', 'KMeans/NMF topic clustering on the CUAD dataset (510 contracts, 13,823 clauses); deployed on Vercel + Render'],
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'scikit-learn', 'LIME', 'NLP'],
    github: 'https://github.com/KhushiLakhlani/ClauseIQ',
    demo: 'https://clause-iq-lemon.vercel.app' },
  { title: 'HeatSink', description: 'A hackathon screening tool, built end to end with one teammate, that shows where a seawater-cooled AI data center’s waste heat would do the least harm to the ocean.',
    points: ['Identified the need: new Massachusetts guidance means towns must evaluate data center proposals, so we shaped the tool for planners, state reviewers, and fishers', 'Turns fishing-fleet temperature data and a screening plume model into a plain-English verdict: habitat newly pushed past lobster and winter flounder limits, and the largest plant size that stays low-impact', 'Compare up to 4 sites and export a one-page report; physics and scoring covered by 18 property-based tests'],
    tech: ['React', 'TypeScript', 'Vite', 'Leaflet', 'fast-check', 'Vitest'],
    github: 'https://github.com/KhushiLakhlani/HeatSink',
    demo: 'https://khushilakhlani.github.io/HeatSink/' },
  { title: 'PitWall AI', description: 'Ask questions in plain English about 25 seasons of F1 race data.',
    points: ['Full RAG pipeline using LangChain, ChromaDB, and Llama 3.3 70B (via Groq) over 10,289 embedded chunks from 10,500+ race results', 'Driver stats dashboard, head-to-head comparisons, and all-time leaderboard', 'FastAPI backend and React frontend for real-time answers'],
    tech: ['React', 'FastAPI', 'LangChain', 'ChromaDB', 'Llama 3.3 (Groq)', 'RAG'],
    github: 'https://github.com/KhushiLakhlani/pitwall-ai' },
]

export const howIWork = {
  heading: 'Data → user → decision',
  intro: 'I start with the data, find who has the problem, and get to a decision someone can act on.',
  pillars: [
    { title: 'Start with the user.', text: 'I find who has the problem and what they need to decide. At Linedata, I validated answers with domain experts and turned senior stakeholder feedback into ranked priorities.' },
    { title: 'Measure what matters.', text: 'I pick the metric that fits the decision, not the easiest one to report. For AuditLens, where fraud appears in 0.8% of filings, I judged models on PR-AUC and top-20 hit rate so rare cases weren’t hidden.' },
    { title: 'Go to the source.', text: 'I’m comfortable in SQL, Python, and BI. At EY, I built the pipelines and validation checks behind 44K+ records.' },
    { title: 'Test AI like a product.', text: 'I evaluate how AI behaves, not just what it outputs. At Linedata, I tested an AI portfolio assistant across 47+ real use cases. I’ve also built RAG, NLP, and ML tools of my own.' },
  ],
  tools: ['SQL', 'Python', 'Tableau', 'Power BI', 'Excel', 'Jira', 'Git', 'LangChain'],
}

export const certifications = [
  'Intel Cloud Computing — Fundamentals & Technical Professional',
  'Intel Solutions Pro — AI Fundamentals',
  'McKinsey Forward Program',
  'Graduate Leadership Institute — Northeastern University',
]

/** @type {Testimonial[]} */
// Quote text is copied exactly from LinkedIn: don't reword or "fix" spelling.
// A linkedin value containing "[ADD" is a placeholder: the name renders without a link.
// hidden: true keeps an entry here (to restore later) without showing it.
/** @type {Testimonial[]} */
const allTestimonials = [
  { name: 'Michael Beattie', title: 'Global Head of Product Strategy, Linedata', initials: 'MB',
    relationship: 'Managed Khushi directly',
    linkedin: '[ADD LinkedIn URL]',
    pullQuote: "I was impressed by her natural ability to communicate with everyone from product managers to senior leaders, and to push projects through to completion.",
    text: "Khushi is a driven and talented individual who made a real impact during her co-op on our Asset Management product team at Linedata. I was fortunate to manage her, and I was impressed by her natural ability to communicate with everyone from product managers to senior leaders, and to push projects through to completion. She helped test our new AI platform, took ownership of our weekly roadmap process, and presented her work to the whole company. She learns quickly and acts on feedback. Khushi would be an asset to any team, and I would recommend her without reservation." },
  { name: 'David Boot', title: 'Asset Management professional experienced in technology and AI', initials: 'DB',
    relationship: 'Worked with Khushi on the same team at Linedata',
    linkedin: '[ADD LinkedIn URL]',
    pullQuote: "She quickly mastered a complex technical landscape, independently validated our work, and translated findings into clear, actionable requirements that shaped the team's direction.",
    text: "I had the pleasure of working closely with Khushi throughout her co-op at Linedata, primarily on our AI platform initiatives. She quickly mastered a complex technical landscape, independently validated our work, and translated findings into clear, actionable requirements that shaped the team's direction. She also took full ownership of a key reporting process and ensured seamless continuity before her departure. Khushi brings a rare combination of analytical rigour, initiative and clear communication, and she works effectively with technical and business stakeholders alike. I recommend her highly to any team." },
  { name: 'Georgios Kardaras', title: 'EMEA Sales Director', company: 'Intel Corporation', initials: 'GK',
    text: 'Throughout the entire period of our collaboration, Khushi demonstrated great professionalism and commitment. She had been always keen to learn, connect to colleagues and familiarize herself with the nature of Intel business. The tasks assigned to Khushi spanned across different areas and she always delivered high quality results.',
    linkedin: 'https://linkedin.com/in/georgios-kardaras' },
  { name: 'Patricia Pozuelo', title: 'EMEA Partners Technical Sales Director', company: 'Intel Corporation', initials: 'PP',
    text: 'I would like to recognize her technical skills highlighting: Knowledge on Cloud Computing Architectures, Expertise in delivering Technical Presentations, Data analysis with strong expertise, Project Management, and Proficiency in programming. Her attitude is very open and adaptable, always willing to help and learn new things.',
    linkedin: 'https://linkedin.com/in/patricia-pozuelo' },
  { name: 'Karolina Olszewska', title: 'Consultant', company: 'Kearney | Imperial College London', initials: 'KO',
    text: 'Khushi and I have co-led organisation of Brunel University of London’s visit to Intel site. She is always on time, helpful and brings great ideas to the table. Khushi works great in teams and adapts quickly to new environments. If you happen to work with her, you can expect great quality of execution.',
    linkedin: 'https://linkedin.com/in/karolina-olszewska',
    hidden: true }, // removed to keep the section to 4; set to false to restore
]

export const testimonials = allTestimonials.filter((t) => !t.hidden)

export const contact = {
  blurb: 'Open to product roles and to conversations about turning data into better product decisions.',
  location: 'Based in Boston, MA. Open to relocation.',
  footerYear: 2026,
  builtWith: 'Built with Next.js & Tailwind CSS',
}

export const nav = [
  { name: 'Work', href: '/work' },
  { name: 'Projects', href: '/projects' },
  { name: 'About', href: '/about' },
  { name: 'Connect', href: links.linkedin, external: true, label: 'Connect on LinkedIn (opens in a new tab)' },
]

// ---- Homepage below the hero ----

// Homepage experience: one line per role (the summaries on /work), then links
// to the full list and to the projects.
export const homeExperience = {
  heading: 'Experience',
  roles: ['Linedata', EY, 'Intel Corporation'].map((company) => experience.find((j) => j.company === company)),
  links: [
    { label: 'All work experience', href: '/work' },
    { label: 'See my projects', href: '/projects' },
  ],
}

export const closing = {
  heading: 'Get in touch',
  links: [
    { label: 'LinkedIn', href: links.linkedin, external: true },
  ],
}

// ---- Inner pages (Step C) ----

// /projects: one list. Linedata is work experience, so it lives on /work.
// figure names the Hairline figure drawn beside each project (none: no figure).
const PROJECT_FIGURES = { AuditLens: 'sieve', ClauseIQ: 'drawer', HeatSink: 'terrain', 'PitWall AI': 'query' }

export const projectList = ['AuditLens', 'ClauseIQ', 'HeatSink', 'PitWall AI'].map((title) => {
  const p = projects.find((x) => x.title === title)
  return {
    title: p.title, description: p.description, points: p.points, tech: p.tech,
    figure: PROJECT_FIGURES[title],
    links: [
      ...(p.demo ? [{ label: 'Live demo', href: p.demo, external: true }] : []),
      { label: 'Code', href: p.github, external: true },
    ],
  }
})

// /about. Drafted only from facts elsewhere in this file; every gap in the story
// is an [ADD: ...] placeholder, which production builds leave out.
const job = (company) => experience.find((j) => j.company === company)

export const aboutPage = {
  title: about.heading,
  opening: [
    'I’m Khushi, currently pursuing my Master’s in Information Systems at Northeastern University in Boston. Most recently, I was a Product Analyst Co-op at Linedata, working with the Asset Management product team with a focus on its AI initiatives.',
    'As I start my career in product, I’m looking for roles in finance and technology where I can start with the data, get close to users, and turn what I find into clear decisions about what to build next.',
  ],
  // My roadmap: what's shipped, what's now, what's next. Shipped steps keep the
  // journey text written for each one.
  roadmap: [
    { label: 'Shipped', steps: [
      { name: 'Coventry University', role: 'BSc Computer Science', period: '2021–2024',
        paragraphs: [
        'I studied computer science and graduated with First Class Honours.',
        'Alongside my degree, I was Vice President of the Women in Engineering Society, connecting universities with industry to open up technology careers.',
        'I studied computer science because I liked using logic to build things people could actually use. Over time, I realized the part I enjoyed most wasn’t just building. It was figuring out what to build, and why.',
      ] },
      { name: 'Intel', role: 'EMEA sales analytics', period: '2022–2023',
        paragraphs: [
        'I analyzed partner engagement and customer data for the EMEA team, work that generated $3.2M in business value and surfaced $2M in new opportunities. I also trained 50+ colleagues to turn data into decisions.',
        'At Intel, I worked with go-to-market teams across EMEA, turning partner and sales data into decisions. That’s where I learned what I enjoy most: working across teams to solve a shared problem.',
      ] },
      { name: 'EY', role: 'Data Analyst', period: '2025',
        paragraphs: [
        'I built Python pipelines that saved 10+ hours of weekly manual analysis, reduced data quality issues by 35%, and made data processing 18% more efficient.',
        'To me, data and product go hand in hand. Data shows how a product is really used: what’s working, what isn’t, and whether it’s succeeding. Good product decisions, from setting success metrics to choosing what to build next, start there.',
      ] },
      { name: 'Linedata', role: 'Product Analyst', period: '2026',
        paragraphs: [job('Linedata').description[0], job('Linedata').description[2]] },
    ] },
    { label: 'Now', steps: [
      { name: 'Northeastern University', role: 'MS Information Systems', period: '2025–2027',
        paragraphs: ['Building AI and data products of my own, like a RAG assistant for Formula 1 data and fraud detection on SEC filings.'] },
    ] },
    { label: 'Next', next: true, steps: [
      { text: 'A full-time product role, helping a team discover what customers truly need and build the right product for them.' },
    ] },
  ],
  interests: {
    paragraphs: [
      'I’ve always wanted to know the why behind technology: not just how it works, but how it helps people make better decisions.',
      'The projects I build on my own are AI and data products: a RAG assistant for Formula 1 data, an explainable contract classifier, fraud detection on SEC filings, and a screening tool for ocean heat.',
      'I’m drawn to technology and finance, where products have to earn people’s trust. I want to be part of something meaningful, from discovering what customers truly need to building the right product for them. Lately, I’ve been learning how the best teams decide what’s worth building before they build it.',
    ],
    roles: about.roleTags,
  },
  testimonials, // Michael, David, Georgios, Patricia (Karolina hidden)
}

// Homepage About: the opening of /about plus two sentences from it, then a link.
export const aboutTeaser = {
  heading: 'About me',
  opening: aboutPage.opening,
  more: [
    'I’ve always enjoyed working where business problems meet technology.',
    'I’m drawn to technology and finance, where products have to earn people’s trust.',
  ],
  link: { label: 'More about me', href: '/about' },
}
