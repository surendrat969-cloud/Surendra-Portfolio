import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import {
  EDUCATION_COURSES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
} from './data/portfolioData';
import { ProjectModal } from './components/ProjectModal';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function App() {
  const [dark, setDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('sr-theme');
    return saved === 'dark';
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'ready'>('idle');
  const [formMsg, setFormMsg] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('sr-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('sr-theme', 'light');
    }
  }, [dark]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText(PROFILE.phone).catch(() => {});
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 1800);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (senderName.trim().length < 2) {
      setFormStatus('error');
      setFormMsg('Please enter your name.');
      return;
    }
    if (!senderEmail.includes('@')) {
      setFormStatus('error');
      setFormMsg('Please provide a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setFormStatus('error');
      setFormMsg('Please write a brief message (at least 10 characters).');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Hi Surendra,\n\n${message.trim()}\n\nBest,\n${senderName.trim()}\n(${senderEmail.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormStatus('ready');
    setFormMsg('Opening your default email client with the draft pre-filled.');
  };

  return (
    <div className="min-h-screen bg-paper text-slate-900 dark:bg-obsidian dark:text-slate-100 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-paper/85 dark:bg-obsidian/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#home" className="inline-flex items-center gap-2.5 font-bold tracking-tight">
            <span className="w-8 h-8 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center text-xs font-mono font-bold">
              {PROFILE.initials}
            </span>
            <span className="text-sm sm:text-base">{PROFILE.name}</span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/80 transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((d) => !d)}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-accent-500 transition"
            >
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle mobile menu"
              className="md:hidden w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden px-5 pb-4 pt-2 border-t border-slate-200 dark:border-slate-800 bg-paper dark:bg-obsidian space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="relative overflow-hidden bg-grid-light border-b border-slate-200/70 dark:border-slate-800/70">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-8 space-y-6"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-accent-50 dark:bg-accent-600/15 text-accent-700 dark:text-accent-400 border border-accent-100 dark:border-accent-500/30">
                <Sparkles className="w-3.5 h-3.5" />
                UI/UX • Graphic Design • AI & ML Student Portfolio
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] text-slate-900 dark:text-white">
                {PROFILE.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                {PROFILE.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="px-6 py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold inline-flex items-center gap-2 hover:opacity-90 transition shadow-sm"
                >
                  View My Work <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="px-6 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm font-bold hover:border-accent-500 transition"
                >
                  Contact Me
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-accent-500" />
                  {PROFILE.university} • Class of {PROFILE.graduation} • CGPA {PROFILE.cgpa}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-accent-500" />
                  {PROFILE.location}
                </span>
              </div>
            </motion.div>

            {/* Editorial Profile Image Placeholder */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:col-span-4 flex justify-center lg:justify-end"
            >
              <div className="w-full max-w-[300px] aspect-[4/5] rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-accent-700 p-[1px] shadow-xl">
                <div className="w-full h-full rounded-[calc(2rem-1px)] bg-white dark:bg-slate-900 flex flex-col items-center justify-between p-6 text-center relative overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-accent-500/15 blur-2xl" />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                    Profile Photo Placeholder
                  </span>
                  <div className="flex flex-col items-center gap-3 my-auto">
                    <div className="w-24 h-24 rounded-3xl bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center">
                      <User className="w-10 h-10 text-slate-400" />
                    </div>
                    <div>
                      <p className="font-bold text-lg text-slate-900 dark:text-white">{PROFILE.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">CSE (AI & ML) • 2027</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Replace with headshot in <code className="font-mono text-accent-600 dark:text-accent-400">public/images/</code>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Featured Project Strip */}
          <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-12">
            <div className="grid md:grid-cols-3 gap-4">
              {PROJECTS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveProject(p)}
                    className="text-left p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 hover:border-accent-500 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 flex items-center justify-between gap-3 group shadow-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: p.palette.secondary }} />
                        <span className="text-xs font-mono font-bold text-slate-900 dark:text-white">{p.name}</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                          Live
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{p.tagline}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-accent-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition" />
                  </button>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-2">
              <span className="text-xs font-mono uppercase tracking-widest text-accent-600 dark:text-accent-400">
                01 / About Me
              </span>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Bridging code, clarity, and visual storytelling.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                I am {PROFILE.name}, an undergraduate student pursuing {PROFILE.educationFull} at {PROFILE.university}, Bengaluru (graduating in {PROFILE.graduation}, CGPA {PROFILE.cgpa}). I enjoy sitting at the intersection of product design and frontend engineering—turning complex workflows into clean, accessible interfaces and cohesive visual identities.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Focus Areas</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    FinTech UI/UX, SaaS data visualization, vector brand identity systems, and responsive React + TypeScript engineering.
                  </p>
                </div>

                <div className="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm">
                  <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Career Goals</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Seeking UI/UX, Product Design, or Frontend internships where I can solve real user problems, strengthen my design-engineering craft, and explore practical Generative AI interfaces.
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Areas of Interest
                </p>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="border-y border-slate-200/70 dark:border-slate-800/70 bg-white/60 dark:bg-slate-900/30">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
            <div className="mb-10 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-accent-600 dark:text-accent-400">
                02 / Education
              </span>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                Academic Background
              </h2>
            </div>

            <div className="rounded-[2rem] p-7 sm:p-9 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-50 dark:bg-accent-600/15 text-accent-700 dark:text-accent-400 text-xs font-mono font-semibold">
                  <GraduationCap className="w-4 h-4" /> Undergraduate • Class of {PROFILE.graduation}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {PROFILE.degree}
                </h3>
                <p className="text-base text-slate-600 dark:text-slate-300">
                  {PROFILE.university}, Bengaluru
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 pt-3">
                  Relevant Focus & Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {EDUCATION_COURSES.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl p-5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">CGPA</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                    {PROFILE.cgpa}
                  </p>
                </div>
                <div className="rounded-2xl p-5 bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">Graduation</p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                    {PROFILE.graduation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
            <div className="mb-10 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-accent-600 dark:text-accent-400">
                03 / Capabilities
              </span>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                Skills & Toolkit
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                Practical tools and disciplines I use across design case studies, branding exercises, AI explorations, and frontend prototypes.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SKILL_GROUPS.map((group, idx) => (
                <div
                  key={group.title}
                  className={`rounded-3xl p-5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm ${
                    idx === SKILL_GROUPS.length - 1 ? 'sm:col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-4' : ''
                  }`}
                >
                  <h3 className={`text-sm font-bold text-slate-900 dark:text-white ${idx === SKILL_GROUPS.length - 1 ? '' : 'mb-3'}`}>
                    {group.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INTERNSHIP EXPERIENCE */}
        <section id="experience" className="border-y border-slate-200/70 dark:border-slate-800/70 bg-white/60 dark:bg-slate-900/30">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
            <div className="mb-10 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-accent-600 dark:text-accent-400">
                04 / Internship Experience
              </span>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                Experience & Readiness
              </h2>
            </div>

            <div className="rounded-[2rem] p-7 sm:p-9 bg-white dark:bg-slate-900 border border-dashed border-accent-400/60 dark:border-accent-500/40 shadow-sm grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-semibold">
                  <Briefcase className="w-3.5 h-3.5" /> Open to First Internship • 2026–2027
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Actively seeking UI/UX, Product Design, or Frontend internships.
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  I have not yet held a formal corporate internship. To build hands-on experience in design thinking, component architecture, data visualization, and brand systems, I independently designed, built, tested, and documented the three concept projects below — Finova, FinSight, and PayWave.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <a
                  href="#contact"
                  className="w-full py-3 px-5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white text-sm font-bold text-center transition"
                >
                  Discuss an Internship
                </a>
                <a
                  href="#projects"
                  className="w-full py-3 px-5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-bold text-center hover:border-accent-500 transition"
                >
                  Explore Concept Work
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="max-w-6xl mx-auto px-5 sm:px-8 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-accent-600 dark:text-accent-400">
                05 / My Projects
              </span>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                Three Independent Concept Projects
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                Finova, FinSight, and PayWave — each hosted in its own standalone repository with distinct visual identities, source code, documentation, and screenshots.
              </p>
            </div>
            <span className="text-[11px] font-mono px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30">
              Student / concept projects only
            </span>
          </div>

          <div className="space-y-8">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className="group rounded-[2rem] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-accent-400/70 dark:hover:border-accent-500/50 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 grid lg:grid-cols-12"
              >
                {/* Thumbnail */}
                <button
                  onClick={() => setActiveProject(project)}
                  aria-label={`Inspect ${project.name} details`}
                  className={`lg:col-span-6 relative bg-slate-900 min-h-[260px] lg:min-h-[360px] overflow-hidden text-left ${
                    idx === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={project.thumbnail}
                    alt={`${project.name} — ${project.tagline}`}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-sm text-white text-[11px] font-mono">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: project.palette.secondary }} />
                    {project.palette.label}
                  </div>
                  <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/90 backdrop-blur-sm text-white text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    Live
                  </div>
                </button>

                {/* Info */}
                <div
                  className={`lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between gap-6 ${
                    idx === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-accent-600 dark:text-accent-400">
                        0{idx + 1} • {project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {project.name} — {project.tagline}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm hover:shadow-md transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90 transition"
                    >
                      <Github className="w-3.5 h-3.5" /> GitHub
                    </a>
                    <button
                      onClick={() => setActiveProject(project)}
                      className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 hover:border-accent-500 hover:text-accent-600 dark:hover:text-accent-400 transition"
                    >
                      Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-slate-200/70 dark:border-slate-800/70 bg-white/70 dark:bg-slate-900/40">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-accent-600 dark:text-accent-400">
                  06 / Contact
                </span>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">
                  Let&apos;s connect for design & frontend opportunities.
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                  Open to UI/UX, Product Design, Graphic Design, and Frontend Development internships or collaborative student projects.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 min-w-0">
                    <Mail className="w-5 h-5 text-accent-500 shrink-0" />
                    <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {PROFILE.email}
                    </span>
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <a href={PROFILE.phoneHref} className="flex items-center gap-3 min-w-0">
                    <Phone className="w-5 h-5 text-accent-500 shrink-0" />
                    <span className="text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
                      +91 {PROFILE.phone}
                    </span>
                  </a>
                  <button
                    onClick={handleCopyPhone}
                    aria-label="Copy phone number"
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-accent-500 transition"
                  >
                  <span className="flex items-center gap-3 text-sm font-semibold text-slate-900 dark:text-white">
                    <Linkedin className="w-5 h-5 text-accent-500" /> LinkedIn Profile
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-accent-500 transition"
                  >
                  <span className="flex items-center gap-3 text-sm font-semibold text-slate-900 dark:text-white">
                    <Github className="w-5 h-5 text-accent-500" /> GitHub (surendrat969-cloud)
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400" />
                </a>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="lg:col-span-7 rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Draft an Email</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                No backend form server is attached—submitting validates your note and opens your email app pre-filled.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Name</label>
                  <input
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full mt-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-accent-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Your Email</label>
                  <input
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full mt-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-accent-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Surendra, I came across your Finova and FinSight case studies..."
                  className="w-full mt-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-accent-500 resize-none"
                />
              </div>

              {formStatus !== 'idle' && (
                <div
                  className={`rounded-xl px-3.5 py-2.5 text-xs font-medium border ${
                    formStatus === 'error'
                      ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30'
                      : 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30'
                  }`}
                >
                  {formMsg}
                </div>
              )}

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-accent-600 hover:bg-accent-700 text-white text-sm font-bold inline-flex items-center gap-2 transition"
              >
                <Send className="w-4 h-4" /> Open Email Draft
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 dark:border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © 2026 {PROFILE.name} • Independent Student Portfolio (REVA University, Bengaluru)
          </p>
          <p>All featured work represents self-initiated concept projects with sample data.</p>
        </div>
      </footer>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </div>
  );
}
