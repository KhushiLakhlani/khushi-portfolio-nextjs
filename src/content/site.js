// All site copy lives here, so content edits never need component changes.
//
// Placeholders: any text containing "[ADD" is a draft. Drafts show locally and on
// Vercel preview deployments, but are filtered out of production builds (see
// `published` below), so placeholder text never reaches the live site.

/**
 * @typedef {{ label: string, href: string }} Link
 * @typedef {{ company: string, role: string, period: string, location: string,
 *   accent: string, summary?: string, description: string[] }} Job
 * @typedef {{ role: string, org: string, period: string }} LeadershipRole
 * @typedef {{ title: string, description: string, accent: string, points: string[],
 *   tech: string[], github: string, demo?: string }} Project
 * @typedef {{ name: string, degree: string, period: string, location: string,
 *   gpa?: string, accent: string, logo: string, logoFallback: string }} School
 * @typedef {{ name: string, title: string, company: string, initials: string,
 *   text: string, linkedin: string }} Testimonial
 */

export const isProduction = process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'

/** True when a string still contains a placeholder. */
export const isDraft = (text) => typeof text === 'string' && text.includes('[ADD')

/** Drops draft strings in production; keeps everything elsewhere. */
export const published = (items) => (isProduction ? items.filter((t) => !isDraft(t)) : items)

export const links = {
  github: 'https://github.com/KhushiLakhlani',
  linkedin: 'https://linkedin.com/in/khushilakhlani',
  email: 'lakhlani.k@northeastern.edu',
  resume: '/resume.pdf',
  resumeFileName: 'Khushi_Lakhlani_Resume.pdf',
}

export const meta = {
  siteUrl: 'https://khushi-portfolio-nextjs.vercel.app',
  title: 'Khushi Lakhlani — Data & Analytics',
  description: 'Data analyst and engineer specializing in Python, SQL, and ML.',
}

export const hero = {
  eyebrow: 'MS Information Systems · Northeastern University',
  name: 'Khushi',
  typedPrefix: 'I build',
  typedWords: ['data pipelines', 'machine learning models', 'analytics platforms', 'automation systems', 'interactive dashboards', 'predictive analytics strategies'],
  subline: 'Passionate about turning data into impact. I design intelligent solutions that simplify complexity — from predictive models to interactive dashboards — powered by analytics, machine learning, and a love for clean data',
  primaryCta: { label: 'View My Work', href: '#projects' },
  secondaryCta: { label: 'Get In Touch', href: '#contact' },
}

export const about = {
  heading: 'The why behind the work',
  // Paragraphs support **bold** (primary text) and __gradient__ emphasis.
  paragraphs: [
    'I’ve always been curious about the **why behind the technology** — not just how it works, but how it helps organizations make strategic decisions that drive real impact.',
    'At __Intel__, I supported the deployment of 1,200+ VDI cloud instances ($3.2M value) and led automation initiatives that generated **$6.8M in additional value** while reducing manual workload by 70%.',
    'At __EY-Parthenon__, I built Python pipelines that eliminated 10 hours of weekly manual analysis, reduced data errors by 35%, and improved forecast accuracy by **28%**.',
    'Beyond technical work, I served as Vice President of the Women in Engineering Society — building partnerships between academia and industry to make technology careers more accessible.',
  ],
  journey: [
    { flag: '🇬🇧', title: 'United Kingdom', detail: 'BSc Computer Science (First Class Honours) · Intel Corporation · VP, Women in Engineering Society' },
    { flag: '🇮🇳', title: 'India', detail: 'Data Analyst at EY-Parthenon · 44K+ rows processed · 28% forecast accuracy improvement' },
    { flag: '🇺🇸', title: 'United States', detail: 'MS Information Systems at Northeastern · Instructional Assistant' },
  ],
  closing: 'I’m seeking opportunities to tackle complex data challenges — engineering scalable pipelines, building analytics platforms, or turning raw data into strategic insights.',
  roleTags: ['Data Engineering', 'Software Engineering', 'Machine Learning'],
}

/** @type {School[]} */
export const education = [
  { name: 'Northeastern University', degree: 'MS · Information Systems', period: 'Sep 2025 – December 2027', location: 'Boston, MA', gpa: '3.8', accent: '#ec4899', logo: '/neu-logo.png', logoFallback: 'NEU' },
  { name: 'Coventry University', degree: 'BSc · Computer Science (First Class Honours)', period: 'Jan 2021 – Jul 2024', location: 'Coventry, UK', accent: '#3b82f6', logo: '/coventry-logo.png', logoFallback: 'CU' },
]

/** @type {Job[]} */
export const experience = [
  { company: 'Northeastern University', role: 'Instructional Assistant', period: 'Jan 2026 — March 2026', location: 'Boston, MA', accent: '#a855f7',
    description: ['Supporting course instruction and student learning in Information Systems program'] },
  { company: 'Ernst & Young (EY-Parthenon)', role: 'Data Analyst Intern', period: 'Jan 2025 — Apr 2025', location: 'Mumbai, India', accent: '#ec4899',
    description: [
      'Developed Python automation scripts to process 44,000+ rows of time-series manufacturing data, eliminating 10 hours weekly of manual analysis',
      'Engineered data validation and quality checks in Python, reducing data errors by 35%',
      'Designed scalable data processing pipelines using Pandas and NumPy, improving process efficiency by 18%',
      'Generated statistical forecasting models improving forecast accuracy by 28%',
    ] },
  { company: 'Intel Corporation', role: 'Technical Sales Specialist Intern', period: 'Jul 2022 — Sep 2023', location: 'Swindon, UK', accent: '#3b82f6',
    description: [
      'Supported end-to-end sales cycle deploying 1,200+ VDI cloud instances ($3.2M value)',
      'Led automation initiative generating $2M in incremental impact and $6.8M in additional value',
      'Launched automation program across 4 UK regional teams, reducing manual workload by 70%',
      'Delivered technical demos of Intel vPro Technology to partner sales teams',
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
  { title: 'PitWall AI', description: 'AI-powered F1 analytics platform with natural language querying across 25 seasons of race data.', accent: '#ec4899',
    points: ['Full RAG pipeline using LangChain, ChromaDB, and Llama 3.3 70B (via Groq) over 10,289 embedded chunks from 10,500+ race results', 'Driver stats dashboard, head-to-head comparisons, and all-time leaderboard', 'FastAPI backend with React frontend enabling real-time AI-driven insights'],
    tech: ['React', 'FastAPI', 'LangChain', 'ChromaDB', 'Llama 3.3 (Groq)', 'RAG'],
    github: 'https://github.com/KhushiLakhlani/pitwall-ai' },
  { title: 'HeatSink', description: 'Team hackathon project: siting tool for seawater-cooled AI data centers that shows where their waste heat does the least harm to the ocean.', accent: '#3b82f6',
    points: ['Maps Massachusetts coastal bottom temperatures from fishing-fleet data (FIShBOT, eMOLT) and models a screening plume for any site', 'Flags habitat newly pushed past thermal limits for lobster and winter flounder, and finds the largest plant size that stays low-impact', 'Physics and scoring covered by 18 property-based tests (155 tests total); compare sites and export a plain-English report'],
    tech: ['React', 'TypeScript', 'Vite', 'Leaflet', 'fast-check', 'Vitest', 'Climate Tech'],
    github: 'https://github.com/KhushiLakhlani/HeatSink',
    demo: 'https://khushilakhlani.github.io/HeatSink/' },
  { title: 'ClauseIQ', description: 'Legal contract NLP analytics platform — classify, explain, and cluster contract clauses using ML.', accent: '#10b981',
    points: ['TF-IDF + Logistic Regression pipeline achieving 90.5% accuracy and 0.86 macro F1 across 7 legal categories', 'LIME explainability layer surfacing word-level drivers behind each classification decision', 'KMeans/NMF topic clustering on the CUAD dataset (510 contracts, 13,823 clauses); deployed on Vercel + Render'],
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'scikit-learn', 'LIME', 'NLP'],
    github: 'https://github.com/KhushiLakhlani/ClauseIQ',
    demo: 'https://clause-iq-lemon.vercel.app' },
  { title: 'Predictive Maintenance', description: 'Machine learning system for predicting aircraft engine failures using NASA C-MAPSS dataset.', accent: '#3b82f6',
    points: ['ML algorithms (Linear Regression, Random Forest, SVR) achieving 83.5% accuracy', 'Degradation pattern analysis across 21 sensor measurements from 100 engines', 'Demonstrated potential 27% reduction in unscheduled maintenance costs'],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning'],
    github: 'https://github.com/KhushiLakhlani/MachineLearning_PredictiveMaintenance' },
  { title: 'Flight Booking System', description: 'Full-stack web application for flight reservations with role-based access control.', accent: '#a855f7',
    points: ['Complete booking workflow with seat selection, authentication, and management', 'RESTful APIs using Spring Boot with JWT authentication', 'React frontend with MySQL database for users, flights, and bookings'],
    tech: ['React', 'Spring Boot', 'MySQL', 'REST API', 'JWT', 'Java'],
    github: 'https://github.com/KhushiLakhlani/flight-booking-system' },
]

export const skills = {
  categories: [
    { title: 'Programming Languages', skills: ['Python', 'Java', 'JavaScript', 'C++', 'SQL', 'R', 'HTML/CSS'] },
    { title: 'AI / ML & Data Science', skills: ['PyTorch', 'TensorFlow', 'Keras', 'Scikit-learn', 'NumPy', 'Pandas', 'LangChain', 'Deep Learning', 'NLP', 'Computer Vision'] },
    { title: 'Web Development', skills: ['React', 'FastAPI', 'Spring Boot', 'Node.js', 'REST API', 'Express.js'] },
    { title: 'Data & Visualization', skills: ['Tableau', 'Power BI', 'Matplotlib', 'Seaborn', 'Excel', 'Power Query', 'Statistical Analysis'] },
    { title: 'Databases', skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'ChromaDB'] },
    { title: 'Tools & Frameworks', skills: ['Git/GitHub', 'VS Code', 'Jupyter', 'Postman', 'Jira', 'MS Office Suite'] },
  ],
}

export const certifications = [
  'Intel Cloud Computing — Fundamentals & Technical Professional',
  'Intel Solutions Pro — AI Fundamentals',
  'McKinsey Forward Program',
  'Graduate Leadership Institute — Northeastern University',
]

/** @type {Testimonial[]} */
export const testimonials = [
  { name: 'Georgios Kardaras', title: 'EMEA Sales Director', company: 'Intel Corporation', initials: 'GK',
    text: 'Throughout the entire period of our collaboration, Khushi demonstrated great professionalism and commitment. She had been always keen to learn, connect to colleagues and familiarize herself with the nature of Intel business. The tasks assigned to Khushi spanned across different areas and she always delivered high quality results.',
    linkedin: 'https://linkedin.com/in/georgios-kardaras' },
  { name: 'Patricia Pozuelo', title: 'EMEA Partners Technical Sales Director', company: 'Intel Corporation', initials: 'PP',
    text: 'I would like to recognize her technical skills highlighting: Knowledge on Cloud Computing Architectures, Expertise in delivering Technical Presentations, Data analysis with strong expertise, Project Management, and Proficiency in programming. Her attitude is very open and adaptable, always willing to help and learn new things.',
    linkedin: 'https://linkedin.com/in/patricia-pozuelo' },
  { name: 'Karolina Olszewska', title: 'Consultant', company: 'Kearney | Imperial College London', initials: 'KO',
    text: 'Khushi and I have co-led organisation of Brunel University of London’s visit to Intel site. She is always on time, helpful and brings great ideas to the table. Khushi works great in teams and adapts quickly to new environments. If you happen to work with her, you can expect great quality of execution.',
    linkedin: 'https://linkedin.com/in/karolina-olszewska' },
]

export const contact = {
  blurb: 'Open to new opportunities, collaborations, and conversations about data, engineering, and building things that matter.',
  location: 'Based in Boston, MA · Open to relocation',
  footerYear: 2025,
  builtWith: 'Built with Next.js & Tailwind CSS',
}

export const nav = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]
