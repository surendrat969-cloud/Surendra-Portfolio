import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} case study preview`}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 flex items-center justify-center transition"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Banner Preview */}
        <div className="relative h-56 sm:h-64 bg-slate-900 overflow-hidden">
          <img
            src={project.thumbnail}
            alt={`${project.name} screenshot preview`}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white mb-2">
                {project.category} • Student Concept
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">{project.name}</h3>
              <p className="text-sm text-slate-200">{project.tagline}</p>
            </div>
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-2.5 py-1.5 rounded-full">
              <span className="w-3.5 h-3.5 rounded-full border border-white/40" style={{ background: project.palette.primary }} />
              <span className="w-3.5 h-3.5 rounded-full border border-white/40" style={{ background: project.palette.secondary }} />
              <span className="text-[11px] font-medium text-white ml-1">{project.palette.label}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-6">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {project.description}
          </p>

          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
              <p className="font-bold text-slate-900 dark:text-white mb-1">Problem</p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.problem}</p>
            </div>
            <div className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
              <p className="font-bold text-slate-900 dark:text-white mb-1">Approach</p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.approach}</p>
            </div>
            <div className="rounded-2xl p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
              <p className="font-bold text-slate-900 dark:text-white mb-1">Status</p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.outcome}</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              Key Deliverables
            </h4>
            <ul className="grid sm:grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold inline-flex items-center gap-2 hover:opacity-90 transition"
            >
              <Github className="w-4 h-4" /> GitHub Repo ({project.repoName})
            </a>
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-accent-600 hover:bg-accent-700 text-white text-xs font-bold inline-flex items-center gap-2 transition"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            ) : (
              <span className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-medium">
                Live demo URL ready to connect after deployment
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
