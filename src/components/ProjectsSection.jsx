import { motion } from 'framer-motion';
import { ArrowUpRight, Expand, Github } from 'lucide-react';
import Magnet from './Magnet';
import SpotlightCard from './SpotlightCard';
import { PROJECTS } from '../data/portfolioData';

export default function ProjectsSection({ isDark, onSelectProject }) {
  const [featured, ...rest] = PROJECTS;

  return (
    <section id="projects" className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8">
      <div className="mb-12 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-12 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            01 // Selected Engineering
          </span>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-[var(--fg)] sm:text-5xl">
            Projects built from{' '}
            <span className="font-serif italic font-normal text-[var(--muted)]">
              data to deployment
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
          Click any project to inspect its system architecture, validated ML metrics, and interactive previews.
        </p>
      </div>

      <div className="space-y-6">
        {/* Flagship Full-Width Project Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <SpotlightCard
            theme={isDark ? 'dark' : 'light'}
            spotlightColor={isDark ? '#38bdf8' : '#0284c7'}
            intensity={0.16}
            borderGlow={0.7}
            className="border border-[var(--border)] !p-6 sm:!p-9"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                  <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[var(--accent)]">
                    FLAGSHIP · {featured.index}
                  </span>
                  <span className="text-[var(--muted)]">{featured.period}</span>
                </div>

                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                  {featured.subtitle}
                </p>
                {featured.role && (
                  <p className="mt-2 inline-flex rounded-full border border-[var(--border)] bg-[var(--panel-bg)] px-3 py-1 font-mono text-xs text-[var(--accent)]">
                    {featured.role}
                  </p>
                )}
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {featured.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--fg)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {featured.liveUrl && (
                    <Magnet padding={45} magnetStrength={4} maxOffset={8}>
                      <a
                        href={featured.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition hover:opacity-90"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Magnet>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(featured)}
                    className="glass-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition hover:border-[var(--border-strong)]"
                  >
                    <Expand className="h-4 w-4" />
                    <span>Inspect Architecture</span>
                  </button>
                  <a
                    href={featured.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs text-[var(--muted)] transition hover:text-[var(--fg)]"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Theme-Aware System Telemetry Preview Panel */}
              <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--panel-bg)] p-5 lg:col-span-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3 font-mono text-xs text-[var(--muted)]">
                  <span>SYSTEM TELEMETRY</span>
                  <span className="text-[var(--accent)]">REACT 19 + FASTAPI</span>
                </div>

                <div
                  className={`mt-4 grid gap-3 ${
                    featured.metrics.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'
                  }`}
                >
                  {featured.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[var(--border)] bg-[var(--tile-bg)] p-3"
                    >
                      <div className="font-mono text-xs text-[var(--subtle)]">
                        {m.label}
                      </div>
                      <div className="tabular-nums mt-1 font-mono text-lg font-semibold text-[var(--fg)]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-4">
                  {featured.architecture.map((layer) => (
                    <div
                      key={layer.step}
                      className="flex flex-col gap-0.5 text-xs sm:grid sm:grid-cols-[96px_1fr] sm:items-baseline sm:gap-3"
                    >
                      <span className="font-mono text-[var(--accent)]">{layer.step}</span>
                      <span className="leading-relaxed text-[var(--muted)]">{layer.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Secondary 2-Column Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {rest.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <SpotlightCard
                theme={isDark ? 'dark' : 'light'}
                spotlightColor={isDark ? '#38bdf8' : '#0284c7'}
                intensity={0.14}
                borderGlow={0.65}
                className="flex h-full flex-col justify-between border border-[var(--border)] !p-6 sm:!p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-[var(--accent)]">
                      [{project.index}] {project.category}
                    </span>
                    <span className="text-[var(--muted)]">{project.period}</span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--fg)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                    {project.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                    {project.summary}
                  </p>

                  {/* Mini Metric Strip */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-[var(--border)] bg-[var(--tile-bg)] p-2.5"
                      >
                        <div className="font-mono text-xs text-[var(--subtle)]">
                          {m.label}
                        </div>
                        <div className="tabular-nums mt-0.5 font-mono text-sm font-semibold text-[var(--fg)]">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono text-xs text-[var(--muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-4 py-2 text-xs font-medium text-[var(--bg)] transition hover:opacity-90"
                    >
                      <Expand className="h-3.5 w-3.5" />
                      <span>
                        {project.id === 'bike-rental'
                          ? 'Inspect RMSLE & Scenarios'
                          : 'Interactive Flow'}
                      </span>
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="glass-surface inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs text-[var(--fg)] transition hover:border-[var(--border-strong)]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="glass-surface inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs text-[var(--fg)] transition hover:border-[var(--border-strong)]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Source</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
