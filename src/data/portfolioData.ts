export interface ProjectItem {
  id: 'finova' | 'finsight' | 'paywave';
  name: string;
  tagline: string;
  category: string;
  description: string;
  repoName: string;
  githubUrl: string;
  liveDemoUrl: string | null; // Add verified live URLs only after successful deployment
  thumbnail: string;
  palette: { primary: string; secondary: string; label: string };
  technologies: string[];
  highlights: string[];
  problem: string;
  approach: string;
  outcome: string;
}

export const PROFILE = {
  name: 'Surendra Reddy',
  initials: 'SR',
  headline: 'Designing thoughtful digital products where UI/UX, graphic craft & AI meet.',
  subheadline:
    'B.Tech CSE (AI & ML) student at REVA University, Bengaluru graduating in 2027 (CGPA 8.1/10). Building independent concept products across fintech UI/UX, data visualization, and brand identity.',
  degree: 'B.Tech CSE (AI & ML)',
  educationFull: 'B.Tech in Computer Science and Engineering (AI & ML)',
  university: 'REVA University',
  location: 'Bengaluru, India',
  graduation: '2027',
  cgpa: '8.1/10',
  email: 'surendrat969@gmail.com',
  phone: '9390500413',
  phoneHref: 'tel:+919390500413',
  linkedin: 'https://linkedin.com/in/surendra-reddy-a6baa23b5',
  github: 'https://github.com/surendrat969-cloud',
  interests: [
    'UI/UX Design',
    'Product Design',
    'Graphic Design',
    'Artificial Intelligence',
    'Generative AI',
    'Frontend Development',
    'Data Visualization',
  ],
};

// Strictly ONLY these three independent projects are showcased.
export const PROJECTS: ProjectItem[] = [
  {
    id: 'finova',
    name: 'FINOVA',
    tagline: 'Banking App UI/UX',
    category: 'UI/UX & FinTech App',
    description:
      'A calm, mobile-first digital banking prototype with 13 interactive screens—including demo onboarding, balance privacy, per-card freeze controls, daily transfer limit enforcement, searchable history, receipt exports, and a validated 3-step transfer simulation.',
    repoName: 'Finova-Banking-App',
    githubUrl: 'https://github.com/surendrat969-cloud/Finova-Banking-App',
    liveDemoUrl: null,
    thumbnail: './images/finova-thumb.png',
    palette: { primary: '#0B1F3A', secondary: '#10B981', label: 'Navy + Emerald' },
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'Framer Motion', 'Lucide'],
    highlights: [
      '13 mobile views with smooth bottom navigation & quick jumper',
      'Live simulated transfers updating balances, charts & ledger',
      'Per-card freeze state & enforced daily transfer limit slider',
      'Separate UX Case Study & Documentation view',
    ],
    problem:
      'Many banking apps overwhelm everyday users with cluttered menus and high-anxiety transfer screens.',
    approach:
      'Paired high-trust navy surfaces with calm white cards and emerald accents, using tabular numerals and a clear Entry → Review → Success flow.',
    outcome:
      'Completed, E2E-tested independent student concept prototype pushed to GitHub (no real banking services).',
  },
  {
    id: 'finsight',
    name: 'FINSIGHT',
    tagline: 'Financial Analytics Dashboard',
    category: 'UI/UX & Data Visualization',
    description:
      'A navy-and-white SaaS analytics suite with 8 modular views covering executive KPIs, revenue channels, expense budgets, P&L income statements, searchable ledgers, performance scorecards, and client-side CSV report exports.',
    repoName: 'FinSight-Financial-Dashboard',
    githubUrl: 'https://github.com/surendrat969-cloud/FinSight-Financial-Dashboard',
    liveDemoUrl: null,
    thumbnail: './images/finsight-thumb.png',
    palette: { primary: '#0F172A', secondary: '#2563EB', label: 'Slate Navy + Blue' },
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'Framer Motion', 'Lucide'],
    highlights: [
      'Global 3M / 6M / 12M date filters dynamically recalculating every KPI & chart',
      '6 Recharts visualization types (Area, Bar, Donut, Line, Composed, Horizontal)',
      'Working client-side CSV exports for monthly reports, ledger & P&L',
      'Separate Project Documentation module inside the dashboard',
    ],
    problem:
      'Scattered spreadsheets slow down executive reviews of monthly margins, operating costs, and budget variance.',
    approach:
      'Designed a persistent dark-navy navigation rail paired with crisp white cards, monospace tabular numbers, and progressive drill-down tables.',
    outcome:
      'Independent student concept dashboard powered by realistic simulated FY26 demo data.',
  },
  {
    id: 'paywave',
    name: 'PAYWAVE',
    tagline: 'FinTech Branding',
    category: 'Brand Identity & Graphic Design',
    description:
      'A complete visual identity for a fictional modern payment brand—featuring 5 custom SVG logo marks, usage guidelines (clearspace & do/don’t rules), color tokens, typography scale, social posters, Instagram promos, contactless ads, and launch banners.',
    repoName: 'PayWave-Fintech-Branding',
    githubUrl: 'https://github.com/surendrat969-cloud/PayWave-Fintech-Branding',
    liveDemoUrl: null,
    thumbnail: './images/paywave-thumb.png',
    palette: { primary: '#2B59FF', secondary: '#00D4FF', label: 'Electric Cobalt + Cyan' },
    technologies: ['SVG', 'HTML5', 'CSS3', 'JavaScript', '3D Visual Art Direction'],
    highlights: [
      '5 downloadable vector logo variations (Primary, Dark, Stacked, Icon, Mono)',
      'Brand guidelines with clearspace, Do/Don’t rules & copy-HEX palette',
      'Bespoke 3D studio artwork composited into posters & launch banners',
      'Filterable Marketing Showcase page with responsive mobile nav & lightbox',
    ],
    problem:
      'Generic fintech visuals blur together; a modern payment brand needs an unmistakable symbol and adaptable creative system.',
    approach:
      'Built a dynamic dual-wave pulse emblem anchored by Electric Cobalt, Cyan Pulse, Obsidian Ink, and a Coral Spark confirmation dot.',
    outcome:
      'Independent student branding showcase demonstrating cohesive art direction across web, social, and card touchpoints.',
  },
];

export const EDUCATION_COURSES = [
  'Artificial Intelligence & Machine Learning',
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Web Technologies & Frontend Engineering',
  'Human-Computer Interaction Basics',
  'Probability & Statistics',
];

export const SKILL_GROUPS = [
  {
    title: 'UI/UX & Product Design',
    skills: ['User Flows', 'Wireframing', 'Design Systems', 'Prototyping', 'Information Architecture', 'Responsive UI', 'Accessibility Basics'],
  },
  {
    title: 'Graphic & Brand Design',
    skills: ['Logo Systems', 'SVG Illustration', 'Typography Pairing', 'Color Systems', 'Social Media Posters', 'Marketing Creatives', 'Campaign Direction'],
  },
  {
    title: 'AI & Generative AI',
    skills: ['AI & ML Fundamentals', 'Generative AI Workflows', 'Prompt Engineering', 'AI-Assisted Visual Ideation', 'Human-Centered AI UI'],
  },
  {
    title: 'Frontend Development',
    skills: ['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion', 'Vite'],
  },
  {
    title: 'Programming',
    skills: ['Python', 'JavaScript', 'TypeScript', 'SQL Basics', 'Data Structures (Foundations)'],
  },
  {
    title: 'Data Visualization',
    skills: ['Recharts', 'KPI Hierarchy', 'Dashboard UX', 'Financial Charts', 'CSV Reporting'],
  },
  {
    title: 'Development Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'npm', 'Vercel / Netlify Config', 'Chrome DevTools'],
  },
];
