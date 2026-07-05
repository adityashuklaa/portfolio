import { Suspense, useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Scene from './components/Scene.jsx'
import Loader from './components/Loader.jsx'
import Cursor from './components/Cursor.jsx'
import Aurora from './components/Aurora.jsx'
import FloatingOrbs from './components/FloatingOrbs.jsx'
import Counter from './components/Counter.jsx'
import { Magnetic, TiltCard, RevealWords } from './components/motion.jsx'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import { useGsapReveals } from './hooks/useGsapReveals.js'
import {
  profile, stats, skills, experience, projects,
  dashboard, pipeline, certifications, education,
} from './data.js'

const SECTIONS = [
  { id: 'hero', label: 'Intro', accent: '#34e3ff', accent2: '#ff5ca8', hue: 0 },
  { id: 'about', label: 'About', accent: '#7b5cff', accent2: '#34e3ff', hue: 40 },
  { id: 'skills', label: 'Skills', accent: '#34e3ff', accent2: '#9d7bff', hue: 90 },
  { id: 'work', label: 'Work', accent: '#ff5ca8', accent2: '#7b5cff', hue: 140 },
  { id: 'projects', label: 'Projects', accent: '#ffd166', accent2: '#ff5ca8', hue: 200 },
  { id: 'dashboard', label: 'Dashboard', accent: '#34e3ff', accent2: '#7b5cff', hue: 250 },
  { id: 'pipeline', label: 'ML', accent: '#9d7bff', accent2: '#34e3ff', hue: 290 },
  { id: 'certs', label: 'Certs', accent: '#ffd166', accent2: '#34e3ff', hue: 330 },
  { id: 'contact', label: 'Contact', accent: '#34e3ff', accent2: '#ff5ca8', hue: 350 },
]

function useActiveSection() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = SECTIONS.findIndex((s) => s.id === e.target.id)
            if (i !== -1) setActive(i)
          }
        })
      },
      { threshold: 0.35 }
    )
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])
  return active
}

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  const active = useActiveSection()

  useSmoothScroll()
  useGsapReveals()

  useEffect(() => {
    const s = SECTIONS[active]
    const root = document.documentElement.style
    root.setProperty('--accent', s.accent)
    root.setProperty('--accent2', s.accent2)
    root.setProperty('--hue', `${s.hue}deg`)
  }, [active])

  return (
    <>
      <Loader />
      <Cursor />

      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <Aurora />
      <FloatingOrbs />
      <div className="vignette" />

      <motion.div className="progress" style={{ scaleX }} />

      <nav className="dotnav">
        {SECTIONS.map((s, i) => (
          <Magnetic key={s.id} strength={0.6}>
            <a href={`#${s.id}`} className={`dot ${active === i ? 'on' : ''}`}>
              <span className="dot-label">{s.label}</span>
            </a>
          </Magnetic>
        ))}
      </nav>

      <div className="counter">
        <span className="cur">{String(active + 1).padStart(2, '0')}</span>
        <span className="sep">/</span>
        <span className="tot">{String(SECTIONS.length).padStart(2, '0')}</span>
        <span className="now">{SECTIONS[active].label}</span>
      </div>

      <nav className="nav">
        <div className="logo">AS<span style={{ color: 'var(--accent2)' }}>.</span></div>
        <div className="links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main className="content">
        {/* ── HERO ── */}
        <header className="hero" id="hero">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="hi">
            {profile.location} — Available for Data Analyst roles
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1 }}>
            Aditya <span className="grad">Shukla</span>
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="role">
            {profile.title}
          </motion.div>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }} className="tagline">
            {profile.tagline}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45 }} className="cta">
            <Magnetic><a className="btn primary" href="#projects">View my work →</a></Magnetic>
            <Magnetic><a className="btn" href={`mailto:${profile.email}`}>Get in touch</a></Magnetic>
          </motion.div>
          <div className="scroll-hint">scroll — the universe reshapes ↓</div>
        </header>

        {/* marquee */}
        <div className="marquee">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k}>
                SQL ✦ PYTHON ✦ POWER BI ✦ MACHINE LEARNING ✦ PANDAS ✦ DATA VIZ ✦ BUSINESS INTELLIGENCE ✦ n8n ✦ LLM ✦&nbsp;
              </span>
            ))}
          </div>
        </div>

        {/* ── ABOUT + STATS ── */}
        <section id="about">
          <span className="eyebrow" data-reveal>01 — About</span>
          <h2 className="section-title"><RevealWords text="Data, made decision-ready." /></h2>
          <p className="lead" data-reveal>{profile.summary}</p>
          <div className="stat-grid" data-reveal-stagger>
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <div className="stat-num">
                  <Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
                </div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
          <div className="card" data-reveal style={{ marginTop: 28 }}>
            <strong>{education.degree}</strong>
            <div className="muted" style={{ marginTop: 6 }}>
              {education.school} · {education.period} · {education.detail}
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills">
          <span className="eyebrow" data-reveal>02 — Toolkit</span>
          <h2 className="section-title"><RevealWords text="What I build with" /></h2>
          <div className="skill-grid" data-reveal-stagger>
            {skills.map((s) => (
              <div key={s.group} className="card">
                <h3>{s.group}</h3>
                <div className="chips">
                  {s.items.map((it) => <span key={it} className="chip">{it}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="work">
          <span className="eyebrow" data-reveal>03 — Experience</span>
          <h2 className="section-title"><RevealWords text="Where I've worked" /></h2>
          <div className="timeline" data-reveal-stagger>
            {experience.map((e) => (
              <div key={e.role} className="tl-item">
                <div className="tl-period">{e.period}</div>
                <div className="card">
                  <h3>{e.role}</h3>
                  <div className="company">{e.company}</div>
                  <ul>{e.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects">
          <span className="eyebrow" data-reveal>04 — Selected work</span>
          <h2 className="section-title"><RevealWords text="Projects" /></h2>
          <div className="proj-grid" data-reveal-stagger>
            {projects.map((p) => (
              <TiltCard key={p.title} className="card spotlight">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="proj-stack">
                  {p.stack.map((t) => <span key={t}>{t}</span>)}
                </div>
                {(p.repo || p.live) && (
                  <div className="proj-links">
                    {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="proj-link">Code →</a>}
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="proj-link live">Live →</a>}
                  </div>
                )}
              </TiltCard>
            ))}
          </div>
        </section>

        {/* ── INTERACTIVE ANALYTICS DASHBOARD ── */}
        <section id="dashboard">
          <span className="eyebrow" data-reveal>05 — Business Intelligence</span>
          <h2 className="section-title"><RevealWords text="Analytics dashboard" /></h2>
          <p className="lead" data-reveal>A glimpse of the kind of BI reporting I build — live KPIs and trend visuals.</p>
          <div className="kpi-grid" data-reveal-stagger>
            {dashboard.kpis.map((k) => (
              <div key={k.label} className="kpi">
                <div className="kpi-label">{k.label}</div>
                <div className="kpi-val">
                  <Counter value={k.value} prefix={k.prefix || ''} suffix={k.suffix || ''} decimals={k.decimals || 0} />
                </div>
                <div className={`kpi-delta ${k.delta.startsWith('-') ? 'down' : 'up'}`}>{k.delta}</div>
              </div>
            ))}
          </div>
          <div className="chart card" data-reveal>
            <div className="chart-head">Traffic — trailing 12 months</div>
            <div className="bars">
              {dashboard.traffic.map((h, i) => (
                <div key={i} className="bar-wrap">
                  <div className="bar" style={{ height: `${h * 100}%` }} />
                  <span className="bar-x">{dashboard.months[i]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MACHINE LEARNING PIPELINE ── */}
        <section id="pipeline">
          <span className="eyebrow" data-reveal>06 — How I work</span>
          <h2 className="section-title"><RevealWords text="Machine learning pipeline" /></h2>
          <p className="lead" data-reveal>Every project follows a disciplined, reproducible flow — from raw data to shipped decision.</p>
          <div className="pipe" data-reveal-stagger>
            {pipeline.map((p) => (
              <div key={p.step} className="pipe-step">
                <div className="pipe-icon">{p.icon}</div>
                <div className="pipe-num">{p.step}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── CERTIFICATIONS ── */}
        <section id="certs">
          <span className="eyebrow" data-reveal>07 — Credentials</span>
          <h2 className="section-title"><RevealWords text="Certifications & activities" /></h2>
          <div className="cert-grid" data-reveal-stagger>
            {certifications.map((c) => (
              <div key={c.name} className="cert card">
                <div className="cert-year">{c.year}</div>
                <h3>{c.name}</h3>
                <div className="muted">{c.issuer}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact">
          <div className="contact">
            <span className="eyebrow" data-reveal>08 — Contact</span>
            <h2 className="section-title"><RevealWords text="Let's build something with data." /></h2>
            <a className="big-mail" href={`mailto:${profile.email}`} data-reveal>{profile.email}</a>
            <div className="socials" data-reveal>
              <Magnetic><a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></Magnetic>
              <Magnetic><a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></Magnetic>
              <Magnetic><a className="btn" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></Magnetic>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        © {profile.name} — designed & built with React, R3F, GSAP & Lenis.
      </footer>
    </>
  )
}
