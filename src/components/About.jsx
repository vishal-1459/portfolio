import { motion } from 'framer-motion';
import { GraduationCap, Code2, Cpu, Sparkles, ArrowUpRight } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { ABOUT_HIGHLIGHTS, PROFILE } from '../data/profile';

const ICON_MAP = {
  GraduationCap,
  Code2,
  Cpu,
  Sparkles,
};

const ACCENT_MAP = {
  violet: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20',
  blue: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20',
  emerald: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  amber: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20',
};

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Narrative */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="About Me"
              title="Engineering thoughtful interfaces & practical full-stack systems."
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-6 space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
            >
              <p>
                I&apos;m <strong className="font-semibold text-zinc-900 dark:text-zinc-100">Vishal Yadav</strong>,
                currently pursuing a{' '}
                <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                  B.Tech in Information Technology at JECRC Foundation
                </strong>
                . I love turning ideas into clean, fast, and reliable software.
              </p>
              <p>
                My core interest spans frontend and full-stack development with{' '}
                <span className="text-zinc-900 dark:text-zinc-200 font-medium">
                  React, JavaScript, Python, FastAPI, Node.js, and REST APIs
                </span>
                , alongside building practical AI-powered applications using Google Gemini, LangChain,
                and vector search.
              </p>
              <p>
                During my frontend development training at{' '}
                <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
                  NeuroSharp Software Pvt. Ltd.
                </strong>
                , I honed component-driven UI craft and responsive engineering. Outside web development,
                I regularly solve Data Structures &amp; Algorithms problems to sharpen my analytical thinking.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <a
                href={PROFILE.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-4 py-2 text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300 hover:border-violet-500/40 transition-colors"
              >
                LeetCode Profile
                <ArrowUpRight className="h-3.5 w-3.5 text-violet-500" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/[0.03] px-4 py-2 text-xs font-mono font-medium text-zinc-700 dark:text-zinc-300 hover:border-violet-500/40 transition-colors"
              >
                GitHub (@{PROFILE.githubUsername})
                <ArrowUpRight className="h-3.5 w-3.5 text-violet-500" />
              </a>
            </motion.div>
          </div>

          {/* 4 Info Cards */}
          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((card, idx) => {
              const Icon = ICON_MAP[card.icon] || Code2;
              const accentClass = ACCENT_MAP[card.accent] || ACCENT_MAP.violet;

              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.07 }}
                  className="group rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-6 transition-all duration-300 hover:border-violet-500/35 hover:-translate-y-1 shadow-sm dark:shadow-none"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${accentClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-violet-600 dark:text-violet-400">
                    {card.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
