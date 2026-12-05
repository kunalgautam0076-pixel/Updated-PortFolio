import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import { ScrollProgressBar, CursorSpotlight } from './components/MotionPrimitives';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css';

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-wrapper">
        {/* Scroll Progress Indicator */}
        <ScrollProgressBar />

        {/* Interactive Cursor Spotlight (Desktop) */}
        <CursorSpotlight />

        {/* Ambient Gradient Mesh Orbs */}
        <div className="ambient-backdrop" aria-hidden="true">
          <div className="ambient-orb ambient-orb-1" />
          <div className="ambient-orb ambient-orb-2" />
          <div className="ambient-orb ambient-orb-3" />
        </div>

        {/* Dynamic Background Particle Mesh */}
        <ParticleBackground />

        {/* Sticky frosted navigation */}
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        {/* Main Content Layout */}
        <main style={{ position: 'relative', zIndex: 1 }}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
