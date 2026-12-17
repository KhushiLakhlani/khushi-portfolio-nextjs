// All site copy lives here, so content edits never need component changes.
//
// Placeholders: any text containing "[ADD" is a draft. Drafts show locally and on
// Vercel preview deployments, but are filtered out of production builds (see
// `published` below), so placeholder text never reaches the live site.

/**
 * @typedef {{ label: string, href: string }} Link
 * @typedef {{ company: string, role: string, period: string, location: string,
 *   accent: string, summary?: string, highlights?: number[], readMore?: string,
 *   description: string[] }} Job
 * @typedef {{ role: string, org: string, period: string }} LeadershipRole
 * @typedef {{ title: string, description: string, accent: string, points: string[],
 *   tech: string[], github: string, demo?: string }} Project
 * @typedef {{ name: string, degree: string, period: string, location: string,
 *   gpa?: string, accent: string, logo: string, logoFallback: string }} School
 * @typedef {{ name: string, title: string, company?: string, relationship?: string,
 *   initials: string, pullQuote?: string, text: string, linkedin: string,
 *   hidden?: boolean }} Testimonial
 */

export const isProduction = process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'

/** True when a string still contains a placeholder. */
export const isDraft = (text) => typeof text === 'string' && text.includes('[ADD')

/** Drops draft strings in production; keeps everything elsewhere. */
export const published = (items) => (isProduction ? items.filter((t) => !isDraft(t)) : items)

// Linedata case study (/work/linedata). Flip to true once my manager approves
// content/linedata.md. While false, the page and its "Read more" link are left out
// of production builds but still appear on Vercel preview deployments, so the
// preview can be sent for approval. The homepage Experience entry shows either way.
export const LINEDATA_APPROVED = false
export const showLinedataCaseStudy = LINEDATA_APPROVED || !isProduction

export const EY = 'Ernst & Young – Parthenon'

export const links = {
  github: 'https://github.com/KhushiLakhlani',
  linkedin: 'https://linkedin.com/in/khushilakhlani',
  email: 'lakhlani.k@northeastern.edu',
  resume: '/resume.pdf',
  resumeFileName: 'Khushi_Lakhlani_Resume.pdf',
}

export const meta = {
  siteUrl: 'https://khushi-portfolio-nextjs.vercel.app',
  title: 'Khushi Lakhlani — Product',
  description: 'Product analyst. I use data to find the product problems worth solving. Open to APM, product analyst, technical PM, and product ops roles.',
}

export const hero = {
  headline: 'Hi, I’m Khushi.',
  subline: 'I use data to find the product problems worth solving.',
  primaryCta: { label: 'See my work', href: '#work' },
  secondaryCta: { label: 'Get in touch', href: `mailto:${links.email}` },
  now: ['Recently: AI evaluation at Linedata', 'Open to product roles'],
  avatar: { alt: 'Illustrated avatar of Khushi' }, // image and frames: src/content/avatarTurn.json
}

export const about = {
  heading: 'The why behind the work',
  // Paragraphs support **bold** (primary text) and __gradient__ emphasis.
  paragraphs: [
    'I’ve always been curious about the **why behind the technology** — not just how it works, but how it helps organizations make strategic decisions that drive real impact.',
    'At __Intel__, I supported the deployment of 1,200+ VDI cloud instances ($3.2M value) and led an automation initiative that generated **$2M in incremental impact** while reducing manual workload by 70% across 4 teams.',
    `At __${EY}__, I built Python pipelines that saved 10+ hours of weekly manual analysis, reduced data quality issues by 35%, and improved forecast accuracy by **28%**.`,
    'Beyond technical work, I served as Vice President of the Women in Engineering Society — building partnerships between academia and industry to make technology careers more accessible.',
  ],
  journey: [
    { flag: '🇬🇧', title: 'United Kingdom', detail: 'BSc Computer Science (First Class Honours) · Intel Corporation · VP, Women in Engineering Society' },
    { flag: '🇮🇳', title: 'India', detail: `Data Analyst Intern at ${EY} · 44K+ records · 28% forecast accuracy improvement` },
    { flag: '🇺🇸', title: 'United States', detail: 'MS Information Systems at Northeastern · Product Analyst Co-op at Linedata · Instructional Assistant' },
  ],
  closing: 'I’m looking for product roles where I can start with the data, get close to the user, and turn what I find into a clear decision about what to build next, in whatever industry the problem lives.',
  roleTags: ['Associate / APM', 'Product Analyst', 'Technical PM', 'Product Ops'],
}

/** @type {School[]} */
export const education = [
  { name: 'Northeastern University', degree: 'MS · Information Systems', period: 'Sep 2025 – December 2027', location: 'Boston, MA', gpa: '3.8', accent: '#ec4899', logo: '/neu-logo.png', logoFallback: 'NEU' },
  { name: 'Coventry University', degree: 'BSc · Computer Science (First Class Honours)', period: 'Jan 2021 – Jul 2024', location: 'Coventry, UK', accent: '#3b82f6', logo: '/coventry-logo.png', logoFallback: 'CU' },
]

/** @type {Job[]} */
export const experience = [
  { company: 'Linedata', role: 'Product Analyst Co-op', period: 'Sep 2026 — Dec 2026', location: 'Boston, MA', accent: '#10b981',
    summary: 'Evaluation, issue analysis and reporting for an AI portfolio assistant.',
    highlights: [0, 1, 2],
    readMore: showLinedataCaseStudy ? '/work/linedata' : undefined,
    description: [
      'Built the evaluation framework for an AI portfolio assistant, covering accuracy, grounding, hallucinations, entitlements, and write safety across 47+ real use cases, and cut retest time per build roughly in half.',
      'Traced 26 issues to recurring failure patterns such as invented capabilities and mixed-up versions, which drove a blocking knowledge-base fix and new high-priority engineering work.',
      'Built an evidence workbook linking tests, issues, and stakeholder feedback to the roadmap, which the team adopted as its working priority list.',
      'Turned a single-owner Python reporting pipeline into a team-run process: automated its AI steps, halved weekly refresh time, and trained teammates to run it.',
    ] },
  { company: 'Northeastern University', role: 'Instructional Assistant', period: 'Jan 2026 — March 2026', location: 'Boston, MA', accent: '#a855f7',
    summary: 'Supporting course instruction and student learning in Information Systems program',
    highlights: [1],
    description: ['Supporting course instruction and student learning in Information Systems program', '[ADD: one or two things you did or achieved as an Instructional Assistant]'] },
  { company: EY, role: 'Data Analyst Intern', period: 'Jan 2025 — Apr 2025', location: 'Mumbai, India', accent: '#ec4899',
    summary: 'Data analysis and forecasting on 44K+ manufacturing time-series records.',
    highlights: [0, 1, 3],
    description: [
      'Automated analysis of 44K+ manufacturing time-series records, saving the team 10+ hours of manual work every week',
      'Cut data quality issues by 35% with automated validation checks, so downstream analysis started from data the team could trust',
      'Rebuilt data processing as reusable Pandas/NumPy pipelines, improving process efficiency by 18%',
      'Improved forecast accuracy by 28% with statistical forecasting models, giving [ADD: who relied on these forecasts?] a more reliable basis for [ADD: which decision?]',
    ] },
  { company: 'Intel Corporation', role: 'Technical Sales Specialist Intern', period: 'Jul 2022 — Sep 2023', location: 'Swindon, UK', accent: '#3b82f6',
    summary: 'Technical sales for cloud desktop (VDI) deployments, and automation for UK regional teams.',
    highlights: [0, 1, 2],
    description: [
      'Supported the end-to-end sales cycle for a deployment of 1,200+ cloud desktop (VDI) instances, worth $3.2M in business value',
      'Led an automation initiative that generated $2M in incremental impact',
      'Rolled the automation program out to 4 UK regional teams, cutting their manual workload by 70%',
      'Turned Intel vPro technology into demos for partner sales teams, helping them [ADD: what did the demos help partners do?]',
      'Participated in Intel One Volunteering: raised funds for cancer awareness and led STEM sessions',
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
  { title: 'AuditLens', description: 'ML-powered fraud detection that flags accounting anomalies in SEC EDGAR filings for 500 S&P 500 companies, 2006–2026.', accent: '#a855f7',
    points: ['XGBoost + SMOTE model ranked every confirmed SEC enforcement case in its top 20 most suspicious filings (0.8% fraud rate)', '13 forensic features based on the Beneish M-Score, plus a PyTorch autoencoder and NLP analysis of 10-K filing text', 'Streamlit dashboard to explore fraud risk scores, history, and feature breakdowns per company'],
    tech: ['Python', 'XGBoost', 'Scikit-learn', 'PyTorch', 'NLP', 'Streamlit', 'SEC EDGAR'],
    github: 'https://github.com/KhushiLakhlani/AuditLens',
    demo: 'https://auditlens.streamlit.app' },
  { title: 'ClauseIQ', description: 'Legal contract NLP analytics platform — classify, explain, and cluster contract clauses using ML.', accent: '#10b981',
    points: ['TF-IDF + Logistic Regression pipeline achieving 90.5% accuracy and 0.86 macro F1 across 7 legal categories', 'LIME explainability layer surfacing word-level drivers behind each classification decision', 'KMeans/NMF topic clustering on the CUAD dataset (510 contracts, 13,823 clauses); deployed on Vercel + Render'],
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'scikit-learn', 'LIME', 'NLP'],
    github: 'https://github.com/KhushiLakhlani/ClauseIQ',
    demo: 'https://clause-iq-lemon.vercel.app' },
  { title: 'HeatSink', description: 'Hackathon product, co-created end to end with one teammate: a screening tool that shows where a seawater-cooled AI data center’s waste heat would do the least harm to the ocean.', accent: '#3b82f6',
    points: ['Identified the need: new Massachusetts guidance means towns must evaluate data center proposals, so we shaped the tool for planners, state reviewers, and fishers', 'Turns fishing-fleet temperature data and a screening plume model into a plain-English verdict: habitat newly pushed past lobster and winter flounder limits, and the largest plant size that stays low-impact', 'Compare up to 4 sites and export a one-page report; physics and scoring covered by 18 property-based tests'],
    tech: ['React', 'TypeScript', 'Vite', 'Leaflet', 'fast-check', 'Vitest'],
    github: 'https://github.com/KhushiLakhlani/HeatSink',
    demo: 'https://khushilakhlani.github.io/HeatSink/' },
  { title: 'PitWall AI', description: 'AI-powered F1 analytics platform with natural language querying across 25 seasons of race data.', accent: '#ec4899',
    points: ['Full RAG pipeline using LangChain, ChromaDB, and Llama 3.3 70B (via Groq) over 10,289 embedded chunks from 10,500+ race results', 'Driver stats dashboard, head-to-head comparisons, and all-time leaderboard', 'FastAPI backend with React frontend enabling real-time AI-driven insights'],
    tech: ['React', 'FastAPI', 'LangChain', 'ChromaDB', 'Llama 3.3 (Groq)', 'RAG'],
    github: 'https://github.com/KhushiLakhlani/pitwall-ai' },
  { title: 'Predictive Maintenance', description: 'Machine learning system for predicting aircraft engine failures using NASA C-MAPSS dataset.', accent: '#3b82f6',
    points: ['ML algorithms (Linear Regression, Random Forest, SVR) achieving 83.5% accuracy', 'Degradation pattern analysis across 21 sensor measurements from 100 engines', 'Demonstrated potential 27% reduction in unscheduled maintenance costs'],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning'],
    github: 'https://github.com/KhushiLakhlani/MachineLearning_PredictiveMaintenance' },
]

export const howIWork = {
  heading: 'Data → user → decision',
  intro: 'Every project starts the same way: find the data, understand who has the problem, and get to a decision someone can act on.',
  pillars: [
    { title: 'Discovery & user research', line: 'Start from who has the problem and what they need to decide.',
      evidence: [
        'HeatSink: identified that towns would need a fast, transparent way to screen data center proposals, and designed for planners, state reviewers, and fishers',
        '[ADD: an example of talking to users or stakeholders: interviews, feedback sessions, or usability tests]',
      ] },
    { title: 'Metrics & experimentation', line: 'Pick the metric that matches the decision, not the easiest one to report.',
      evidence: [
        'AuditLens: evaluated models on PR-AUC and top-20 hit rate for a dataset with a 0.8% fraud rate',
        '[ADD: an A/B test or experiment you designed or analyzed]',
      ] },
    { title: 'Data & technical depth', line: 'Comfortable going to the source myself: SQL, Python, and BI.',
      evidence: [
        `Built the Python pipelines and validation checks behind 44K+ records at ${EY}`,
        'Dashboards and analysis in Tableau, Power BI, and Excel',
      ] },
    { title: 'AI / LLM products', line: 'Hands-on with how AI products are built, evaluated, and explained.',
      evidence: [
        'Built a RAG assistant (PitWall AI), an explainable NLP classifier (ClauseIQ, with LIME), and an ML risk-ranking tool (AuditLens)',
      ] },
  ],
  tools: ['SQL', 'Python', 'Pandas', 'Tableau', 'Power BI', 'Excel', 'Jira', 'Git', 'scikit-learn', 'LangChain', 'React', 'FastAPI'],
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
  { name: 'Resume', href: links.resume, download: links.resumeFileName },
  { name: 'Get in touch', href: `mailto:${links.email}` },
]

// ---- Homepage below the hero ----

const project = (title) => projects.find((p) => p.title === title)

// Featured chapters. Problem / What I did / Result are built only from facts above
// (for Linedata, only the approved Experience bullets). illustration names the
// Hairline figure planned for the empty slot.
export const chapters = [
  { number: '01', name: 'Linedata', title: 'AI evaluation', illustration: 'loupe',
    rows: [
      { label: 'Problem', text: 'An AI portfolio assistant had to be accurate, grounded and permission-safe before clients used it.' },
      { label: 'What I did', text: 'Built the evaluation framework: accuracy, grounding, hallucinations, entitlements and write safety, across 47+ real use cases.' },
      { label: 'Result', text: 'Recurring failure patterns drove a blocking knowledge-base fix and new high-priority engineering work.' },
    ],
    stats: [
      { figure: '47+', label: 'use cases tested' },
      { figure: '26', label: 'issues traced to root cause' },
      { figure: '~50%', label: 'less retest time' },
    ],
    links: showLinedataCaseStudy ? [{ label: 'Read the case study', href: '/work/linedata' }] : [] },
  { number: '02', name: 'AuditLens', title: 'ML-powered fraud detection', illustration: 'sieve',
    rows: [
      { label: 'Problem', text: 'In 20 years of SEC filings from 500 S&P 500 companies, fraud is rare: 0.8% of filings.' },
      { label: 'What I did', text: '13 forensic features from the Beneish M-Score, an XGBoost + SMOTE model, and a dashboard ranking each company’s risk.' },
      { label: 'Result', text: 'Every confirmed SEC enforcement case landed in the model’s top 20 most suspicious filings.' },
    ],
    links: [
      { label: 'Try the live demo', href: project('AuditLens').demo, external: true },
      { label: 'Code', href: project('AuditLens').github, external: true },
    ] },
  { number: '03', name: 'ClauseIQ', title: 'Legal contract NLP analytics', illustration: 'drawer',
    rows: [
      { label: 'Problem', text: '13,823 clauses in 510 contracts need sorting into legal categories.' },
      { label: 'What I did', text: 'A classifier for 7 categories, with LIME showing the words behind each decision, plus topic clustering.' },
      { label: 'Result', text: '90.5% accuracy and 0.86 macro F1, with every prediction explained word by word.' },
    ],
    links: [
      { label: 'Try the live demo', href: project('ClauseIQ').demo, external: true },
      { label: 'Code', href: project('ClauseIQ').github, external: true },
    ] },
]

export const moreWork = { label: 'Explore all projects', href: '/projects' }

// Proof: Michael's recommendation on deep burgundy, then the companies line.
export const proof = {
  testimonial: allTestimonials.find((t) => t.name === 'Michael Beattie'),
  companies: 'Linedata, EY, Intel',
}

export const closing = {
  heading: 'Get in touch',
  links: [
    { label: 'Email', href: `mailto:${links.email}` },
    { label: 'LinkedIn', href: links.linkedin, external: true },
    { label: 'GitHub', href: links.github, external: true },
    { label: 'Resume', href: links.resume, download: links.resumeFileName },
  ],
}

// ---- Inner pages (Step C) ----

// /projects: one list, newest and most relevant first. Linedata has no public
// code or demo, so it links to the case study only while that page is shown.
export const projectList = [
  { title: 'Linedata', subtitle: 'AI evaluation',
    description: 'Built the evaluation framework for an AI portfolio assistant: accuracy, grounding, hallucinations, entitlements and write safety, across 47+ real use cases.',
    tech: ['AI evaluation', 'Failure-pattern analysis', 'Python'],
    links: showLinedataCaseStudy ? [{ label: 'Read the case study', href: '/work/linedata' }] : [] },
  ...['AuditLens', 'ClauseIQ', 'HeatSink', 'PitWall AI', 'Predictive Maintenance'].map((title) => {
    const p = projects.find((x) => x.title === title)
    return {
      title: p.title, description: p.description, points: p.points, tech: p.tech,
      links: [
        ...(p.demo ? [{ label: 'Live demo', href: p.demo, external: true }] : []),
        { label: 'Code', href: p.github, external: true },
      ],
    }
  }),
]

// /about. Drafted only from facts elsewhere in this file; every gap in the story
// is an [ADD: ...] placeholder, which production builds leave out.
const job = (company) => experience.find((j) => j.company === company)

export const aboutPage = {
  title: about.heading,
  opening: [
    'I’m Khushi, a product analyst. I use data to find the product problems worth solving.',
    'I’m studying for an MS in Information Systems at Northeastern University in Boston, and most recently worked on AI evaluation as a Product Analyst Co-op at Linedata.',
    about.closing,
  ],
  journey: [
    { place: 'Coventry University', detail: 'BSc Computer Science · Coventry, UK', period: 'Jan 2021 – Jul 2024',
      paragraphs: [
        'I studied computer science and graduated with First Class Honours.',
        'Alongside my degree I served as Vice President of the Women in Engineering Society, building partnerships between academia and industry to make technology careers more accessible.',
        '[ADD: what drew you to computer science?]',
      ] },
    { place: 'Intel, EMEA', detail: `${job('Intel Corporation').role} · ${job('Intel Corporation').location}`, period: job('Intel Corporation').period,
      paragraphs: [
        'I supported the deployment of 1,200+ VDI cloud instances ($3.2M value) and led an automation initiative that generated $2M in incremental impact while reducing manual workload by 70% across 4 teams.',
        '[ADD: what did Intel teach you that pointed you toward data and product?]',
      ] },
    { place: `${EY}, Mumbai`, detail: job(EY).role, period: job(EY).period,
      paragraphs: [
        'I built Python pipelines that saved 10+ hours of weekly manual analysis, reduced data quality issues by 35%, and improved forecast accuracy by 28%.',
        '[ADD: why did you move from data analysis toward product?]',
      ] },
    { place: 'Northeastern University', detail: 'MS Information Systems · Boston, MA', period: 'Sep 2025 – December 2027',
      paragraphs: [
        'I moved to Boston for an MS in Information Systems, where I hold a 3.8 GPA and have worked as an Instructional Assistant.',
        '[ADD: what drew you to product?]',
      ] },
    { place: 'Linedata', detail: `${job('Linedata').role} · ${job('Linedata').location}`, period: job('Linedata').period,
      paragraphs: [job('Linedata').description[0], job('Linedata').description[2]] },
  ],
  interests: {
    paragraphs: [
      'I’ve always been curious about the why behind the technology: not just how it works, but how it helps organizations make strategic decisions that drive real impact.',
      'The projects I build on my own are AI and data products: a RAG assistant for Formula 1 data, an explainable contract classifier, fraud detection on SEC filings, and a screening tool for ocean heat.',
      '[ADD: which product areas interest you most, and why?]',
    ],
    roles: about.roleTags,
    outside: [
      'At Intel I took part in Intel One Volunteering, raising funds for cancer awareness and leading STEM sessions.',
      '[ADD: a little about your life outside work]',
    ],
  },
  testimonials: testimonials.filter((t) => t.name !== 'Michael Beattie'),
}
