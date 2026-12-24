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
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    const updateNavState = () => {
      setScrolled(window.scrollY > 36);

      const probeY = window.scrollY + window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveHref('#contact');
        return;
      }

      let current = '';
      for (const item of NAV_LINKS) {
        const el = document.querySelector(item.href);
        if (el && el.offsetTop <= probeY) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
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
            className="glass-surface inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold tracking-tight text-[var(--fg)] transition hover:border-[var(--border-strong)] sm:px-4"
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
              <path d="M5 19V5h6.5a4.5 4.5 0 0 1 0 8H5m6 0 6 6" />
            </svg>
            <span>Rishabh</span>
            <span className="font-mono text-xs font-normal text-[var(--muted)]">.dev</span>
          </a>

          {/* Center Pill Navigation (Desktop / Tablet) */}
          <nav
            aria-label="Primary"
            className="glass-surface hidden shrink-0 items-center gap-0.5 rounded-full p-1.5 md:flex lg:gap-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition lg:px-4 ${
                    isActive
                      ? 'bg-[var(--accent-soft)] text-[var(--fg)] shadow-sm ring-1 ring-[var(--border-strong)]'
                      : 'text-[var(--muted)] hover:bg-[var(--accent-soft)] hover:text-[var(--fg)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              title="Open Command Palette (Ctrl+K)"
              className="glass-surface hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 font-mono text-xs text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--fg)] lg:inline-flex"
            >
              <Command className="h-3.5 w-3.5" />
              <span>Ctrl K</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="glass-surface inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href={PROFILE.resumePdf}
              download="Rishabh_Singh_Resume.pdf"
              className="btn-sheen hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--fg)] px-4 py-2 text-[13px] font-medium text-[var(--bg)] transition hover:opacity-90 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="glass-surface inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--fg)] md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: isDark ? 'rgba(5, 6, 10, 0.96)' : 'rgba(246, 247, 249, 0.96)',
          }}
          className="fixed inset-0 z-40 flex flex-col justify-center px-6 backdrop-blur-2xl md:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item, idx) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`glass-surface flex items-center justify-between rounded-2xl px-5 py-4 text-lg font-medium text-[var(--fg)] ${
                    isActive ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[var(--muted)]">0{idx + 1}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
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
