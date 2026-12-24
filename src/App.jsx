import { useCallback, useEffect, useState } from 'react';
import CommandPalette from './components/CommandPalette';
import ContactSection from './components/ContactSection';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ParticleField from './components/ParticleField';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import ResearchSection from './components/ResearchSection';
import SkillsAndCerts from './components/SkillsAndCerts';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [isDark]);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2400);
  }, []);

  const handlePaletteToggle = useCallback((mode) => {
    if (mode === 'open') setPaletteOpen(true);
    else setPaletteOpen(false);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)] bg-architectural-grid text-[var(--fg)] transition-colors duration-300">
      {/* Grain + Interactive Particle Backdrop */}
      <div className="grain-overlay" aria-hidden="true" />
      <ParticleField isDark={isDark} />

      {/* Architectural vertical edge guide lines (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 z-0 hidden w-full max-w-7xl -translate-x-1/2 border-x border-[var(--grid-line)] xl:block"
      />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((v) => !v)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <Hero
          isDark={isDark}
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />
        <ProjectsSection
          isDark={isDark}
          onSelectProject={(project) => setSelectedProject(project)}
        />
        <ResearchSection />
        <SkillsAndCerts />
        <ContactSection
          onCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={handlePaletteToggle}
        isDark={isDark}
        onToggleTheme={() => setIsDark((v) => !v)}
        onCopyEmail={handleCopyEmail}
        onOpenProject={(p) => setSelectedProject(p)}
      />

      {/* Toast Notification */}
      {emailCopied && (
        <div
          role="status"
          className="glass-surface fixed bottom-6 right-6 z-50 rounded-full px-4 py-2.5 font-mono text-xs text-[var(--fg)] shadow-xl"
        >
          Copied <span className="text-[var(--accent)]">{PROFILE.email}</span>
        </div>
      )}
    </div>
  );
}
