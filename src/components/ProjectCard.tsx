import { motion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Project } from '../data';

const STATUS = {
  live: { label: 'Live', dot: 'bg-emerald-400' },
  research: { label: 'Research', dot: 'bg-violet-400' },
  'open-source': { label: 'Open source', dot: 'bg-sky-400' },
};

export function StatusBadge({ status, year }: { status: Project['status']; year: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-sans text-xs text-secondary">
      <span className={`w-2 h-2 rounded-full ${STATUS[status].dot}`} />
      {STATUS[status].label} · {year}
    </span>
  );
}

export default function ProjectCard({ project, onOpen }: { key?: string; project: Project; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      id={`project-${project.id}`}
      className="lift group flex flex-col rounded-2xl overflow-hidden bg-surface-container border border-white/10 hover:border-primary/40"
    >
      <button type="button" onClick={onOpen} aria-label={`Open the ${project.title} case study`}
        className="block w-full aspect-[16/10] overflow-hidden bg-surface-container-high border-b border-white/10 cursor-pointer">
        {project.previewImage && (
          <img src={`${import.meta.env.BASE_URL}${project.previewImage.slice(1)}`} alt={`${project.title} screenshot`} loading="lazy"
            width={1280} height={800}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        )}
      </button>

      <div className="flex flex-col flex-1 p-5 md:p-7">
        <StatusBadge status={project.status} year={project.year} />
        <h3 className="font-display font-bold text-2xl text-on-surface mt-2 mb-2">
          <button type="button" onClick={onOpen} className="text-left group-hover:text-primary transition-colors cursor-pointer">{project.title}</button>
        </h3>
        <p className="font-sans text-base text-on-surface-variant leading-relaxed mb-5">{project.shortDesc}</p>

        <dl className="grid grid-cols-3 gap-3 py-4 border-y border-white/10 mb-5 mt-auto">
          {project.metrics.slice(0, 3).map(m => (
            <div key={m.label} className="flex flex-col-reverse justify-end gap-0.5 min-w-0">
              <dt className="font-sans text-xs text-secondary">{m.label}</dt>
              <dd className="font-display font-bold text-base md:text-lg text-primary leading-tight">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-display text-sm font-semibold">
          <button type="button" onClick={onOpen} className="inline-flex items-center gap-1.5 text-primary hover:underline underline-offset-4 py-1 cursor-pointer">
            Case study <ArrowUpRight className="w-4 h-4" />
          </button>
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-on-surface hover:text-primary transition-colors py-1">
            <ExternalLink className="w-4 h-4" /> Live demo
          </a>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-on-surface hover:text-primary transition-colors py-1">
              <Github className="w-4 h-4" /> Code
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
