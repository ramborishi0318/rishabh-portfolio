import { useEffect, useState } from 'react';
import { Command, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ isDark, onToggleTheme, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Left Wordmark */}
          <a
            href="#top"
            aria-label="Rishabh Singh home"
            className="glass-surface inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-sm font-semibold tracking-tight transition hover:border-[var(--border-strong)]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[var(--accent)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 19V5h6.5a4 4 0 0 1 0 8H5m6 0 6 6" />
            </svg>
            <span>Rishabh</span>
            <span className="font-mono text-xs font-normal text-[var(--muted)]">.dev</span>
          </a>

          {/* Center Pill Navigation (Desktop) */}
          <nav
            aria-label="Primary"
            className="glass-surface hidden items-center gap-1 rounded-full p-1.5 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-1.5 text-[13px] font-medium text-[var(--muted)] transition hover:bg-[var(--accent-soft)] hover:text-[var(--fg)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              title="Open Command Palette (Ctrl+K)"
              className="glass-surface hidden items-center gap-2 rounded-full px-3 py-2 font-mono text-xs text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:inline-flex"
            >
              <Command className="h-3.5 w-3.5" />
              <span>Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={PROFILE.resumePdf}
              download="Rishabh_Singh_Resume.pdf"
              className="btn-sheen hidden items-center gap-2 rounded-full bg-[var(--fg)] px-4 py-2 text-[13px] font-medium text-[var(--bg)] transition hover:opacity-90 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="glass-surface inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--fg)] md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-center bg-[var(--bg)]/95 px-6 backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="glass-surface flex items-center justify-between rounded-2xl px-5 py-4 text-lg font-medium text-[var(--fg)]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[var(--muted)]">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              className="glass-surface flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 font-mono text-sm text-[var(--fg)]"
            >
              <Command className="h-4 w-4" />
              <span>Open Command Palette</span>
            </button>
            <a
              href={PROFILE.resumePdf}
              download="Rishabh_Singh_Resume.pdf"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--fg)] py-3.5 text-sm font-medium text-[var(--bg)]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
