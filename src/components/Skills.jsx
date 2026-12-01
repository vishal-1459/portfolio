import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Sparkles, Database, Terminal, Wrench } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { SKILL_CATEGORIES } from '../data/skills';

const ICON_MAP = {
  Layout,
  Server,
  Sparkles,
  Database,
  Terminal,
  Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Skills & Stack"
            title="Technologies I build with."
            description="Every skill below reflects technologies used directly in my public GitHub repositories, training, and verified certifications."
          />

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-violet-500/40'
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-400 hover:border-violet-500/40'
                }`}
              >
                {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Skill Grid */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] || Terminal;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-6 transition-all duration-300 hover:border-violet-500/35 shadow-sm dark:shadow-none"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border bg-gradient-to-br ${category.accent}`}
                  >
                    <Icon className="h-5 w-5 text-zinc-900 dark:text-zinc-100" />
                  </div>
                  <span className="rounded-full border border-zinc-200 dark:border-white/10 px-2.5 py-0.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    {category.skills.length} tools
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      title={skill.context}
                      className="group/badge relative inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] px-2.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors hover:border-violet-500/40 hover:bg-violet-500/5"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-500/70" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
