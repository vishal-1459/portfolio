import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, Star } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import SectionHeader from './SectionHeader';
import ProjectPreview from './ProjectPreview';
import ProjectModal from './ProjectModal';
import { PROJECTS, PROJECT_FILTERS } from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Featured Work"
            title="Selected projects from my GitHub."
            description="Verified full-stack, frontend, and AI/ML repositories inspected directly from github.com/vishal-1459."
          />

          {/* Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-zinc-100/70 dark:bg-white/[0.03] p-1.5"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'text-zinc-900 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-white dark:bg-white/10 shadow-sm dark:shadow-none border border-zinc-200/80 dark:border-white/10"
                    />
                  )}
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] transition-all duration-300 hover:border-violet-500/40 hover:-translate-y-1 shadow-sm dark:shadow-none"
              >
                {/* Preview Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.name} details`}
                  className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 dark:border-white/[0.08] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <ProjectPreview project={project} />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-black/70 border border-white/15 px-2.5 py-0.5 text-[11px] font-mono text-zinc-100 backdrop-blur-md">
                      {project.primaryLanguage}
                    </span>
                    {project.stars > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/70 border border-amber-400/30 px-2.5 py-0.5 text-[11px] font-mono text-amber-300 backdrop-blur-md">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        {project.stars}
                      </span>
                    )}
                  </div>
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {project.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] px-2 py-0.5 text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 6 && (
                      <span className="rounded-md border border-zinc-200 dark:border-white/[0.08] px-2 py-0.5 text-[11px] font-mono text-zinc-500">
                        +{project.techStack.length - 6}
                      </span>
                    )}
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-zinc-200/80 dark:border-white/[0.06] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-white dark:text-zinc-950 transition-colors hover:bg-violet-600 dark:hover:bg-violet-400 dark:hover:text-zinc-950 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Project
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 transition-colors hover:border-violet-500/40 hover:text-zinc-950 dark:hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300 transition-colors hover:bg-emerald-500/20"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
