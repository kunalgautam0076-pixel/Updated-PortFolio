import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ChevronDown, Code2, Layers, Cpu } from 'lucide-react';
import { TiltCard, AnimatedCounter, MagneticWrapper } from './MotionPrimitives';
import { scrollToSection } from './motionConfig';
import profileAvatar from '../assets/profile-avatar.jpg';
import './Hero.css';

const TITLES = [
  'Full-Stack Developer',
  'Creative UI/UX Explorer',
  'Problem Solver',
  'Innovative Programmer',
];

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.12,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const activeTitle = TITLES[currentTitleIndex];

    let delay = isDeleting ? 45 : 90;
    if (!isDeleting && currentText === activeTitle) {
      delay = 1900;
    } else if (isDeleting && currentText === '') {
      delay = 250;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (currentText === activeTitle) {
          setIsDeleting(true);
        } else {
          setCurrentText(activeTitle.substring(0, currentText.length + 1));
        }
      } else {
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % TITLES.length);
        } else {
          setCurrentText(activeTitle.substring(0, currentText.length - 1));
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIndex]);

  const handleScrollToSection = (selector) => {
    scrollToSection(selector);
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Left Info Column */}
        <motion.div
          className="hero-info"
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="badge-wrapper" variants={heroItemVariants}>
            <span className="hero-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>Available for Projects</span>
              <Sparkles size={14} className="badge-sparkle" />
            </span>
          </motion.div>

          <motion.h1 className="hero-headline" variants={heroItemVariants}>
            Hi, I am <br />
            <span className="text-gradient">Kunal Gautam</span>
          </motion.h1>

          <motion.h2 className="hero-subheadline" variants={heroItemVariants}>
            <span>I am a</span>
            <span className="typing-wrap">
              <span className="typing-text">{currentText}</span>
              <span className="typing-cursor" aria-hidden="true">|</span>
            </span>
          </motion.h2>

          <motion.p className="hero-description" variants={heroItemVariants}>
            Crafting elegant, high-performance, and scalable web applications. Focused on
            user-centric architecture, clean code, and fluid interactive experiences.
          </motion.p>

          <motion.div className="hero-actions" variants={heroItemVariants}>
            <MagneticWrapper>
              <button
                className="btn btn-primary"
                onClick={() => handleScrollToSection('#projects')}
              >
                <span>View Projects</span>
                <ArrowRight size={18} className="btn-icon" />
              </button>
            </MagneticWrapper>

            <MagneticWrapper>
              <button
                className="btn btn-outline"
                onClick={() => handleScrollToSection('#contact')}
              >
                <span>Let&apos;s Connect</span>
              </button>
            </MagneticWrapper>
          </motion.div>

          <motion.div className="hero-highlights" variants={heroItemVariants}>
            <div className="highlight-pill">
              <Code2 size={15} />
              <span>React &amp; Next.js</span>
            </div>
            <div className="highlight-pill">
              <Layers size={15} />
              <span>MERN Stack</span>
            </div>
            <div className="highlight-pill">
              <Cpu size={15} />
              <span>Cloud &amp; UI Systems</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Visual Column (Interactive 3D Developer Card) */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="visual-card-wrapper">
            <TiltCard
              className="visual-card-glass glass-card"
              maxTilt={8}
              glareColor="rgba(139, 92, 246, 0.2)"
            >
              <div className="card-header">
                <div className="window-dots" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="window-title">Kunal_c.exe</span>
              </div>

              <div className="card-avatar-container">
                <div className="avatar-glowing-ring animate-morph" aria-hidden="true"></div>
                <div className="avatar-content">
                  <img
                    src={profileAvatar}
                    alt="Kunal Gautam"
                    className="avatar-image"
                  />
                </div>
              </div>

              <div className="card-info">
                <h3>KUNAL GAUTAM</h3>
                <p>Full-Stack Developer</p>
                <div className="card-stats">
                  <div className="stat-item">
                    <span className="stat-val">
                      <AnimatedCounter value={3} suffix="+" />
                    </span>
                    <span className="stat-lbl">Years Exp.</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-val">
                      <AnimatedCounter value={25} suffix="+" />
                    </span>
                    <span className="stat-lbl">Projects</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-val">
                      <AnimatedCounter value={99} suffix="%" />
                    </span>
                    <span className="stat-lbl">Success</span>
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Glowing Decorative Orbits */}
            <div className="orbit orbit-1" aria-hidden="true"></div>
            <div className="orbit orbit-2" aria-hidden="true"></div>
            <div className="orbit orbit-3" aria-hidden="true"></div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        className="scroll-cue"
        onClick={() => handleScrollToSection('#about')}
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 7, 0] }}
        transition={{
          opacity: { delay: 1.1, duration: 0.5 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        <span className="scroll-cue-text">Scroll</span>
        <ChevronDown size={18} />
      </motion.button>
    </section>
  );
};

export default Hero;
