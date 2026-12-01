import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Star, GitFork, ExternalLink, Users, BookMarked, RefreshCw } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import SectionHeader from './SectionHeader';
import {
  PROFILE,
  GITHUB_FALLBACK_PROFILE,
  GITHUB_FALLBACK_REPOS,
} from '../data/profile';

const LANGUAGE_COLORS = {
  JavaScript: 'bg-amber-400',
  Python: 'bg-sky-500',
  'C++': 'bg-indigo-500',
  HTML: 'bg-orange-500',
  'Jupyter Notebook': 'bg-orange-400',
};

async function fetchGitHubProfileAndRepos(signal) {
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, { signal }),
    fetch(
      `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`,
      { signal }
    ),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    throw new Error('GitHub API rate-limited or unavailable');
  }

  const userData = await userRes.json();
  const repoList = await reposRes.json();
  const originalRepos = repoList.filter(
    (r) =>
      !r.fork &&
      r.name !== PROFILE.githubUsername &&
      r.name !== 'Netflix' &&
      r.name !== 'Dsa-notes-'
  );

  return {
    userData,
    repos: originalRepos.length > 0 ? originalRepos.slice(0, 6) : GITHUB_FALLBACK_REPOS,
  };
}

export default function GithubSection() {
  const [ghProfile, setGhProfile] = useState(GITHUB_FALLBACK_PROFILE);
  const [repos, setRepos] = useState(GITHUB_FALLBACK_REPOS);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [chartError, setChartError] = useState(false);

  const applyResult = useCallback((result) => {
    setGhProfile(result.userData);
    setRepos(result.repos);
    setIsLive(true);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchGitHubProfileAndRepos(controller.signal)
      .then((result) => {
        applyResult(result);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setIsLive(false);
          setLoading(false);
        }
      });
    return () => controller.abort();
  }, [applyResult]);

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const result = await fetchGitHubProfileAndRepos();
      applyResult(result);
    } catch {
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso) => {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return '';
    }
  };

  return (
    <section
      id="github"
      className="relative py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Open Source & Activity"
            title="GitHub Profile & Repositories."
            description="Live public profile statistics and repositories fetched directly from the GitHub REST API."
          />

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl bg-zinc-900 dark:bg-zinc-50 px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 transition-all hover:bg-violet-600 dark:hover:bg-violet-400"
          >
            <GitHubIcon className="h-4 w-4" />
            Explore All Repositories
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Profile Overview + Contribution Graph */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* GitHub Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-6 shadow-sm dark:shadow-none flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <img
                    src={ghProfile.avatar_url || PROFILE.avatar}
                    alt={`${PROFILE.name} GitHub avatar`}
                    loading="lazy"
                    className="h-14 w-14 rounded-2xl border border-zinc-200 dark:border-white/10 object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {PROFILE.name}
                    </h3>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-violet-600 dark:text-violet-400 hover:underline"
                    >
                      @{ghProfile.login}
                    </a>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-mono ${
                    isLive
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                      : 'bg-zinc-100 dark:bg-white/5 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-white/10'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isLive ? 'bg-emerald-500' : 'bg-zinc-400'
                    }`}
                  />
                  {loading ? 'Syncing' : isLive ? 'Live API' : 'Cached'}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {ghProfile.bio}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-zinc-200/80 dark:border-white/[0.06] pt-5">
              <div className="rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06] p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-zinc-500 dark:text-zinc-400">
                  <BookMarked className="h-3.5 w-3.5 text-violet-500" />
                  <span className="text-[11px]">Repos</span>
                </div>
                <p className="mt-1 text-xl font-bold font-mono text-zinc-900 dark:text-zinc-100">
                  {loading ? '—' : ghProfile.public_repos}
                </p>
              </div>
              <div className="rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06] p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-zinc-500 dark:text-zinc-400">
                  <Users className="h-3.5 w-3.5 text-blue-500" />
                  <span className="text-[11px]">Followers</span>
                </div>
                <p className="mt-1 text-xl font-bold font-mono text-zinc-900 dark:text-zinc-100">
                  {loading ? '—' : ghProfile.followers}
                </p>
              </div>
              <div className="rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/70 dark:border-white/[0.06] p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-zinc-500 dark:text-zinc-400">
                  <Users className="h-3.5 w-3.5 text-emerald-500" />
                  <span className="text-[11px]">Following</span>
                </div>
                <p className="mt-1 text-xl font-bold font-mono text-zinc-900 dark:text-zinc-100">
                  {loading ? '—' : ghProfile.following}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contribution Graph Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-6 shadow-sm dark:shadow-none flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Contribution Activity
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Public commit history for github.com/{PROFILE.githubUsername}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRefresh}
                aria-label="Refresh GitHub data"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-500 hover:text-violet-500 transition-colors cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              </button>
            </div>

            <div className="my-5 flex items-center justify-center overflow-x-auto rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50 dark:bg-[#09090B] p-4">
              {!chartError ? (
                <img
                  src={`https://ghchart.rshah.org/7c3aed/${PROFILE.githubUsername}`}
                  alt={`GitHub contribution graph for ${PROFILE.githubUsername}`}
                  loading="lazy"
                  onError={() => setChartError(true)}
                  className="min-w-[540px] w-full max-w-full dark:brightness-110"
                />
              ) : (
                <div className="py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
                  Contribution chart unavailable offline.{' '}
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet-500 underline"
                  >
                    View contributions directly on GitHub
                  </a>
                  .
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span>Showing original public repositories below</span>
              <a
                href={`${PROFILE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-violet-600 dark:text-violet-400 hover:underline"
              >
                Browse all {ghProfile.public_repos} repositories
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Public Repositories Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-40 animate-pulse rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-100 dark:bg-white/[0.03]"
                />
              ))
            : repos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group flex flex-col justify-between rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-5 transition-all hover:border-violet-500/40 hover:-translate-y-0.5 shadow-sm dark:shadow-none"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-violet-600 dark:group-hover:text-violet-400">
                        {repo.name}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-violet-500" />
                    </div>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {repo.description || 'Public software repository on GitHub.'}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-zinc-200/70 dark:border-white/[0.06] pt-3 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          LANGUAGE_COLORS[repo.language] || 'bg-violet-500'
                        }`}
                      />
                      {repo.language || 'Markdown'}
                    </span>

                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-0.5">
                        <Star className="h-3 w-3" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-0.5">
                        <GitFork className="h-3 w-3" />
                        {repo.forks_count}
                      </span>
                      {repo.updated_at && <span>{formatDate(repo.updated_at)}</span>}
                    </div>
                  </div>
                </motion.a>
              ))}
        </div>
      </div>
    </section>
  );
}
