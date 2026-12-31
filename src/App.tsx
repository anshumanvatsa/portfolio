import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Send, CheckCircle, Download, Github, Linkedin, Award, ArrowUpRight,
  Zap, Cpu, Layers, Mail, MapPin, BookOpen, ChevronRight, ChevronDown, Lock,
  GraduationCap, Rocket, Users, Brain, Globe, Cloud, Database, Code2, ShieldCheck,
} from 'lucide-react';
import { PROJECTS, FEATURED_IDS, TIMELINE, SKILL_CATEGORIES, CERTIFICATIONS, ACHIEVEMENTS, Project } from './data';
import ProjectCard, { StatusBadge } from './components/ProjectCard';
import CaseStudyModal from './components/CaseStudyModal';
import ResumeViewer from './components/ResumeViewer';

const STATS = [
  { label: 'AI Products Built', value: '20+', icon: Zap, color: '#fbbf24' },
  { label: 'Posts Behind PreViral', value: '183K', icon: Cpu, color: '#f59e0b' },
  { label: 'CGPA', value: '8.83', icon: Award, color: '#d97706' },
  { label: 'Live Deployments', value: '15+', icon: Layers, color: '#fcd34d' },
];

const NAV_LINKS = [{ label: 'Work', id: 'work' }, { label: 'About', id: 'about' }, { label: 'Contact', id: 'contact' }];
const ACHIEVEMENT_ICONS = { a1: Award, a2: GraduationCap, a3: Rocket, a4: Users };
const SKILL_ICONS = { ml: Brain, fullstack: Globe, devops: Cloud, databases: Database, languages: Code2, other: ShieldCheck };

// Stagger container variants
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 280, damping: 24 } },
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeSection, setActiveSection] = useState('');
  const [navScrolled, setNavScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll spy
  useEffect(() => {
    const onScroll = () => {
      setNavScrolled(window.scrollY > 40);
      let current = '';
      NAV_LINKS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) {
          const { top, bottom } = el.getBoundingClientRect();
          if (top <= 100 && bottom >= 100) current = id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Intersection reveal
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleSend = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    const subject = `Portfolio inquiry from ${name}${company ? ` (${company})` : ''}`;
    const body = `${message}\n\n— ${name}\n${email}${company ? `\n${company}` : ''}`;
    window.location.href = `mailto:anshumanvatsamishra@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setName(''); setEmail(''); setCompany(''); setMessage('');
    setIsSubmitSuccess(true);
    setTimeout(() => setIsSubmitSuccess(false), 4500);
  };

  // Featured projects are large cards; the rest are compact rows, shown on request or when a filter is on.
  const inCategory = PROJECTS.filter(p => selectedCategory === 'all' || p.category === selectedCategory);
  const featured = FEATURED_IDS.map(id => inCategory.find(p => p.id === id)).filter((p): p is Project => !!p);
  const others = inCategory.filter(p => !FEATURED_IDS.includes(p.id));
  const othersVisible = showAll || selectedCategory !== 'all';

  const catCounts = {
    all: PROJECTS.length,
    ml: PROJECTS.filter(p => p.category === 'ml').length,
    fullstack: PROJECTS.filter(p => p.category === 'fullstack').length,
    devops: PROJECTS.filter(p => p.category === 'devops').length,
  };

  return (
    <div className="font-sans min-h-screen bg-background text-on-surface antialiased flex flex-col relative">
      <div className="hero-mesh pointer-events-none absolute inset-x-0 top-0 h-[900px] print:hidden" />
      {/* Top accent */}
      <div className="h-[3px] accent-line flex-shrink-0 w-full relative" />

      {/* ═══ NAV ═══ */}
      <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${navScrolled ? 'bg-background/90 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex justify-between items-center h-16">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5"
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-md shadow-primary/20">
              <span className="font-display text-on-primary text-sm font-bold">A</span>
            </div>
            <span className="font-display font-semibold text-on-surface text-[15px] tracking-tight">Anshuman</span>
          </motion.button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map(link => (
              <a key={link.id} href={`#${link.id}`}
                className={`font-display text-sm font-medium tracking-wide transition-all duration-200 ${activeSection === link.id ? 'text-primary' : 'text-secondary hover:text-on-surface'}`}>
                {link.label}
              </a>
            ))}
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
              onClick={() => setIsResumeOpen(true)}
              className="btn-glow flex items-center gap-1.5 bg-primary text-on-primary px-4 py-2 rounded-lg font-display text-xs font-semibold"
              id="nav-resume-btn"
            >
              <Download className="w-3.5 h-3.5" /> Resume
            </motion.button>
          </nav>

          {/* Mobile hamburger */}
          <button className="md:hidden p-3 -mr-3" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen}>
            <div className={`w-5 h-0.5 bg-on-surface transition-all mb-1 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <div className={`w-5 h-0.5 bg-on-surface transition-all mb-1 ${menuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-5 h-0.5 bg-on-surface transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-background border-b border-white/10 px-5 pb-4 flex flex-col gap-3">
              {NAV_LINKS.map(l => (
                <a key={l.id} href={`#${l.id}`} onClick={() => setMenuOpen(false)}
                  className="font-display text-sm text-on-surface font-medium py-1.5 border-b border-white/10 last:border-0">{l.label}</a>
              ))}
              <button onClick={() => { setIsResumeOpen(true); setMenuOpen(false); }}
                className="btn-glow bg-primary text-on-primary py-2.5 rounded-lg font-display text-sm font-semibold">
                View Resume
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="max-w-7xl mx-auto px-5 md:px-10 flex-1 w-full relative">

        {/* ═══ HERO ═══ */}
        <section className="pt-8 pb-14 md:pt-16 md:pb-24 flex flex-col md:flex-row md:items-center justify-between gap-10 md:gap-14">
          <div className="flex flex-col gap-6 max-w-2xl relative z-10">
            {/* Photo beside the name on phones */}
            <div className="md:hidden w-24 h-24 rounded-2xl overflow-hidden border border-primary/40 shadow-xl shadow-primary/10">
              <img src={`${import.meta.env.BASE_URL}anshuman-profile.jpeg`} alt="Anshuman"
              className="w-full h-full object-cover object-[50%_40%] scale-[1.9] origin-[50%_32%]" />
            </div>

            {/* Status pill */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="w-fit flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-sans font-medium">
              <span className="pulse-dot w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              Open to Opportunities · Internships & Full-time
            </motion.div>

            {/* Name */}
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}>
              <h1 className="font-display font-bold text-[52px] md:text-[76px] leading-[1.05] tracking-tight mb-1">
                {'Anshuman.'.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    className="gradient-text inline-block"
                    initial={{ opacity: 0, y: 20, rotateX: -40 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: 0.25 + i * 0.045, type: 'spring', stiffness: 280, damping: 18 }}
                  >{char}</motion.span>
                ))}
              </h1>
              <p className="font-display text-2xl md:text-3xl text-on-surface font-medium mt-2">Machine Learning Engineer</p>
            </motion.div>

            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
              className="font-sans text-base md:text-[17px] text-on-surface-variant leading-relaxed max-w-xl">
              Final-year CS student at VIT Chennai, currently an <strong className="text-on-surface font-semibold">ML Intern at Deuglo</strong> building AI-driven product features. Building across ML, full-stack and cloud, with{' '}
              <strong className="text-on-surface font-semibold">20+ AI products built</strong>.
            </motion.p>

            {/* CTAs */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
              className="flex flex-wrap gap-3 mt-1">
              <motion.a href="#work" whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
                className="btn-glow inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded-xl font-display font-semibold text-sm"
                id="hero-work-btn">
                View My Work <ArrowUpRight className="w-4 h-4" />
              </motion.a>
              <motion.button onClick={() => setIsResumeOpen(true)} whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 border border-on-surface/15 text-on-surface bg-surface-container px-6 py-3.5 rounded-xl font-display font-semibold text-sm transition-all hover:border-primary/50 hover:text-primary"
                id="hero-resume-btn">
                <Download className="w-4 h-4 text-primary" /> Resume
              </motion.button>
            </motion.div>

            {/* Social links */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 font-sans text-sm text-secondary">
              <a href="https://github.com/anshumanvatsa" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href="https://linkedin.com/in/anshuman-vatsa-mishra" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a href="mailto:anshumanvatsamishra@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" /> Email
              </a>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Chennai, India</span>
            </motion.div>
          </div>

          {/* Photo */}
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, type: 'spring', stiffness: 150 }}
            className="hidden md:block flex-shrink-0">
            <div className="glow-ring w-64 lg:w-80 aspect-[4/5] rounded-3xl border border-primary/30 overflow-hidden">
              <img src={`${import.meta.env.BASE_URL}anshuman-profile.jpeg`} alt="Anshuman" className="w-full h-full object-cover object-[50%_60%]" />
            </div>
          </motion.div>
        </section>

        {/* ═══ STATS BAR ═══ */}
        <section className="py-8 divider">
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div key={stat.label} variants={item}
                  className="lift flex flex-col gap-1.5 p-5 rounded-2xl border border-white/10 bg-surface-container hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${stat.color}15` }}>
                      <Icon className="w-4 h-4" style={{ color: stat.color }} />
                    </div>
                    <span className="font-mono text-xs text-secondary uppercase tracking-widest">{stat.label}</span>
                  </div>
                  <span className="font-display font-bold text-3xl stat-num">{stat.value}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* ═══ SELECTED WORK ═══ */}
        <section className="py-20" id="work">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
            <div>
              <p className="font-mono text-xs text-primary font-semibold uppercase tracking-widest mb-2">Portfolio</p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-on-surface">Selected Work</h2>
              <p className="font-mono text-xs text-secondary uppercase tracking-wider mt-2">2023 — Present · 20+ Projects</p>
            </div>
            {/* Filter tabs */}
            <div className="flex flex-wrap gap-0.5 sm:gap-1.5 p-1 bg-surface-container rounded-xl border border-white/10">
              {[
                { label: 'All', id: 'all' },
                { label: 'ML / AI', id: 'ml' },
                { label: 'Full-Stack', id: 'fullstack' },
                { label: 'DevOps', id: 'devops' },
              ].map(tab => (
                <button key={tab.id} onClick={() => setSelectedCategory(tab.id)}
                  className={`flex items-center gap-1.5 px-2 sm:px-4 py-2 rounded-lg font-display text-[13px] sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${selectedCategory === tab.id ? 'bg-primary text-on-primary' : 'text-secondary hover:text-on-surface'}`}>
                  {tab.label}
                  <span className={`hidden sm:inline-block min-w-[18px] text-center text-xs font-bold px-1.5 py-0.5 rounded-full ${selectedCategory === tab.id ? 'bg-black/15 text-on-primary' : 'bg-surface-container-high text-secondary'}`}>
                    {catCounts[tab.id as keyof typeof catCounts]}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Featured projects */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {featured.map(proj => <ProjectCard key={proj.id} project={proj} onOpen={() => setSelectedProject(proj)} />)}
          </div>

          {/* Everything else, compact */}
          {othersVisible && others.length > 0 && (
            <motion.div id="more-projects" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-12">
              {featured.length > 0 && <h3 className="font-display font-semibold text-xl text-on-surface mb-4">More projects</h3>}
              <div className="border-t border-white/10">
                {others.map(proj => (
                  <button key={proj.id} type="button" id={`project-${proj.id}`} onClick={() => setSelectedProject(proj)}
                    className="group w-full text-left grid grid-cols-[1fr_auto] md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_auto] gap-x-6 gap-y-2 items-center py-5 px-2 md:px-4 border-b border-white/10 hover:bg-surface-container transition-colors">
                    <span className="flex flex-col items-start gap-2">
                      <span className="font-display font-semibold text-lg text-on-surface group-hover:text-primary transition-colors">{proj.title}</span>
                      <StatusBadge status={proj.status} year={proj.year} />
                    </span>
                    <span className="row-start-2 md:row-start-auto col-span-2 md:col-span-1 font-sans text-sm text-on-surface-variant leading-relaxed line-clamp-2">{proj.shortDesc}</span>
                    <ChevronRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
          {selectedCategory === 'all' && (
            <div className="mt-10 flex justify-center">
              <button type="button" onClick={() => setShowAll(v => !v)} aria-expanded={showAll} id="show-all-btn"
                className="inline-flex items-center gap-2 border border-white/20 text-on-surface px-6 py-3.5 rounded-xl font-display font-semibold text-sm hover:border-primary hover:text-primary transition-colors">
                {showAll ? 'Show fewer projects' : `Show all ${PROJECTS.length} projects`}
                <ChevronDown className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}
        </section>

        {/* ═══ ACTIVE RESEARCH ═══ */}
        <section className="py-20 border-t border-white/10 reveal">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mb-12">
            <p className="font-mono text-xs text-primary font-semibold uppercase tracking-widest mb-2">Hands-on work</p>
            <h2 className="font-display font-bold text-4xl text-on-surface">Industry & Research</h2>
          </motion.div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={item} className="lift p-7 rounded-2xl bg-surface-container border border-primary/25 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-primary/5 blur-xl" />
              <div className="mb-4 flex items-center gap-2">
                <span className="pulse-dot w-2 h-2 rounded-full bg-primary inline-block" />
                <span className="font-mono text-xs text-primary uppercase tracking-widest font-semibold">Active · May 2026 – Present</span>
              </div>
              <h3 className="font-display font-bold text-xl text-on-surface mb-2">Post-Performance Prediction Model — Deuglo</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-5">
                Built a post-performance prediction model for DG-Social via data enrichment, labeling, and trend-based forecasting. Shipped AI content tools (captions, hashtags, cross-platform adaptation) across 6 new backend endpoints.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="font-mono text-xs px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-300 border border-rose-400/25 flex items-center gap-1.5"><Lock className="w-3 h-3" /> Under NDA</span>
                {['PyTorch', 'XGBoost', 'FastAPI', 'DG-Social'].map(t => (
                  <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">{t}</span>
                ))}
              </div>
            </motion.div>

            <motion.div variants={item} className="lift p-7 rounded-2xl bg-surface-container border border-white/10 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-amber-400/5 blur-xl" />
              <div className="mb-4 flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-amber-500" />
                <span className="font-mono text-xs text-secondary uppercase tracking-widest font-semibold">Mar 2024 – Mar 2026</span>
              </div>
              <h3 className="font-display font-bold text-xl text-on-surface mb-2">Propulsion Engineer — Special Team-Ignition</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-5">
                Validated CFD models against experimental data for nozzle flow and combustion accuracy. Used OpenRocket/OpenMotor for motor design, trajectory, and thrust optimization.
              </p>
              <div className="flex justify-between items-center">
                <div className="flex flex-wrap gap-2">
                  {['OpenRocket', 'OpenMotor', 'CFD', 'ANSYS'].map(t => (
                    <span key={t} className="font-mono text-xs px-2.5 py-1 rounded-lg bg-surface-container-high text-on-surface-variant border border-white/10">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ═══ ACHIEVEMENTS ═══ */}
        <section className="py-16 border-t border-white/10 reveal">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
            <p className="font-mono text-xs text-primary font-semibold uppercase tracking-widest mb-2">Recognition</p>
            <h2 className="font-display font-bold text-3xl text-on-surface">Highlights & Achievements</h2>
          </motion.div>
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACHIEVEMENTS.map(a => {
              const Icon = ACHIEVEMENT_ICONS[a.id as keyof typeof ACHIEVEMENT_ICONS] ?? Award;
              return (
              <motion.div key={a.id} variants={item}
                className="lift p-5 rounded-2xl border border-white/10 bg-surface-container hover:border-primary/20 group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4"><Icon className="w-5 h-5 text-primary" /></div>
                <h4 className="font-display font-semibold text-base text-on-surface mb-1 group-hover:text-primary transition-colors">{a.title}</h4>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed mb-3">{a.body}</p>
                <span className="font-mono text-xs text-secondary">{a.year}</span>
              </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* ═══ EXPERIENCE + SKILLS ═══ */}
        <section className="py-20 grid grid-cols-1 lg:grid-cols-12 gap-14 border-t border-white/10 reveal" id="about">
          {/* Timeline */}
          <div className="lg:col-span-7">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="font-mono text-xs text-primary font-semibold uppercase tracking-widest mb-2">Background</p>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-on-surface mb-10">Experience & Education</h2>
            </motion.div>
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="flex flex-col gap-8 border-l-2 border-white/10 pl-8 relative">
              {TIMELINE.map((t, i) => (
                <motion.div key={t.id} variants={item} className="relative group">
                  <div className={`absolute -left-[37px] top-1.5 w-3 h-3 rounded-full border-2 border-background transition-all group-hover:scale-125 ${i === 0 ? 'bg-primary shadow-md shadow-primary/30' : 'bg-outline'}`} />
                  <div className="font-mono text-xs text-secondary uppercase tracking-wider mb-1">{t.period}</div>
                  <h4 className="font-display font-bold text-base text-on-surface group-hover:text-primary transition-colors">{t.role}</h4>
                  <p className="font-sans text-sm text-primary font-medium mb-2">{t.organization}</p>
                  <ul className="flex flex-col gap-1.5">
                    {t.details.map((d, di) => (
                      <li key={di} className="flex gap-2 text-sm text-on-surface-variant leading-relaxed font-sans">
                        <ChevronRight className="w-3.5 h-3.5 text-primary mt-1 flex-shrink-0" /> {d}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>

            {/* Certifications */}
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="mt-12">
              <h3 className="font-display font-semibold text-lg text-on-surface mb-5 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" /> Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CERTIFICATIONS.map(c => (
                  <div key={c.id} className="lift flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-surface-container hover:border-primary/20">
                    <Award className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display font-semibold text-sm text-on-surface">{c.name}</p>
                      <p className="font-sans text-xs text-secondary mt-0.5">{c.issuer}</p>
                      <span className="font-mono text-xs text-secondary">{c.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skills panel */}
          <div className="lg:col-span-5">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="glass rounded-2xl p-6 md:p-8 border border-white/10 sticky top-24">
              <div className="mb-6">
                <h3 className="font-display font-bold text-2xl text-on-surface">Technical Stack</h3>
                <p className="font-sans text-xs text-secondary mt-1">The tools I use across the projects above.</p>
              </div>
              <div className="flex flex-col gap-1">
                {SKILL_CATEGORIES.map(cat => {
                  const Icon = SKILL_ICONS[cat.id as keyof typeof SKILL_ICONS] ?? Code2;
                  return (
                  <div key={cat.id}
                    className="px-1 py-3.5 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className="w-4 h-4 text-primary" />
                      <span className="font-mono text-xs text-primary uppercase tracking-widest font-bold">{cat.category}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.techs.map(tech => (
                        <span key={tech} className="tag-pill px-2 py-0.5 bg-surface-container-high text-on-surface-variant rounded-md text-xs font-mono border border-white/10">{tech}</span>
                      ))}
                    </div>
                  </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══ CONTACT ═══ */}
        <section className="py-20 border-t border-white/10 reveal" id="contact">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left */}
            <div className="lg:col-span-5">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <p className="font-mono text-xs text-primary font-semibold uppercase tracking-widest mb-3">Get in touch</p>
                <h2 className="font-display font-bold text-5xl md:text-6xl text-on-surface leading-tight mb-6">
                  Let's build<br />something<br /><span className="gradient-text">great.</span>
                </h2>
                <p className="font-sans text-base text-on-surface-variant leading-relaxed mb-8">
                  Open to full-time roles, internships, and research collaborations at the intersection of machine learning and high-scale infrastructure.
                </p>
                <div className="flex flex-col gap-4 mb-8">
                  <a href="mailto:anshumanvatsamishra@gmail.com"
                    className="flex items-center gap-3 group text-sm font-sans hover:text-primary transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <Mail className="w-4 h-4 text-secondary group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-secondary uppercase tracking-wider">Email</p>
                      <p className="font-mono text-xs text-on-surface">anshumanvatsamishra@gmail.com</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-3 text-sm font-sans">
                    <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-secondary uppercase tracking-wider">Location</p>
                      <p className="font-mono text-xs text-on-surface">Chennai, India · VIT Student</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                  {[
                    { label: 'GitHub', href: 'https://github.com/anshumanvatsa', icon: <Github className="w-4 h-4" /> },
                    { label: 'LinkedIn', href: 'https://linkedin.com/in/anshuman-vatsa-mishra', icon: <Linkedin className="w-4 h-4" /> },
                  ].map(s => (
                    <motion.a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                      whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-xs font-display font-medium text-secondary hover:text-primary hover:border-primary/30 bg-surface-container transition-all">
                      {s.icon} {s.label}
                    </motion.a>
                  ))}
                  <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}
                    onClick={() => setIsResumeOpen(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 text-xs font-display font-medium text-secondary hover:text-primary hover:border-primary/30 bg-surface-container transition-all">
                    <Download className="w-4 h-4" /> Resume
                  </motion.button>
                </div>
              </motion.div>
            </div>

            {/* Form card */}
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="lg:col-span-7 glass rounded-2xl p-7 md:p-9 border border-white/10">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-display font-bold text-xl text-on-surface">
                  Send a message
                </h3>
              </div>

              <AnimatePresence mode="wait">
                {(
                  <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onSubmit={handleSend} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-sans text-sm text-on-surface-variant mb-1.5 font-medium">Name *</label>
                        <input type="text" required value={name} onChange={e => setName(e.target.value)}
                          placeholder="Your name"
                          className="field w-full bg-background border border-white/15 rounded-xl px-4 py-3 text-sm font-sans" />
                      </div>
                      <div>
                        <label className="block font-sans text-sm text-on-surface-variant mb-1.5 font-medium">Email *</label>
                        <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="field w-full bg-background border border-white/15 rounded-xl px-4 py-3 text-sm font-sans" />
                      </div>
                    </div>
                    <div>
                      <label className="block font-sans text-sm text-on-surface-variant mb-1.5 font-medium">Organization (Optional)</label>
                      <input type="text" value={company} onChange={e => setCompany(e.target.value)}
                        placeholder="Company or team"
                        className="field w-full bg-background border border-white/15 rounded-xl px-4 py-3 text-sm font-sans" />
                    </div>
                    <div>
                      <label className="block font-sans text-sm text-on-surface-variant mb-1.5 font-medium">Message *</label>
                      <textarea required rows={4} value={message} onChange={e => setMessage(e.target.value)}
                        placeholder="Tell me about your project, collaboration idea, or opportunity..."
                        className="field w-full bg-background border border-white/15 rounded-xl px-4 py-3 text-sm font-sans resize-none" />
                    </div>
                    <AnimatePresence>
                      {isSubmitSuccess && (
                        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                          className="flex items-center gap-2.5 p-3.5 bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 rounded-xl text-xs font-sans">
                          <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          Opening your email app with this message. Just hit send there!
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <motion.button whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="btn-glow flex items-center justify-center gap-2 py-3.5 bg-primary text-on-primary rounded-xl font-display font-semibold text-sm"
                      id="submit-btn">
                      <Send className="w-4 h-4" /> Write in your email app
                    </motion.button>
                    <p className="font-sans text-xs text-secondary text-center">Opens a ready-to-send email. Nothing is stored on this site.</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </main>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-surface-dim border-t border-white/10 text-white mt-auto relative">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
              <span className="font-display font-bold text-on-primary text-sm">A</span>
            </div>
            <div>
              <p className="font-display font-semibold text-white text-base">Anshuman</p>
              <p className="font-mono text-xs text-secondary uppercase tracking-wider">ML Engineer · VIT Chennai '27</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-xs font-mono text-secondary">
            <a href="https://github.com/anshumanvatsa" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Github className="w-3.5 h-3.5" /> GitHub
            </a>
            <a href="mailto:anshumanvatsamishra@gmail.com" className="hover:text-white transition-colors flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Email
            </a>
          </div>
          <p className="text-xs font-mono text-secondary text-center">© 2026 Anshuman · Built with React + Vite</p>
        </div>
      </footer>

      {/* Modals */}
      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeViewer isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
