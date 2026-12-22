import { motion } from 'framer-motion';
import { ArrowDownRight, Check, Copy, Download, Github, Linkedin } from 'lucide-react';
import BlurText from './BlurText';
import Magnet from './Magnet';
import { HERO_STATS, PROFILE } from '../data/portfolioData';

export default function Hero({ isDark, onCopyEmail, emailCopied }) {
  return (
    <section
      id="top"
      className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-between px-5 pb-10 pt-24 sm:px-8 sm:pt-32"
    >
      <div className="my-auto grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Copy Column */}
        <div className="min-w-0 lg:col-span-6">
          {/* Role Tag */}
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 sm:px-4"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="font-mono text-[10.5px] leading-snug tracking-tight text-[var(--fg)] sm:text-xs">
              {PROFILE.roleTag}
            </span>
          </motion.div>

          {/* Editorial Display Headline */}
          <motion.h1
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-[clamp(1.95rem,4.25vw,3.85rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[var(--fg)] sm:mt-7"
          >
            <span className="block">{PROFILE.headlineTop}</span>
            <span className="block font-serif italic font-normal tracking-[-0.025em] text-[var(--muted)]">
              {PROFILE.headlineAccent}
            </span>
            <span className="block">{PROFILE.headlineBottom}</span>
          </motion.h1>

          {/* Subheadline using React Bits BlurText */}
          <div className="mt-4 max-w-xl sm:mt-6">
            <BlurText
              text={PROFILE.summary}
              trigger="load"
              animateBy="words"
              delay={8}
              stepDuration={0.16}
              distance={8}
              blur={3}
              direction="bottom"
              className="text-[15px] leading-relaxed text-[var(--muted)] sm:text-[17px]"
            />
          </div>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3"
          >
            <Magnet padding={55} magnetStrength={4} maxOffset={9}>
              <a
                href="#projects"
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition hover:opacity-90 sm:px-6 sm:py-3"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </Magnet>

            <a
              href={PROFILE.resumePdf}
              download="Rishabh_Singh_Resume.pdf"
              className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition hover:border-[var(--border-strong)] sm:px-5 sm:py-3"
            >
              <Download className="h-4 w-4 text-[var(--accent)]" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:py-3"
            >
              {emailCopied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{emailCopied ? 'Copied!' : 'Copy Email'}</span>
            </button>
          </motion.div>

          {/* Quiet Social Strip */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--subtle)] sm:mt-7 sm:gap-5"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--fg)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>github.com/ramborishi0318</span>
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[var(--fg)]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </div>

        {/* Right Abstract Folded-Arms Portrait Visual */}
        <motion.div
          initial={{ opacity: 1, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex min-w-0 items-center justify-center lg:col-span-6"
        >
          <div
            className={`relative aspect-square w-full max-w-[340px] overflow-hidden sm:max-w-[430px] lg:max-w-[510px] ${
              isDark
                ? 'rounded-3xl'
                : 'rounded-3xl border border-slate-900/10 bg-[#05060a] shadow-2xl'
            }`}
          >
            <img
              src="/hero-visual.jpg"
              alt="Rishabh Singh — Stylized abstract obsidian portrait with folded arms"
              className="h-full w-full object-cover object-top"
              style={
                isDark
                  ? {
                      maskImage:
                        'radial-gradient(ellipse 78% 82% at 50% 46%, black 60%, transparent 94%)',
                      WebkitMaskImage:
                        'radial-gradient(ellipse 78% 82% at 50% 46%, black 60%, transparent 94%)',
                    }
                  : undefined
              }
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom Telemetry Strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 grid gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-3"
      >
        {HERO_STATS.map((stat) => (
          <div key={stat.label} className="flex items-baseline justify-between sm:block">
            <div className="flex items-baseline gap-3">
              <span className="tabular-nums font-mono text-xl font-semibold text-[var(--fg)] sm:text-2xl">
                {stat.value}
              </span>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                {stat.label}
              </span>
            </div>
            <p className="mt-1 text-xs text-[var(--muted)]">{stat.detail}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
