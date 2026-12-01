import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, FileDown, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from './BrandIcons';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { TIMELINE_ITEMS, CERTIFICATIONS } from '../data/experience';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleDownloadMarkdown = () => {
    const lines = [
      `# ${PROFILE.name}`,
      `${PROFILE.roles.join(' | ')}`,
      `Location: ${PROFILE.location} | Email: ${PROFILE.email}`,
      `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl} | LeetCode: ${PROFILE.leetcodeUrl}`,
      '',
      '## Education',
      `- ${PROFILE.education}`,
      '',
      '## Experience & Leadership',
      ...TIMELINE_ITEMS.map(
        (item) => `- **${item.role}** — ${item.organization} (${item.period})\n  ${item.description}`
      ),
      '',
      '## Featured Projects',
      ...PROJECTS.slice(0, 3).map(
        (p) =>
          `- **${p.name}** (${p.techStack.join(', ')})\n  ${p.shortDescription}\n  Repo: ${p.githubUrl}`
      ),
      '',
      '## Certifications',
      ...CERTIFICATIONS.map((c) => `- **${c.title}** — ${c.issuer}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Vishal_Yadav_Resume.md';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            className="relative my-8 w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#111115] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-white/10 px-6 py-4 bg-zinc-50 dark:bg-white/[0.02]">
              <div>
                <h3 id="resume-modal-title" className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Resume Summary — {PROFILE.name}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Compiled directly from verified portfolio &amp; GitHub data
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadMarkdown}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-500/40 cursor-pointer"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  Download .MD
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-200/60 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Printable Resume Body */}
            <div
              id="printable-resume"
              className="max-h-[75vh] overflow-y-auto p-6 sm:p-8 space-y-6 text-sm text-zinc-700 dark:text-zinc-300"
            >
              <div className="border-b border-zinc-200 dark:border-white/10 pb-5">
                <h4 className="text-2xl font-bold text-zinc-900 dark:text-white">{PROFILE.name}</h4>
                <p className="mt-1 font-medium text-violet-600 dark:text-violet-400">
                  {PROFILE.roles.join('  •  ')}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {PROFILE.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5" /> {PROFILE.email}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitHubIcon className="h-3.5 w-3.5" /> github.com/{PROFILE.githubUsername}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <LinkedInIcon className="h-3.5 w-3.5" /> linkedin.com/in/vishal-yadav-112790213
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <LeetCodeIcon className="h-3.5 w-3.5" /> leetcode.com/u/9OJfcKHz4j
                  </span>
                </div>
              </div>

              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Education
                </h5>
                <p className="mt-2 font-semibold text-zinc-900 dark:text-zinc-100">
                  {PROFILE.education}
                </p>
              </div>

              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Experience &amp; Leadership
                </h5>
                <div className="mt-2.5 space-y-3">
                  {TIMELINE_ITEMS.slice(0, 2).map((item) => (
                    <div key={item.id}>
                      <div className="flex flex-wrap justify-between gap-1">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {item.role}
                        </span>
                        <span className="text-xs text-zinc-500">{item.organization}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Key GitHub Projects
                </h5>
                <div className="mt-2.5 space-y-3">
                  {PROJECTS.slice(0, 3).map((proj) => (
                    <div key={proj.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {proj.name}
                        </span>
                        <span className="text-xs font-mono text-violet-600 dark:text-violet-400">
                          {proj.techStack.slice(0, 5).join(', ')}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {proj.shortDescription}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h5 className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Certifications
                </h5>
                <ul className="mt-2 space-y-1 text-xs">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert.id} className="text-zinc-700 dark:text-zinc-300">
                      <span className="font-semibold">{cert.title}</span> — {cert.issuer}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
