import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code2, Eye, X, Layers } from 'lucide-react';
import { SectionHeader, TiltCard } from './MotionPrimitives';
import { VIEWPORT_CONFIG } from './motionConfig';
import './Projects.css';
import projectImage1 from '../assets/Project 1.jpeg';
import projectImage2 from '../assets/project 2.jpeg';
import projectImage3 from '../assets/Project 3.jpeg';

const PROJECTS_DATA = [
  {
    id: 1,
    title: 'Messato - a Food Delivery App',
    category: 'fullstack',
    description:
      'A comprehensive cloud intelligence dashboard offering real-time system monitoring, user behavior telemetry, and granular billing logs.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Chart.js', 'WebSockets'],
    gradColor: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)',
    image: projectImage1,
    demoLink: 'https://example.com',
    codeLink: 'https://github.com/example',
  },
  {
    id: 2,
    title: 'Aether Cryptography Hub',
    category: 'frontend',
    description:
      'An interactive Web3 tracker showing live token price valuations, historic ledger records, and secure cryptographic seed encryptions.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind', 'Three.js'],
    gradColor: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
    image: projectImage2,
    demoLink: 'https://example.com',
    codeLink: 'https://github.com/example',
  },
  {
    id: 3,
    title: 'VibeChat Messaging App',
    category: 'fullstack',
    description:
      'Ultra-low latency socket communication server supporting end-to-end user encryption, media shares, and interactive status boards.',
    technologies: ['React', 'Express.js', 'Socket.io', 'Redis', 'Postgres'],
    gradColor: 'linear-gradient(135deg, #ec4899 0%, #06b6d4 100%)',
    image: projectImage3,
    demoLink: 'https://example.com',
    codeLink: 'https://github.com/example',
  },
];

const CATEGORIES = ['all', ...new Set(PROJECTS_DATA.map((p) => p.category))];

const formatCategoryLabel = (cat) =>
  cat === 'fullstack' ? 'Full Stack' : cat.charAt(0).toUpperCase() + cat.slice(1);

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <SectionHeader
          eyebrow="Recent Creations"
          title="My Projects"
          subtitle="Selected full-stack and frontend builds crafted with clean engineering and fluid user interfaces."
        />

        {/* Animated Category Filter */}
        <motion.div
          className="projects-filter glass-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.5 }}
        >
          {CATEGORIES.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                className={`filter-btn ${isActive ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className="filter-active-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="filter-label">{formatCategoryLabel(cat)}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 16 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard
                  className="project-card glass-card"
                  maxTilt={5}
                  glareColor="rgba(6, 182, 212, 0.16)"
                >
                  {/* Card Visual Banner */}
                  <div className="project-banner" style={{ background: project.gradColor }}>
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="project-image"
                      loading="lazy"
                    />
                    <div className="banner-overlay" aria-hidden="true" />
                    <span className="project-category-badge">
                      {formatCategoryLabel(project.category)}
                    </span>
                    <button
                      type="button"
                      className="quick-view-btn"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Preview ${project.title}`}
                    >
                      <Eye size={16} />
                      <span>Preview</span>
                    </button>
                  </div>

                  {/* Card Details */}
                  <div className="project-details">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>

                    <div className="project-tech-tags">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      <a
                        href={project.demoLink}
                        className="proj-link demo-btn"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={15} className="link-icon" />
                      </a>
                      <a
                        href={project.codeLink}
                        className="proj-link code-btn"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>Source Code</span>
                        <Code2 size={15} className="link-icon" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Quick Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="project-modal glass-card"
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
              >
                <X size={20} />
              </button>

              <div className="modal-banner" style={{ background: selectedProject.gradColor }}>
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="modal-image"
                />
                <span className="project-category-badge">
                  <Layers size={12} />
                  <span>{formatCategoryLabel(selectedProject.category)}</span>
                </span>
              </div>

              <div className="modal-body">
                <h3>{selectedProject.title}</h3>
                <p>{selectedProject.description}</p>

                <div className="modal-tech-wrap">
                  <span className="modal-tech-label">Tech Stack</span>
                  <div className="project-tech-tags">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-links">
                  <a
                    href={selectedProject.demoLink}
                    className="proj-link demo-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={15} />
                  </a>
                  <a
                    href={selectedProject.codeLink}
                    className="proj-link code-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>Source Code</span>
                    <Code2 size={15} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
