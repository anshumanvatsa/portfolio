import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Mail, MapPin, Globe, Github, Phone, Award, Briefcase, GraduationCap, Code2 } from 'lucide-react';

interface ResumeViewerProps {
  isOpen: boolean;
  onClose: () => void;
}

// All data verified against actual resume
const RESUME = {
  name: 'ANSHUMAN',
  title: 'Machine Learning Engineer & Full-Stack Developer',
  location: 'Chennai, India',
  email: 'anshumanvatsamishra@gmail.com',
  phone: '+919508601270',
  github: 'github.com/anshumanvatsa',
  linkedin: 'linkedin.com/in/anshuman-vatsa-mishra',
  summary:
    'Final-year Computer Science student at VIT Chennai and ML intern at Deuglo. I build machine learning models and the full-stack web apps around them, and deploy them end to end on AWS, GCP and Vercel, from raw data collection all the way to a live product.',
  skills: [
    { label: 'Languages', items: 'Python, Java, C++, TypeScript, JavaScript, SQL' },
    { label: 'ML & AI', items: 'PyTorch, LightGBM, XGBoost, Scikit-learn, SHAP, Gemini API, Pandas, NumPy' },
    { label: 'Backend & Frontend', items: 'FastAPI, Flask, Node.js, REST APIs, WebSockets, React.js, Next.js 14' },
    { label: 'Databases', items: 'PostgreSQL, MongoDB, Redis, ChromaDB' },
    { label: 'Cloud & DevOps', items: 'Docker, AWS EC2, GCP Cloud Run, GitHub Actions, CI/CD, Nginx, Linux, Git' },
  ],
  experience: [
    {
      title: 'Machine Learning Intern',
      company: 'Deuglo',
      period: 'May 2026 – Present',
      points: [
        "Built PreViral, DG Social's pre-publication engagement predictor, over 3 versions; found and removed post-publication data leakage in an earlier version. The current calibrated model runs on GCP Cloud Run.",
        'Replaced DICE-ML with my own gap-based counterfactual engine, using thresholds learned from high-performing posts, cutting suggestion time from minutes to seconds.',
        'Shipped Phase 3 of the DG Social dashboard (Flask, PostgreSQL): AI captions, hashtag suggestions, cross-platform post adaptation, templates, in-app notifications and email alerts.',
      ],
    },
    {
      title: 'General Secretary',
      company: 'Magadh-Mithila Club, VIT Chennai',
      period: 'Jul 2025 – Jul 2026',
      points: [
        'Grew from Operations Member to General Secretary in 2 years; led 100+ members and ran 15+ large events, budgets and sponsors.',
      ],
    },
    {
      title: 'Propulsion Engineer',
      company: 'Special Team-Ignition, VIT Chennai',
      period: 'Mar 2024 – Mar 2026',
      points: [
        'Used CFD simulation to diagnose nozzle combustion anomalies across 10+ motor configurations (under 5% thrust deviation).',
      ],
    },
  ],
  education: [
    {
      degree: 'B.Tech, Computer Science & Engineering',
      institution: 'Vellore Institute of Technology (VIT), Chennai',
      period: 'Expected May 2027',
      cgpa: 'CGPA: 8.83 / 10',
    },
  ],
  projects: [
    {
      name: 'PreViral',
      url: 'previral-in-268278227902.asia-south1.run.app',
      stack: 'LightGBM, Gemini API, FastAPI, Docker, GCP Cloud Run',
      desc: 'Predicts how a post will perform before it is published, across 6 platforms: calibrated LightGBM on 183K real posts (F1 0.78, AUC 0.86, under 12 ms per prediction). Gemini rewrites are re-scored by the model and rejected if they score lower.',
    },
    {
      name: 'GradeGuard AI',
      url: 'gradeguard-ai.vercel.app',
      stack: 'PyTorch, XGBoost, SHAP, FastAPI, React',
      desc: 'Bi-LSTM + Attention model predicts off-spec events during paper-machine grade changes (F1 91.75%, ROC-AUC 97.28%), with SHAP explanations and a counterfactual engine that simulates three what-if scenarios.',
    },
    {
      name: 'Extreme Rainfall Risk Scoring',
      url: 'rainfall-prediction-rho.vercel.app',
      stack: 'PyTorch, XGBoost, SHAP, Pandas, ERA5',
      desc: 'Hybrid BiLSTM + XGBoost model scores extreme-rainfall risk one day ahead for 6 South Indian cities (AUC-ROC 0.865, 93.5% accuracy on a held-out 2020–2023 test set).',
    },
    {
      name: 'CloudPilot',
      url: 'cloudpilot.54.79.165.130.sslip.io',
      protocol: 'http',
      stack: 'TypeScript, FastAPI, Docker, WebSockets, AWS EC2',
      desc: 'Self-hosted deployment platform that builds and runs Docker services from a web UI and streams live container CPU and memory over WebSockets. Hosts my other live apps; GitHub Actions builds and pushes images on every push.',
    },
    {
      name: 'Bharat Truth Lens',
      url: 'bharat-truth-lens.vercel.app',
      stack: 'DistilBERT, Groq API, FastAPI, React, MongoDB',
      desc: '4-layer NLP fact-checking pipeline (DistilBERT fine-tuned on LIAR plus evidence retrieval), 7.9 points better Macro F1 than the baseline.',
    },
  ],
  certifications: [
    { name: 'General Secretary Certificate', detail: 'Magadh-Mithila Club, VIT Chennai', year: '2025–2026' },
    { name: 'IBM DevOps', detail: 'DevOps Fundamentals; DevOps, Agile & Design Thinking (IBM); IBM-DevOps training (AdroIT Technologies)', year: '2025' },
    { name: 'Machine Learning I (Columbia+)', detail: 'Regression, classification, and model evaluation', year: '2025' },
  ],
  achievements: [] as string[],
};

export default function ResumeViewer({ isOpen, onClose }: ResumeViewerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center p-4 md:p-8" id="resume-viewer-overlay">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-0"
        />

        {/* Sheet */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 32 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 32 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="relative w-full max-w-4xl rounded-2xl shadow-2xl shadow-black/30 z-10 overflow-hidden"
        >
          {/* Toolbar */}
          <div className="bg-[#09090b] px-6 py-4 flex justify-between items-center print:hidden">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="font-mono text-xs text-white/70 uppercase tracking-widest">Resume · Anshuman</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-primary text-on-primary rounded-lg font-mono text-xs whitespace-nowrap hover:bg-accent2 transition-colors"
                id="print-resume-btn"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Save PDF
              </button>
              <button
                onClick={onClose}
                className="p-1.5 text-white/70 hover:text-white rounded-lg hover:bg-surface-container/10 transition-colors"
                id="close-resume-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Paper */}
          <div className="bg-surface-container overflow-y-auto max-h-[85vh] print:max-h-none">
            <div className="p-8 md:p-12 max-w-4xl mx-auto font-sans text-on-surface">

              {/* ── Header ── */}
              <div className="mb-6 pb-6 border-b-2 border-surface-container-high">
                <h1 className="font-display font-bold text-5xl tracking-tight mb-1">{RESUME.name}</h1>
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-xs font-mono text-secondary">
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-primary" />{RESUME.location}</span>
                  <a href={`mailto:${RESUME.email}`} className="flex items-center gap-1.5 hover:text-primary transition-colors"><Mail className="w-3.5 h-3.5 text-primary" />{RESUME.email}</a>
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-primary" />{RESUME.phone}</span>
                  <a href={`https://${RESUME.linkedin}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors"><Globe className="w-3.5 h-3.5 text-primary" />{RESUME.linkedin}</a>
                  <a href={`https://${RESUME.github}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors"><Github className="w-3.5 h-3.5 text-primary" />{RESUME.github}</a>
                </div>
              </div>

              {/* ── Profile ── */}
              <div className="mb-7">
                <SectionHead label="PROFILE" />
                <p className="text-sm leading-[1.75] text-on-surface-variant">{RESUME.summary}</p>
              </div>

              {/* ── Skills ── */}
              <div className="mb-7">
                <SectionHead label="SKILLS" />
                <div className="flex flex-col gap-1.5">
                  {RESUME.skills.map((s, i) => (
                    <div key={i} className="flex flex-wrap text-sm leading-relaxed">
                      <span className="font-bold text-on-surface min-w-[165px]">{s.label}:</span>
                      <span className="text-on-surface-variant">{s.items}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Experience ── */}
              <div className="mb-7">
                <SectionHead label="EXPERIENCE" />
                <div className="flex flex-col gap-5">
                  {RESUME.experience.map((exp, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-baseline mb-1">
                        <span className="font-bold text-sm text-on-surface">{exp.title} — {exp.company}</span>
                        <span className="font-mono text-xs text-secondary flex-shrink-0 ml-4">{exp.period}</span>
                      </div>
                      <ul className="flex flex-col gap-1 mt-1">
                        {exp.points.map((pt, j) => (
                          <li key={j} className="flex gap-2 text-xs text-on-surface-variant leading-relaxed">
                            <span className="flex-shrink-0 mt-0.5">•</span> {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Education ── */}
              <div className="mb-7">
                <SectionHead label="EDUCATION" />
                {RESUME.education.map((edu, i) => (
                  <div key={i} className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-sm text-on-surface">{edu.institution}</p>
                      <p className="text-sm text-on-surface-variant mt-0.5">{edu.degree}</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-4">
                      <p className="font-mono text-xs text-secondary">{edu.period}</p>
                      <p className="font-mono text-xs text-primary font-semibold mt-0.5">{edu.cgpa}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* ── Projects ── */}
              <div className="mb-7">
                <SectionHead label="PROJECTS" />
                <div className="flex flex-col gap-3">
                  {RESUME.projects.map((p, i) => (
                    <div key={i}>
                      <div className="flex flex-wrap items-baseline gap-x-2 text-sm">
                        <span className="font-bold text-on-surface">{p.name}</span>
                        <span className="text-secondary text-xs">—</span>
                        <a href={`${'protocol' in p ? p.protocol : 'https'}://${p.url}`} target="_blank" rel="noreferrer" className="font-mono text-xs text-primary hover:underline">{p.url}</a>
                        <span className="text-secondary text-xs">|</span>
                        <span className="text-xs text-secondary">{p.stack}</span>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Certifications & Achievements ── */}
              <div>
                <SectionHead label="CERTIFICATIONS & ACHIEVEMENTS" />
                <div className="flex flex-col gap-2">
                  {RESUME.certifications.map((c, i) => (
                    <div key={i} className="flex flex-wrap items-baseline gap-x-2 text-sm">
                      <span className="font-bold text-on-surface">{c.name}</span>
                      <span className="text-secondary text-xs">—</span>
                      <span className="text-xs text-on-surface-variant">{c.detail}</span>
                      <span className="font-mono text-[10px] text-secondary ml-auto">({c.year})</span>
                    </div>
                  ))}
                  {RESUME.achievements.map((a, i) => (
                    <div key={i} className="text-sm text-on-surface-variant">• {a}</div>
                  ))}
                </div>
              </div>

              {/* Print footer */}
              <div className="hidden print:block text-center text-[10px] text-secondary font-mono mt-10 pt-4 border-t border-surface-container">
                {RESUME.github} · {RESUME.email} · {RESUME.phone}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function SectionHead({ label }: { label: string }) {
  return (
    <div className="mb-3 pb-1.5 border-b border-surface-container-high">
      <h3 className="font-display font-bold text-[11px] text-on-surface uppercase tracking-[0.15em]">{label}</h3>
    </div>
  );
}
