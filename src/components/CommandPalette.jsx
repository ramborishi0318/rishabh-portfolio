import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  ExternalLink,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

export default function CommandPalette({
  open,
  onClose,
  isDark,
  onToggleTheme,
  onCopyEmail,
  onOpenProject,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
        else onClose('open');
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const commands = useMemo(
    () => [
      {
        group: 'Navigation',
        label: 'Jump to Featured Work',
        hint: '#projects',
        action: () => {
          document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Jump to Research & Education',
        hint: '#research',
        action: () => {
          document.querySelector('#research')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Jump to Technical Skills',
        hint: '#skills',
        action: () => {
          document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Jump to 10-Certification Vault',
        hint: '#certifications',
        action: () => {
          document.querySelector('#certifications')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        group: 'Navigation',
        label: 'Jump to Contact',
        hint: '#contact',
        action: () => {
          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      ...PROJECTS.map((p) => ({
        group: 'Project Deep Dives',
        label: `Inspect ${p.title}`,
        hint: p.category,
        action: () => {
          onClose();
          onOpenProject(p);
        },
      })),
      {
        group: 'Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: Copy,
        action: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        group: 'Actions',
        label: 'Download Resume (PDF)',
        hint: 'Rishabh_Singh_Resume.pdf',
        icon: Download,
        action: () => {
          const a = document.createElement('a');
          a.href = PROFILE.resumePdf;
          a.download = 'Rishabh_Singh_Resume.pdf';
          a.click();
          onClose();
        },
      },
      {
        group: 'Actions',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: isDark ? Sun : Moon,
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        group: 'External',
        label: 'Open GitHub Profile',
        hint: 'github.com/ramborishi0318',
        icon: ExternalLink,
        action: () => {
          window.open(PROFILE.github, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        group: 'External',
        label: 'Open LinkedIn Profile',
        hint: 'linkedin.com/in/rishabh-singh',
        icon: ExternalLink,
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        group: 'External',
        label: 'Open IEEE Xplore Paper (AIMV 2025)',
        hint: 'ieeexplore.ieee.org',
        icon: ExternalLink,
        action: () => {
          window.open(PROFILE.ieee, '_blank', 'noreferrer');
          onClose();
        },
      },
    ],
    [isDark, onClose, onCopyEmail, onOpenProject, onToggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onClose()}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--muted)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or section..."
                className="w-full bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--subtle)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onClose()}
                aria-label="Close command palette"
                className="rounded-md p-1 text-[var(--muted)] hover:text-[var(--fg)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-[var(--muted)]">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon || ArrowRight;
                  return (
                    <button
                      key={`${item.group}-${item.label}`}
                      type="button"
                      onClick={item.action}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition hover:bg-[var(--accent-soft)]"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-[var(--accent)]" />
                        <div>
                          <div className="text-sm font-medium text-[var(--fg)]">
                            {item.label}
                          </div>
                          <div className="font-mono text-[11px] text-[var(--subtle)]">
                            {item.group}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
