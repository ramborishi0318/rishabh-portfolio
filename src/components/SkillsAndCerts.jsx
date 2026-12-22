import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Search, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS, SKILL_GROUPS } from '../data/portfolioData';

const SKILL_DOMAINS = ['All', 'Full-Stack', 'AI & ML', 'Core', 'Cloud & Tools'];
const CERT_DOMAINS = ['All', 'AI & Prompting', 'Full-Stack', 'Cloud & DevOps', 'Data & Strategy'];

export default function SkillsAndCerts() {
  const [skillFilter, setSkillFilter] = useState('All');
  const [certFilter, setCertFilter] = useState('All');
  const [certQuery, setCertQuery] = useState('');

  const visibleSkills = useMemo(() => {
    if (skillFilter === 'All') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.domain === skillFilter);
  }, [skillFilter]);

  const visibleCerts = useMemo(() => {
    return CERTIFICATIONS.filter((cert) => {
      const matchesDomain = certFilter === 'All' || cert.domain === certFilter;
      const q = certQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.id.toLowerCase().includes(q);
      return matchesDomain && matchesQuery;
    });
  }, [certFilter, certQuery]);

  return (
    <>
      {/* Technical Skills Matrix */}
      <section id="skills" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-12 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              03 // Technical Stack
            </span>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-[var(--fg)] sm:text-5xl">
              Tools &amp;{' '}
              <span className="font-serif italic font-normal text-[var(--muted)]">
                engineering matrix
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_DOMAINS.map((domain) => (
              <button
                key={domain}
                type="button"
                onClick={() => setSkillFilter(domain)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                  skillFilter === domain
                    ? 'bg-[var(--fg)] text-[var(--bg)]'
                    : 'glass-surface text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {domain}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((group, idx) => (
            <motion.div
              key={group.category}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="glass-surface rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-medium text-[var(--fg)]">{group.category}</h3>
                <span className="font-mono text-[11px] text-[var(--accent)]">
                  {group.domain}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--border)] bg-black/15 px-3 py-1 font-mono text-xs text-[var(--fg)]/85 dark:bg-white/[0.03]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 10-Certification Vault */}
      <section id="certifications" className="relative z-10 mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 border-t border-[var(--border)] pt-12 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              04 // Verified Credentials
            </span>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-[var(--fg)] sm:text-5xl">
              Certification{' '}
              <span className="font-serif italic font-normal text-[var(--muted)]">
                vault
              </span>
              <span className="ml-3 align-middle font-mono text-sm font-normal text-[var(--muted)]">
                [{visibleCerts.length} / {CERTIFICATIONS.length}]
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="glass-surface flex items-center gap-2 rounded-full px-4 py-2">
              <Search className="h-3.5 w-3.5 text-[var(--muted)]" />
              <input
                type="text"
                value={certQuery}
                onChange={(e) => setCertQuery(e.target.value)}
                placeholder="Search title, issuer, ID..."
                aria-label="Filter certifications"
                className="w-44 bg-transparent text-xs text-[var(--fg)] placeholder:text-[var(--subtle)] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {CERT_DOMAINS.map((domain) => (
            <button
              key={domain}
              type="button"
              onClick={() => setCertFilter(domain)}
              className={`rounded-full px-4 py-1.5 font-mono text-xs transition ${
                certFilter === domain
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'glass-surface text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCerts.map((cert, idx) => (
            <motion.a
              key={cert.id}
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="glass-surface group flex flex-col justify-between rounded-3xl p-5 transition hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--accent)]">
                    <Award className="h-3.5 w-3.5" />
                    {cert.issuer}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    {cert.issued}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-medium leading-snug text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-mono text-[11px] text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                  {cert.id}
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--fg)]">
                  Verify <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </section>
    </>
  );
}
