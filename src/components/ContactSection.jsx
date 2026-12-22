import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

// Optional: paste your free Web3Forms access key here to receive direct submissions without opening an email client.
const WEB3FORMS_ACCESS_KEY = '';

export default function ContactSection({ onCopyEmail, emailCopied }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | mailto

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    if (WEB3FORMS_ACCESS_KEY) {
      try {
        setStatus('sending');
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: form.name,
            email: form.email,
            message: form.message,
            subject: `Portfolio Inquiry from ${form.name}`,
          }),
        });
        if (res.ok) {
          setStatus('sent');
          setForm({ name: '', email: '', message: '' });
          return;
        }
      } catch {
        // Fall through to mailto fallback
      }
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('mailto');
  };

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-24 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="glass-surface relative overflow-hidden rounded-[2rem] p-7 sm:p-12"
      >
        {/* Subtle top radial accent falloff */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-44 opacity-30"
          style={{
            background:
              'radial-gradient(600px circle at 50% 0%, rgba(56, 189, 248, 0.22), transparent 70%)',
          }}
        />

        <div className="relative grid gap-10 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                05 // Get In Touch
              </span>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-[var(--fg)] sm:text-5xl">
                Let&apos;s build something{' '}
                <span className="font-serif italic font-normal text-[var(--muted)]">
                  reliable.
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                Reach out for Software Development Engineer opportunities, ML/NLP collaborations, or project inquiries. Direct email and profiles below.
              </p>

              {/* Quick Copy Email & Resume */}
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition hover:opacity-90"
                >
                  {emailCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  <span>{emailCopied ? 'Email Copied!' : PROFILE.email}</span>
                </button>

                <a
                  href={PROFILE.resumePdf}
                  download="Rishabh_Singh_Resume.pdf"
                  className="glass-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition hover:border-[var(--border-strong)]"
                >
                  <Download className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-[var(--fg)] transition hover:border-[var(--border-strong)]"
              >
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                Email
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-[var(--fg)] transition hover:border-[var(--border-strong)]"
              >
                <Github className="h-3.5 w-3.5 text-[var(--accent)]" />
                GitHub
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glass-surface inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-[var(--fg)] transition hover:border-[var(--border-strong)]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[var(--accent)]" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right Column Form */}
          <form onSubmit={handleSubmit} className="min-w-0 space-y-4 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-[var(--muted)]"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full rounded-2xl border border-[var(--border)] bg-black/20 px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] focus:border-[var(--accent)] focus:outline-none dark:bg-white/[0.03]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-[var(--muted)]"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-2xl border border-[var(--border)] bg-black/20 px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] focus:border-[var(--accent)] focus:outline-none dark:bg-white/[0.03]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-msg"
                className="mb-1.5 block font-mono text-xs text-[var(--muted)]"
              >
                Message
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the role, project, or collaboration..."
                className="w-full resize-none rounded-2xl border border-[var(--border)] bg-black/20 px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] focus:border-[var(--accent)] focus:outline-none dark:bg-white/[0.03]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-sheen inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90 disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
              </button>

              {status === 'sent' && (
                <span className="font-mono text-xs text-emerald-400">
                  Message delivered. Thank you!
                </span>
              )}
              {status === 'mailto' && (
                <span className="font-mono text-xs text-[var(--muted)]">
                  Opened your mail app — or click the email pill to copy directly.
                </span>
              )}
            </div>
          </form>
        </div>
      </motion.div>

      <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 font-mono text-xs text-[var(--subtle)] sm:flex-row">
        <span>© {new Date().getFullYear()} Rishabh Singh · {PROFILE.location}</span>
        <span>Press Ctrl+K anywhere to navigate</span>
      </footer>
    </section>
  );
}
