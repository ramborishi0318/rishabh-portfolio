import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Code2, GraduationCap } from 'lucide-react';
import { EDUCATION, RESEARCH_AND_EXPERIENCE } from '../data/portfolioData';

export default function ResearchSection() {
  return (
    <section id="research" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <div className="mb-12 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-12 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            02 // Research & Foundation
          </span>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-[var(--fg)] sm:text-5xl">
            Published research &amp;{' '}
            <span className="font-serif italic font-normal text-[var(--muted)]">
              academic grounding
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
          Peer-reviewed IEEE publication in emergency healthcare routing alongside daily DSA rigor and CS fundamentals at KIIT.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Research & Challenge (7 cols) */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          {RESEARCH_AND_EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="glass-surface group rounded-3xl p-6 transition hover:border-[var(--border-strong)] sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--accent)]">
                  {item.type === 'Research Publication' ? (
                    <BookOpen className="h-3.5 w-3.5" />
                  ) : (
                    <Code2 className="h-3.5 w-3.5" />
                  )}
                  {item.type}
                </span>
                <span className="font-mono text-xs text-[var(--muted)]">{item.year}</span>
              </div>

              <h3 className="mt-4 text-xl font-medium tracking-tight text-[var(--fg)] sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--muted)]">{item.venue}</p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[var(--accent)]"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </motion.article>
          ))}
        </div>

        {/* Education Timeline (5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="glass-surface flex min-w-0 flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              <GraduationCap className="h-4 w-4" />
              Education Timeline
            </span>

            <div className="mt-6 space-y-6">
              {EDUCATION.map((edu, index) => (
                <div
                  key={edu.institution}
                  className={`relative pl-5 ${
                    index < EDUCATION.length - 1 ? 'pb-6 border-l border-[var(--border)]' : 'border-l border-transparent'
                  }`}
                >
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
                    <span>{edu.period}</span>
                    <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[var(--fg)]">
                      {edu.score}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-medium text-[var(--fg)]">
                    {edu.institution}
                  </h4>
                  <p className="mt-1 text-sm text-[var(--muted)]">{edu.degree}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-black/20 p-4 dark:bg-white/[0.02]">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--subtle)]">
              Core Engineering Focus
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
              Bridging reliable React + FastAPI software engineering with practical machine learning evaluation and deployment.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
