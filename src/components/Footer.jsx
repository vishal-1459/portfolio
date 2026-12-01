import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from './BrandIcons';
import { NAV_LINKS, PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="border-t border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/70 dark:bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-xs font-bold text-violet-600 dark:text-violet-300">
                {PROFILE.initials}
              </span>
              <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                {PROFILE.name}
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {PROFILE.tagline}
            </p>
          </div>

          {/* Navigation Shortcuts */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-violet-500/40 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-violet-500/40 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-amber-500/50 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
            >
              <LeetCodeIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Vishal Yadav"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-violet-500/40 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-zinc-200/70 dark:border-white/[0.06] pt-6 text-xs text-zinc-500 dark:text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {CURRENT_YEAR} {PROFILE.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Built with React, Vite, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
