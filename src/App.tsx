import Lenis from 'lenis';
import React, { useEffect, useRef, useState } from 'react';
import type { SculptureParameters } from './config/site';
import { siteConfig } from './config/site';
import type { Project } from './content/projects';
import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';

import { SculptureScene } from './components/scene/SculptureScene';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExperimentsSection } from './components/sections/ExperimentsSection';
import { Footer } from './components/sections/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { SelectedWorkSection } from './components/sections/SelectedWorkSection';
import { Navbar } from './components/ui/Navbar';
import { ProjectModal } from './components/ui/ProjectModal';

export const AppContent: React.FC = () => {
  // Sculpture real-time parameters
  const [parameters, setParameters] = useState<SculptureParameters>(
    siteConfig.sculpturePresets.ethereal
  );

  // Normalized scroll progression (0: Hero, 1: Work, 2: Experiments, 3: About, 4: Contact)
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isExperimentsInView, setIsExperimentsInView] = useState<boolean>(false);

  // Modals state
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const lenisRef = useRef<Lenis | null>(null);

  // Dismiss initial HTML preloader smoothly once React app and scene are mounted
  useEffect(() => {
    const preloader = document.getElementById('app-preloader');
    if (preloader) {
      // Small graceful buffer for first WebGL presentation
      const timer = setTimeout(() => {
        preloader.classList.add('fade-out');
        const removeTimer = setTimeout(() => {
          preloader.remove();
        }, 650);
        return () => clearTimeout(removeTimer);
      }, 350);

      return () => clearTimeout(timer);
    }
  }, []);

  // Initialize Lenis smooth scroll and scroll-tracking
  useEffect(() => {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 0.9,
        anchors: true,
        autoRaf: true,
      });

      lenisRef.current = lenis;

      return () => {
        lenisRef.current = null;
        lenis.destroy();
      };
    }
  }, []);

  // Calculate section-relative progress
  useEffect(() => {
    const sectionIds = ['hero', 'work', 'experiments', 'about', 'contact'];

    const updateScrollProgress = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Find section offsets
      const positions = sectionIds.map((id) => {
        const el = document.getElementById(id);
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        return rect.top + scrollY;
      });

      // Experiments view detection for UI tuning
      const experimentsEl = document.getElementById('experiments');
      if (experimentsEl) {
        const rect = experimentsEl.getBoundingClientRect();
        const inView = rect.top < windowHeight * 0.75 && rect.bottom > windowHeight * 0.25;
        setIsExperimentsInView(inView);
      }

      // Calculate fractional section index
      const targetCenter = scrollY + windowHeight * 0.45;
      
      if (targetCenter <= positions[0]) {
        setScrollProgress(0);
        return;
      }
      if (targetCenter >= positions[positions.length - 1]) {
        setScrollProgress(positions.length - 1);
        return;
      }

      for (let i = 0; i < positions.length - 1; i++) {
        const start = positions[i];
        const end = positions[i + 1];
        if (targetCenter >= start && targetCenter <= end) {
          const ratio = (targetCenter - start) / Math.max(1, end - start);
          setScrollProgress(i + ratio);
          return;
        }
      }
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress, { passive: true });
    updateScrollProgress();

    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
    };
  }, []);

  const handleExploreClick = () => {
    const workEl = document.getElementById('work');
    if (workEl) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(workEl);
      } else {
        workEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-white dark:bg-[#0A0B0E] text-[#1F2226] dark:text-[#F3F4F6] selection:bg-[#E7E8EA] dark:selection:bg-[#2B3240] selection:text-[#1F2226] dark:selection:text-[#F3F4F6] transition-colors duration-200">
      {/* 
        Fixed Three.js Sculpture Scene:
        Positioned behind editorial content, persists across entire scroll journey.
      */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <SculptureScene
          parameters={parameters}
          scrollProgress={scrollProgress}
          isInteractiveMode={isExperimentsInView}
        />
      </div>

      {/* Primary Fixed Navigation */}
      <Navbar />

      {/* Main Page Content */}
      <main className="relative z-10 flex flex-col">
        <HeroSection onExploreClick={handleExploreClick} />
        <SelectedWorkSection onSelectProject={(project) => setSelectedProject(project)} />
        <ExperimentsSection
          parameters={parameters}
          onChangeParameters={(newParams) => setParameters(newParams)}
        />
        <AboutSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Dialogs */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
