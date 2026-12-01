import { motion } from 'framer-motion';
import { Briefcase, Award, GraduationCap, Users, CheckCircle2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { TIMELINE_ITEMS, CERTIFICATIONS } from '../data/experience';

const TYPE_STYLES = {
  Experience: {
    icon: Briefcase,
    badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25',
    dot: 'bg-blue-500',
  },
  Leadership: {
    icon: Users,
    badge: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25',
    dot: 'bg-violet-500',
  },
  Education: {
    icon: GraduationCap,
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
    dot: 'bg-emerald-500',
  },
};

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience & Achievements"
          title="Training, leadership & credentials."
          description="Practical frontend training, Toastmasters leadership at JECRC, and verified technical certifications."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Timeline Column */}
          <div className="lg:col-span-7">
            <div className="relative pl-7 sm:pl-9 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-zinc-300 dark:before:via-white/15 before:to-transparent">
              {TIMELINE_ITEMS.map((item, idx) => {
                const config = TYPE_STYLES[item.type] || TYPE_STYLES.Experience;
                const Icon = config.icon;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.42, delay: idx * 0.08 }}
                    className="relative rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-6 shadow-sm dark:shadow-none transition-colors hover:border-violet-500/35"
                  >
                    {/* Timeline Node */}
                    <span
                      className={`absolute -left-[25px] sm:-left-[33px] top-7 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-zinc-50 dark:ring-[#09090B] ${config.dot}`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-medium ${config.badge}`}
                      >
                        <Icon className="h-3 w-3" />
                        {item.type}
                      </span>
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                      {item.role}
                    </h3>
                    <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
                      {item.organization}
                      <span className="text-zinc-400 dark:text-zinc-500"> • {item.location}</span>
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {item.highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <Award className="h-4 w-4 text-violet-500" />
              <span>Certifications &amp; Simulations</span>
            </div>

            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: idx * 0.1 }}
                className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-white dark:bg-[#111115] p-6 shadow-sm dark:shadow-none transition-all hover:border-violet-500/35"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-mono text-zinc-600 dark:text-zinc-400">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-zinc-900 dark:text-zinc-100">
                  {cert.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-violet-600 dark:text-violet-400">
                  {cert.issuer}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {cert.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] px-2 py-0.5 text-[11px] font-mono text-zinc-700 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
