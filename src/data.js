export const profile = {
  name: 'Aditya Shukla',
  title: 'Data Analyst',
  tagline: 'I turn messy, real-world data into decision-ready insight.',
  location: 'Mumbai, India',
  email: 'adirshukla@gmail.com',
  phone: '+91 91670 46712',
  github: 'https://github.com/adityashuklaa',
  linkedin: 'https://linkedin.com/in/adityashukla18012005',
  summary:
    'Data Analyst specializing in SQL, Python, Power BI, Machine Learning and Business Intelligence. I turn messy, real-world data into clean visual stories and decision-ready insight — across the full workflow: collection, cleaning, modeling, automation, and reporting.',
}

// Headline impact numbers (animated counters in the hero/about).
export const stats = [
  { value: 60, suffix: 'K+', label: 'Records processed & cleaned' },
  { value: 40, suffix: '%', label: 'Manual analysis time cut' },
  { value: 8, suffix: '+', label: 'End-to-end data projects' },
  { value: 5, suffix: '', label: 'Languages scraped & parsed' },
]

export const skills = [
  { group: 'Analytics & BI', items: ['SQL', 'Power BI', 'Excel / Sheets', 'Data Visualization', 'Business Intelligence', 'KPI Reporting'] },
  { group: 'Data & ML', items: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Machine Learning', 'Data Cleaning'] },
  { group: 'Automation & AI', items: ['n8n', 'Web Scraping', 'API Integration', 'LLM Orchestration', 'Prompt Engineering', 'OCR Pipelines'] },
  { group: 'Tools', items: ['Git / GitHub', 'FastAPI', 'Firebase', 'REST APIs', 'Streamlit', 'Docker'] },
]

export const experience = [
  {
    role: 'Software Intern — Data Analytics',
    company: 'Crown IT Solutions (DialPhone)',
    period: 'Apr 2026 – Present',
    points: [
      'Collect, clean, and analyze large volumes of website traffic and keyword data to surface trends, patterns, and growth opportunities.',
      'Build automated data pipelines and BI reports (Python + LLM tooling) that turn raw web analytics into clear, decision-ready insights — cutting manual analysis time by ~40%.',
      'Track KPIs over time and translate findings into recommendations that measurably improved site performance.',
    ],
  },
  {
    role: 'Software Intern — Data & Automation',
    company: 'Vidyarthi Mitra',
    period: 'Jan 2026 – Apr 2026',
    points: [
      'Built n8n automation pipelines to scrape and process news data from multiple newspapers across several languages, delivering clean, structured datasets.',
      'Engineered API integrations and JSON pipelines to automate cross-platform data sync.',
      'Wrote Python scripts for data cleaning and processing of large, unstructured source data.',
    ],
  },
]

// For each project, fill `repo` with the GitHub repo URL and `live` with the
// deployed demo URL. Leave a field as '' (empty) to hide that button.
export const projects = [
  {
    title: 'TelecomIQ — AI Telecom Analytics',
    stack: ['Python', 'XGBoost', 'FastAPI', 'Streamlit'],
    desc: 'End-to-end analytics platform: churn prediction (XGBoost), real-time fraud detection, network anomaly detection, and a Claude-powered executive briefing. Full ML pipeline with a live dashboard.',
    repo: 'https://github.com/adityashuklaa/telecomiq',
    live: '',
  },
  {
    title: 'World Cup 2026 Bracket Predictor',
    stack: ['React', 'Express', 'PostgreSQL'],
    desc: 'Full-stack prediction game for the 2026 knockout rounds. Relational schema (teams ↔ fixtures ↔ predictions) with round-weighted leaderboard scoring computed on read in a single SQL query — no stored scores, so standings never go stale.',
    repo: 'https://github.com/adityashuklaa/worldcup-2026-bracket-predictor',
    live: '',
  },
  {
    title: 'AI-Driven News Processing Engine',
    stack: ['n8n', 'OCR', 'LLM'],
    desc: 'Automated pipeline that converts newspaper images into search-ready, machine-readable datasets using OCR, then categorizes and summarizes multilingual content automatically.',
    repo: '',
    live: '',
  },
  {
    title: 'SEO Traffic Analysis',
    stack: ['Python', 'Power BI', 'Data Viz'],
    desc: 'Analysis of real web traffic and keyword data to understand what drives growth — turning raw analytics into visual, decision-ready BI reporting.',
    repo: '',
    live: '',
  },
]

// Interactive analytics dashboard section — small demo chart data.
export const dashboard = {
  kpis: [
    { label: 'Monthly Active', value: 128400, prefix: '', suffix: '', delta: '+12.4%' },
    { label: 'Conversion', value: 4.8, suffix: '%', decimals: 1, delta: '+0.6pp' },
    { label: 'Avg. Session', value: 3.2, suffix: 'm', decimals: 1, delta: '+8%' },
    { label: 'Bounce Rate', value: 38, suffix: '%', delta: '-5%' },
  ],
  // normalized bar heights (0..1) for a mini traffic chart
  traffic: [0.35, 0.42, 0.5, 0.46, 0.62, 0.7, 0.65, 0.78, 0.83, 0.9, 0.86, 0.98],
  months: ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'],
}

// Machine-learning pipeline section — the stages of a real project flow.
export const pipeline = [
  { step: '01', title: 'Ingest', desc: 'Collect raw data from APIs, scrapers & files.', icon: '🗂️' },
  { step: '02', title: 'Clean', desc: 'Handle nulls, types, outliers — make it tidy.', icon: '🧹' },
  { step: '03', title: 'Engineer', desc: 'Build features that carry real signal.', icon: '⚙️' },
  { step: '04', title: 'Model', desc: 'Train & tune (XGBoost, scikit-learn).', icon: '🤖' },
  { step: '05', title: 'Evaluate', desc: 'Validate with ROC-AUC, recall, precision.', icon: '📏' },
  { step: '06', title: 'Ship', desc: 'Serve via API + BI dashboard for decisions.', icon: '🚀' },
]

export const certifications = [
  { name: 'Python Programming', issuer: 'Certification', year: '2025' },
  { name: 'Data Analytics Foundations', issuer: 'Self-paced', year: '2025' },
  { name: 'Power BI — Data Visualization', issuer: 'In progress', year: '2026' },
  { name: 'Technical Seminar Lead', issuer: 'Signal Processing · 50+ students', year: '2025' },
  { name: 'IEEE Member', issuer: 'Engineering & AI workshops', year: '2024' },
]

export const education = {
  degree: 'B.E., Electronics & Telecommunication',
  school: 'University of Mumbai (TCET)',
  period: '2023 – 2027',
  detail: 'CGPA: 7.08 / 10 (6 semesters)',
}
