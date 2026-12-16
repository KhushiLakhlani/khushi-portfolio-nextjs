'use client'

import ScrollReveal from './ScrollReveal'
import GlassCard from './GlassCard'
import { tagPink, tagPurple, tagBlue, btnOutline } from './styles'

const tc = [tagPink, tagPurple, tagBlue]

export default function Projects() {
  const projects = [
    { title: "AuditLens", description: "ML-powered fraud detection that flags accounting anomalies in SEC EDGAR filings for 500 S&P 500 companies, 2006–2026.", accent: '#a855f7',
      points: ["XGBoost + SMOTE model ranked every confirmed SEC enforcement case in its top 20 most suspicious filings (0.8% fraud rate)", "13 forensic features based on the Beneish M-Score, plus a PyTorch autoencoder and NLP analysis of 10-K filing text", "Streamlit dashboard to explore fraud risk scores, history, and feature breakdowns per company"],
      tech: ["Python", "XGBoost", "Scikit-learn", "PyTorch", "NLP", "Streamlit", "SEC EDGAR"],
      github: "https://github.com/KhushiLakhlani/AuditLens",
      demo: "https://auditlens.streamlit.app" },
    { title: "PitWall AI", description: "AI-powered F1 analytics platform with natural language querying across 25 seasons of race data.", accent: '#ec4899',
      points: ["Full RAG pipeline using LangChain, ChromaDB, and Llama 3.3 70B (via Groq) over 10,289 embedded chunks from 10,500+ race results", "Driver stats dashboard, head-to-head comparisons, and all-time leaderboard", "FastAPI backend with React frontend enabling real-time AI-driven insights"],
      tech: ["React", "FastAPI", "LangChain", "ChromaDB", "Llama 3.3 (Groq)", "RAG"],
      github: "https://github.com/KhushiLakhlani/pitwall-ai" },
    { title: "HeatSink", description: "Team hackathon project: siting tool for seawater-cooled AI data centers that shows where their waste heat does the least harm to the ocean.", accent: '#3b82f6',
      points: ["Maps Massachusetts coastal bottom temperatures from fishing-fleet data (FIShBOT, eMOLT) and models a screening plume for any site", "Flags habitat newly pushed past thermal limits for lobster and winter flounder, and finds the largest plant size that stays low-impact", "Physics and scoring covered by 18 property-based tests (155 tests total); compare sites and export a plain-English report"],
      tech: ["React", "TypeScript", "Vite", "Leaflet", "fast-check", "Vitest", "Climate Tech"],
      github: "https://github.com/KhushiLakhlani/HeatSink",
      demo: "https://khushilakhlani.github.io/HeatSink/" },
    { title: "ClauseIQ", description: "Legal contract NLP analytics platform — classify, explain, and cluster contract clauses using ML.", accent: '#10b981',
      points: ["TF-IDF + Logistic Regression pipeline achieving 90.5% accuracy and 0.86 macro F1 across 7 legal categories", "LIME explainability layer surfacing word-level drivers behind each classification decision", "KMeans/NMF topic clustering on the CUAD dataset (510 contracts, 13,823 clauses); deployed on Vercel + Render"],
      tech: ["Python", "FastAPI", "React", "TypeScript", "scikit-learn", "LIME", "NLP"],
      github: "https://github.com/KhushiLakhlani/ClauseIQ",
      demo: "https://clause-iq-lemon.vercel.app" },
    { title: "Predictive Maintenance", description: "Machine learning system for predicting aircraft engine failures using NASA C-MAPSS dataset.", accent: '#3b82f6',
      points: ["ML algorithms (Linear Regression, Random Forest, SVR) achieving 83.5% accuracy", "Degradation pattern analysis across 21 sensor measurements from 100 engines", "Demonstrated potential 27% reduction in unscheduled maintenance costs"],
      tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Machine Learning"],
      github: "https://github.com/KhushiLakhlani/MachineLearning_PredictiveMaintenance" },
    { title: "Flight Booking System", description: "Full-stack web application for flight reservations with role-based access control.", accent: '#a855f7',
      points: ["Complete booking workflow with seat selection, authentication, and management", "RESTful APIs using Spring Boot with JWT authentication", "React frontend with MySQL database for users, flights, and bookings"],
      tech: ["React", "Spring Boot", "MySQL", "REST API", "JWT", "Java"],
      github: "https://github.com/KhushiLakhlani/flight-booking-system" },
  ]

  return (
    <section id="projects" style={{ padding: '112px 24px' }}>
      <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
        <ScrollReveal>
          <p style={{ color: '#a855f7', fontSize: 13, fontWeight: 500, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 }}>Projects</p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: 64, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>Featured work</h2>
        </ScrollReveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {projects.map((p, i) => (
            <ScrollReveal key={i} delay={(i % 2) + 1}>
              <GlassCard as="a" href={p.demo || p.github} target="_blank" rel="noopener noreferrer"
                style={{ padding: 28, display: 'block', textDecoration: 'none', position: 'relative', overflow: 'hidden', height: '100%' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${p.accent}, transparent)` }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>{p.title}</h3>
                  <svg width="18" height="18" fill="none" stroke="var(--text-tertiary)" viewBox="0 0 24 24" style={{ flexShrink: 0, marginTop: 4 }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10"/>
                  </svg>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 20, color: 'var(--text-secondary)' }}>{p.description}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {p.points.map((pt, j) => (
                    <li key={j} style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--text-tertiary)', display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <span style={{ marginTop: 6, width: 4, height: 4, borderRadius: '50%', flexShrink: 0, background: p.accent }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {p.tech.map((t, j) => (
                    <span key={j} style={tc[j % 3]}>{t}</span>
                  ))}
                </div>
                {p.demo && (
                  <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '3px 10px', borderRadius: 20, border: '1px solid rgba(16,185,129,0.3)' }}>
                      ● Live Demo
                    </span>
                    <span role="link" tabIndex={0}
                      onClick={e => { e.preventDefault(); e.stopPropagation(); window.open(p.github, '_blank', 'noopener,noreferrer') }}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); window.open(p.github, '_blank', 'noopener,noreferrer') } }}
                      style={{ fontSize: 12, color: 'var(--text-tertiary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
                      <svg width="13" height="13" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                      GitHub
                    </span>
                  </div>
                )}
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <a href="https://github.com/KhushiLakhlani" target="_blank" rel="noopener noreferrer"
              style={{ ...btnOutline, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              View All on GitHub
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}