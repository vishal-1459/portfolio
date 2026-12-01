import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import ProjectPreview from './ProjectPreview';

function ProjectModalDialog({ project, onClose }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const gallery = project.gallery || [];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 14 }}
      transition={{ duration: 0.22 }}
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="relative my-8 w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b border-zinc-200 dark:border-white/10 px-6 py-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-violet-500/15 border border-violet-500/25 px-2.5 py-0.5 text-[11px] font-mono text-violet-600 dark:text-violet-300">
              {project.primaryLanguage}
            </span>
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-zinc-200 dark:border-white/10 px-2.5 py-0.5 text-[11px] text-zinc-500 dark:text-zinc-400"
              >
                {cat}
              </span>
            ))}
          </div>
          <h3
            id="project-modal-title"
            className="mt-2 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white"
          >
            {project.name}
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{project.tagline}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="max-h-[75vh] overflow-y-auto p-6 space-y-6">
        {gallery.length > 0 ? (
          <div className="space-y-3">
            <div className="aspect-[16/9] overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-950">
              <img
                src={gallery[activeImageIdx]?.src}
                alt={gallery[activeImageIdx]?.caption}
                className="h-full w-full object-contain bg-zinc-950"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {gallery[activeImageIdx]?.caption}
              </p>
              {gallery.length > 1 && (
                <div className="flex gap-1.5">
                  {gallery.map((item, i) => (
                    <button
                      key={item.caption}
                      type="button"
                      onClick={() => setActiveImageIdx(i)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-mono transition-colors cursor-pointer ${
                        i === activeImageIdx
                          ? 'bg-violet-600 text-white'
                          : 'border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      View {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="aspect-[16/9] overflow-hidden rounded-xl border border-zinc-200 dark:border-white/10">
            <ProjectPreview project={project} />
          </div>
        )}

        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Architecture &amp; Overview
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.fullDescription}
          </p>
        </div>

        <div>
          <h4 className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <Layers className="h-3.5 w-3.5 text-violet-500" />
            Verified Implementation Highlights
          </h4>
          <ul className="mt-3 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Technologies Used
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] px-3 py-1 text-xs font-mono text-zinc-800 dark:text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.02] px-6 py-4">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-zinc-50 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-violet-600 dark:hover:bg-violet-400 transition-colors"
        >
          <GitHubIcon className="h-4 w-4" />
          View Source on GitHub
        </a>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
          >
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm overflow-y-auto"
        >
          <ProjectModalDialog key={project.id} project={project} onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
