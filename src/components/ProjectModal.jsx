import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers, Terminal, X } from 'lucide-react';

const DEMAND_SCENARIOS = [
  {
    id: 'peak',
    label: 'Peak Commute (17:00–18:00)',
    conditions: 'Fall · Working Day · Clear · 28–32°C · 40–60% Humidity',
    predicted: '~510+ bikes/hr',
    level: 94,
    note: 'Evening office/campus commute paired with clear weather drives peak rental demand.',
  },
  {
    id: 'moderate',
    label: 'Midday Errands (12:00–14:00)',
    conditions: 'Spring · Working Day · Mist/Cloudy · 18–24°C · 60–70% Humidity',
    predicted: '~215 bikes/hr',
    level: 52,
    note: 'Steady midday short trips below morning/evening rush peaks.',
  },
  {
    id: 'low',
    label: 'Late Night (02:00–04:00)',
    conditions: 'Winter · Holiday · Rain/Snow · 0–8°C · 80–95% Humidity',
    predicted: '~12 bikes/hr',
    level: 8,
    note: 'Night-time inactivity combined with cold, wet weather yields minimal demand.',
  },
];

const BOT_EXCHANGES = [
  {
    user: '/summarize FastAPI timeout handling in React',
    bot: 'Use an explicit Axios timeout (e.g., 120000 ms for long NLP jobs) paired with loading, retry, and empty UI states so chart totals stay synchronized with API responses.',
  },
  {
    user: 'Explain RMSLE vs RMSE for demand forecasting',
    bot: 'RMSLE measures log-scale error: it dampens extreme count spikes and penalizes under-prediction more heavily than over-prediction—ideal for skewed hourly bike rentals.',
  },
];

export default function ProjectModal({ project, onClose }) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [botIdx, setBotIdx] = useState(0);

  useEffect(() => {
    if (!project) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--accent)]">
                  <span>[{project.index}]</span>
                  <span>{project.category}</span>
                  <span className="text-[var(--subtle)]">·</span>
                  <span className="text-[var(--muted)]">{project.period}</span>
                </div>
                <h3
                  id="modal-project-title"
                  className="mt-2 text-2xl font-semibold tracking-tight text-[var(--fg)] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">{project.subtitle}</p>
                {project.role && (
                  <p className="mt-1.5 font-mono text-xs text-[var(--accent)]">
                    {project.role}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="glass-surface inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--muted)] transition hover:text-[var(--fg)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Key Metrics Strip */}
            <div
              className={`mt-5 grid gap-3 ${
                project.metrics.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
              }`}
            >
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--tile-bg)] p-3.5"
                >
                  <div className="font-mono text-xs uppercase tracking-wider text-[var(--subtle)]">
                    {m.label}
                  </div>
                  <div className="tabular-nums mt-1 text-lg font-semibold text-[var(--fg)]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Module per Project */}
            {project.id === 'twittersense-ai' && (
              <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--panel-bg)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                    <Layers className="h-3.5 w-3.5" />
                    System Pipeline &amp; Contract Alignment
                  </span>
                  <span className="font-mono text-xs text-[var(--muted)]">
                    Interactive Overview
                  </span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {project.architecture.map((node, i) => (
                    <div
                      key={node.step}
                      className="rounded-xl border border-[var(--border)] bg-[var(--tile-bg)] p-3.5"
                    >
                      <div className="font-mono text-xs text-[var(--accent)]">
                        0{i + 1} // {node.step}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {project.id === 'bike-rental' && (
              <div className="mt-6 space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--panel-bg)] p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                      Validation RMSLE Benchmark (Lower is Better)
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      80:20 Split · random_state=42
                    </span>
                  </div>
                  <div className="mt-3.5 space-y-2.5">
                    {project.modelBenchmarks.map((model) => {
                      const widthPct = Math.min(100, Math.round((model.rmsle / 0.5) * 100));
                      const isBest = model.name === '4-Model Ensemble';
                      return (
                        <div key={model.name} className="space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-medium text-[var(--fg)]">
                              {model.name}{' '}
                              <span className="ml-1.5 font-mono text-xs text-[var(--accent)]">
                                [{model.tag}]
                              </span>
                            </span>
                            <span className="tabular-nums font-mono text-[var(--muted)]">
                              {model.rmsle.toFixed(4)}
                            </span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--track-bg)]">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${
                                isBest ? 'bg-[var(--accent)]' : 'bg-[var(--subtle)]'
                              }`}
                              style={{ width: `${widthPct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Scenario Switcher */}
                <div className="border-t border-[var(--border)] pt-4">
                  <div className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                    Explore Demand Scenarios (From Report)
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {DEMAND_SCENARIOS.map((sc, i) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setScenarioIdx(i)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                          scenarioIdx === i
                            ? 'bg-[var(--fg)] text-[var(--bg)]'
                            : 'border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]'
                        }`}
                      >
                        {sc.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--tile-bg)] p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {DEMAND_SCENARIOS[scenarioIdx].conditions}
                      </span>
                      <span className="tabular-nums font-mono text-sm font-semibold text-[var(--fg)]">
                        {DEMAND_SCENARIOS[scenarioIdx].predicted}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--muted)]">
                      {DEMAND_SCENARIOS[scenarioIdx].note}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {project.id === 'telegram-chatbot' && (
              <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--panel-bg)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                    <Terminal className="h-3.5 w-3.5" />
                    Interactive Bot Flow Preview
                  </span>
                  <div className="flex gap-1.5">
                    {BOT_EXCHANGES.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setBotIdx(i)}
                        className={`rounded-full px-2.5 py-0.5 font-mono text-xs transition ${
                          botIdx === i
                            ? 'bg-[var(--fg)] text-[var(--bg)]'
                            : 'border border-[var(--border)] text-[var(--muted)]'
                        }`}
                      >
                        Prompt #{i + 1}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-3.5 space-y-2.5 font-mono text-xs">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--tile-bg)] p-3 text-[var(--fg)]">
                    <span className="text-[var(--accent)]">user@telegram:</span>{' '}
                    {BOT_EXCHANGES[botIdx].user}
                  </div>
                  <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] p-3 text-[var(--fg)]">
                    <span className="text-[var(--accent)]">ai-bot (groq):</span>{' '}
                    {BOT_EXCHANGES[botIdx].bot}
                  </div>
                </div>
              </div>
            )}

            {/* Engineering Highlights */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
                Engineering Breakdown
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--fg)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Footer Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition hover:opacity-90"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition hover:border-[var(--border-strong)]"
              >
                <Github className="h-4 w-4" />
                <span>View Source on GitHub</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
