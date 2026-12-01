import { useState, useMemo } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import GithubSection from './components/GithubSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ResumeModal from './components/ResumeModal';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { NAV_LINKS } from './data/profile';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const sectionIds = useMemo(() => NAV_LINKS.map((l) => l.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-300">
        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          toggleTheme={toggleTheme}
        />

        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <GithubSection />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
