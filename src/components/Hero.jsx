import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/profile';

export default function Hero({ onOpenResume }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-28 lg:pb-36"
    >
      {/* Background grid + ambient radial lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid-pattern mask-radial-fade absolute inset-0" />
        <motion.div
          animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.04, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/20 via-blue-500/15 to-cyan-400/10 blur-3xl"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 shadow-sm dark:shadow-none backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>B.Tech IT • JECRC Foundation</span>
              <span className="text-zinc-400 dark:text-zinc-600">•</span>
              <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3 w-3" /> {PROFILE.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-6"
            >
              <p className="text-sm font-mono uppercase tracking-widest text-violet-600 dark:text-violet-400">
                Hi, I&apos;m {PROFILE.name}.
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
                Building digital experiences through{' '}
                <span className="bg-gradient-to-r from-violet-500 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                  code, creativity,
                </span>{' '}
                and problem-solving.
              </h1>
            </motion.div>

            {/* Animated Role Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 flex flex-wrap items-center gap-2.5 text-base sm:text-lg"
            >
              <span className="text-zinc-500 dark:text-zinc-400">Focused as a</span>
              <div className="relative inline-flex h-8 min-w-[205px] items-center overflow-hidden rounded-lg border border-violet-500/25 bg-violet-500/10 px-3 font-mono text-sm font-semibold text-violet-700 dark:text-violet-300">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PROFILE.roles[roleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="whitespace-nowrap"
                  >
                    {PROFILE.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
            >
              {PROFILE.supportingText}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-zinc-50 px-5 py-3 text-sm font-semibold text-white dark:text-zinc-950 shadow-lg shadow-violet-500/10 transition-all hover:bg-zinc-800 dark:hover:bg-white hover:-translate-y-0.5 cursor-pointer"
              >
                View My Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100 transition-all hover:border-violet-500/40 hover:bg-zinc-50 dark:hover:bg-white/[0.08] hover:-translate-y-0.5 cursor-pointer"
              >
                <Download className="h-4 w-4 text-violet-500" />
                Download Resume
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-zinc-600 dark:text-zinc-300 transition-colors hover:text-violet-600 dark:hover:text-violet-300 cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                Let&apos;s Connect
              </button>
            </motion.div>
          </div>

          {/* Right Avatar / Editorial Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[340px]">
              {/* Glow behind frame */}
              <div className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-violet-600/25 via-blue-500/15 to-transparent blur-2xl" />

              <div className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-[#111115]/90 p-3 shadow-2xl dark:shadow-black/50 backdrop-blur-md">
                {/* Profile Image Placeholder / GitHub Avatar */}
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-white/10 bg-zinc-100 dark:bg-zinc-900">
                  <img
                    src={PROFILE.avatar}
                    alt={`${PROFILE.name} profile avatar`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">{PROFILE.name}</p>
                        <p className="text-xs font-mono text-zinc-300">@{PROFILE.githubUsername}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 border border-violet-400/30 px-2.5 py-1 text-[11px] font-medium text-violet-200 backdrop-blur-sm">
                        <Sparkles className="h-3 w-3" />
                        Builder
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Verified Stack Footer */}
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.03] px-2 py-2">
                    <p className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                      React
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Frontend</p>
                  </div>
                  <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.03] px-2 py-2">
                    <p className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                      FastAPI
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Backend</p>
                  </div>
                  <div className="rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50 dark:bg-white/[0.03] px-2 py-2">
                    <p className="text-xs font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                      AI / LLM
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Gemini &amp; Groq</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
