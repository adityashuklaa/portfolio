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
    'Electronics & Telecommunication undergraduate (Class of 2027) targeting Data Analyst roles. Hands-on experience turning messy, real-world data into structured, decision-ready insight — from multilingual news scraping and OCR pipelines to SEO traffic analytics. Comfortable across the full data workflow: collection, cleaning, automation, and reporting.',
}

export const skills = [
  { group: 'Data & Analytics', items: ['Python', 'Pandas', 'NumPy', 'SQL', 'Excel / Sheets', 'Data Cleaning', 'Data Viz', 'JSON / CSV'] },
  { group: 'Automation & AI', items: ['n8n', 'Web Scraping', 'API Integration', 'LLM Orchestration', 'Prompt Engineering', 'OCR Pipelines'] },
  { group: 'Tools', items: ['Git / GitHub', 'Firebase', 'REST APIs'] },
]

export const experience = [
  {
    role: 'Software Intern — Data Analytics',
    company: 'Crown IT Solutions (DialPhone)',
    period: 'Apr 2026 – Present',
    points: [
      'Collect, clean, and analyze large volumes of website traffic and keyword data to surface trends, patterns, and growth opportunities.',
      'Build automated data pipelines and reports (Python + LLM tooling) that turn raw web analytics into clear, decision-ready insights — cutting manual analysis time.',
      'Track performance metrics over time and translate findings into recommendations that measurably improved site performance.',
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
    title: 'AI-Driven News Processing Engine',
    stack: ['n8n', 'OCR', 'LLM'],
    desc: 'Automated pipeline that converts newspaper images into search-ready, machine-readable datasets using OCR, then categorizes and summarizes multilingual content automatically.',
    repo: '', // e.g. 'https://github.com/adityashuklaa/news-engine'
    live: '',
  },
  {
    title: 'Automated Data Analytics Utility',
    stack: ['Python', 'Pandas', 'NumPy'],
    desc: 'A Python tool that cleans messy academic datasets and generates automated summary insights with minimal manual work.',
    repo: '',
    live: '',
  },
  {
    title: 'SEO Traffic Analysis',
    stack: ['Python', 'Analytics', 'Data Viz'],
    desc: 'Analysis of real web traffic and keyword data to understand what drives growth — turning raw analytics into visual, decision-ready reporting.',
    repo: '',
    live: '',
  },
]

export const education = {
  degree: 'B.E., Electronics & Telecommunication',
  school: 'University of Mumbai (TCET)',
  period: '2023 – 2027',
  detail: 'CGPA: 7.08 / 10 (6 semesters)',
}
