import { Suspense, useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Scene from './components/Scene.jsx'
import Loader from './components/Loader.jsx'
import Cursor from './components/Cursor.jsx'
import Aurora from './components/Aurora.jsx'
import FloatingOrbs from './components/FloatingOrbs.jsx'
import { Magnetic, TiltCard, RevealWords } from './components/motion.jsx'
import { profile, skills, experience, projects, education } from './data.js'

const SECTIONS = [
  { id: 'hero', label: 'Intro', accent: '#34e3ff', accent2: '#ff5ca8', hue: 0 },
  { id: 'about', label: 'About', accent: '#7b5cff', accent2: '#34e3ff', hue: 45 },
  { id: 'skills', label: 'Skills', accent: '#34e3ff', accent2: '#9d7bff', hue: 130 },
  { id: 'work', label: 'Work', accent: '#ff5ca8', accent2: '#7b5cff', hue: 220 },
  { id: 'projects', label: 'Projects', accent: '#ffd166', accent2: '#ff5ca8', hue: 300 },
  { id: 'contact', label: 'Contact', accent: '#34e3ff', accent2: '#ff5ca8', hue: 350 },
]

const reveal = {
  hidden: { opacity: 0, y: 44 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

function Section({ id, children, align = 'left' }) {
  return (
    <motion.section
      id={id}
      data-align={align}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.section>
  )
}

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
      { threshold: 0.4 }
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

  // shift the global accent colors + aurora hue as the active section changes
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

      {/* side dot navigation */}
      <nav className="dotnav">
        {SECTIONS.map((s, i) => (
          <Magnetic key={s.id} strength={0.6}>
            <a href={`#${s.id}`} className={`dot ${active === i ? 'on' : ''}`}>
              <span className="dot-label">{s.label}</span>
            </a>
          </Magnetic>
        ))}
      </nav>

      {/* live section counter */}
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
        {/* HERO */}
        <header className="hero" id="hero">
          <motion.div variants={reveal} initial="hidden" animate="show" custom={0} className="hi">
            {profile.location} — Available for Data Analyst roles
          </motion.div>
          <motion.h1 variants={reveal} initial="hidden" animate="show" custom={1}>
            Aditya <span className="grad">Shukla</span>
          </motion.h1>
          <motion.div variants={reveal} initial="hidden" animate="show" custom={2} className="role">
            {profile.title}
          </motion.div>
          <motion.p variants={reveal} initial="hidden" animate="show" custom={3} className="tagline">
            {profile.tagline}
          </motion.p>
          <motion.div variants={reveal} initial="hidden" animate="show" custom={4} className="cta">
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
                PYTHON ✦ SQL ✦ PANDAS ✦ AUTOMATION ✦ n8n ✦ DATA VIZ ✦ LLM TOOLING ✦ OCR ✦ WEB SCRAPING ✦&nbsp;
              </span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <Section id="about">
          <motion.span variants={reveal} className="eyebrow">01 — About</motion.span>
          <h2 className="section-title"><RevealWords text="Data, made decision-ready." /></h2>
          <motion.p variants={reveal} className="lead">{profile.summary}</motion.p>
          <motion.div variants={reveal} style={{ marginTop: 28 }} className="card">
            <strong>{education.degree}</strong>
            <div className="muted" style={{ marginTop: 6 }}>
              {education.school} · {education.period} · {education.detail}
            </div>
          </motion.div>
        </Section>

        {/* SKILLS */}
        <Section id="skills">
          <motion.span variants={reveal} className="eyebrow">02 — Toolkit</motion.span>
          <h2 className="section-title"><RevealWords text="What I build with" /></h2>
          <div className="skill-grid">
            {skills.map((s, i) => (
              <motion.div key={s.group} variants={reveal} custom={i} className="card">
                <h3>{s.group}</h3>
                <div className="chips">
                  {s.items.map((it) => <span key={it} className="chip">{it}</span>)}
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* EXPERIENCE */}
        <Section id="work">
          <motion.span variants={reveal} className="eyebrow">03 — Experience</motion.span>
          <h2 className="section-title"><RevealWords text="Where I've worked" /></h2>
          <div className="timeline">
            {experience.map((e, i) => (
              <motion.div key={e.role} variants={reveal} custom={i} className="tl-item">
                <div className="tl-period">{e.period}</div>
                <div className="card">
                  <h3>{e.role}</h3>
                  <div className="company">{e.company}</div>
                  <ul>{e.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects">
          <motion.span variants={reveal} className="eyebrow">04 — Selected work</motion.span>
          <h2 className="section-title"><RevealWords text="Projects" /></h2>
          <div className="proj-grid">
            {projects.map((p, i) => (
              <motion.div key={p.title} variants={reveal} custom={i}>
                <TiltCard className="card spotlight">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="proj-stack">
                    {p.stack.map((t) => <span key={t}>{t}</span>)}
                  </div>
                  {(p.repo || p.live) && (
                    <div className="proj-links">
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noreferrer" className="proj-link">
                          Code →
                        </a>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" className="proj-link live">
                          Live →
                        </a>
                      )}
                    </div>
                  )}
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact">
          <div className="contact">
            <motion.span variants={reveal} className="eyebrow">05 — Contact</motion.span>
            <h2 className="section-title"><RevealWords text="Let's build something with data." /></h2>
            <motion.a variants={reveal} className="big-mail" href={`mailto:${profile.email}`}>
              {profile.email}
            </motion.a>
            <motion.div variants={reveal} className="socials">
              <Magnetic><a className="btn" href={profile.github} target="_blank" rel="noreferrer">GitHub</a></Magnetic>
              <Magnetic><a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></Magnetic>
              <Magnetic><a className="btn" href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></Magnetic>
            </motion.div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        © {profile.name} — 16,000 particles, reshaped by your scroll.
      </footer>
    </>
  )
}
