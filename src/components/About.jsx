import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, Award, MapPin, Mail, Check, Copy } from 'lucide-react';
import { SectionHeader, TiltCard } from './MotionPrimitives';
import { VIEWPORT_CONFIG } from './motionConfig';
import './About.css';

const TAB_DATA = {
  experience: [
    {
      role: 'Full-Stack Developer',
      company: 'TARS TECHNOLOGY PVT.LTD',
      duration: '2025 - 2026',
      description:
        'Architecting high-scale React web applications. Collaborating with cross-functional product and design teams to deliver slick user interfaces, state management systems, and microservices.',
    },
    {
      role: 'MERN Stack Developer',
      company: 'DEALINTRA TECH PVT.LTD',
      duration: '2022 - 2024',
      description:
        'Built responsive web platforms using React, Node.js, and advanced CSS frameworks. Optimized client-side assets reducing load times by 40% and improved search ranking metrics.',
    },
    {
      role: 'Junior Frontend Developer',
      company: 'CodeCraft Labs',
      duration: '2021 - 2022',
      description:
        'Developed semantic user interfaces and reusable React components. Learned best practices in testing, state management, and modern CSS methodologies.',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Technology in Computer Science & Engineering',
      institution: 'S.B Jain Institute Of Technology, Management & Research',
      duration: '2022 - 2026',
      description:
        'Specialized in Software Engineering, Database Systems, and Web Technologies. Graduated with Honors and led the Web Development Club.',
    },
    {
      degree: '12th Grade - Science',
      institution: 'C.P & Berar Junior College',
      duration: '2022',
      description: '66% — Grade A.',
    },
    {
      degree: '10th Grade',
      institution: 'AngelKids Convent',
      duration: '2020',
      description: '81% — Grade A.',
    },
  ],
  certifications: [
    {
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services (AWS)',
      year: '2025',
      description:
        'Validates expertise in designing and deploying scalable, highly available, and fault-tolerant systems on AWS.',
    },
    {
      name: 'Advanced React & Web Architecture',
      issuer: 'Frontend Masters',
      year: '2024',
      description:
        'Deep dive into advanced rendering patterns, state management, performance profiling, and rendering optimization.',
    },
    {
      name: 'UI/UX Design Masterclass',
      issuer: 'Interaction Design Foundation',
      year: '2023',
      description:
        'Mastery in design systems, accessibility guidelines (WCAG), user testing, prototyping, and layout principles.',
    },
  ],
};

const TABS = [
  { id: 'experience', label: 'Experience', Icon: Briefcase },
  { id: 'education', label: 'Education', Icon: GraduationCap },
  { id: 'certifications', label: 'Certifications', Icon: Award },
];

const About = () => {
  const [activeTab, setActiveTab] = useState('experience');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('kunalgautam0076@email.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <section id="about" className="about-section">
      <div className="container">
        <SectionHeader
          eyebrow="Get To Know Me"
          title="About Me"
          subtitle="Combining engineering precision with thoughtful design to create fast, memorable digital products."
        />

        <div className="about-grid">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard
              className="about-narrative glass-card"
              maxTilt={4}
              glareColor="rgba(6, 182, 212, 0.12)"
            >
              <h3 className="narrative-heading">
                Creating Digital Magic Through <br />
                <span className="text-gradient">Design &amp; Code</span>
              </h3>
              <p className="narrative-text">
                Hello everyone, I&apos;m Kunal Gautam, a passionate full-stack developer who loves
                building modern, scalable, and interactive web applications.
              </p>
              <p className="narrative-text">
                My design philosophy is rooted in clean grids, glassmorphism aesthetics, fluid
                motion, and micro-interactions. I believe a website is a digital ecosystem that
                should feel alive, responsive, and intuitive.
              </p>
              <p className="narrative-text">
                When I&apos;m not coding, I experiment with generative canvas art, contribute to
                open-source developer toolkits, or explore advanced UI layouts and design systems.
              </p>

              <div className="personal-details">
                <div className="detail-item">
                  <span className="detail-label">
                    <MapPin size={13} />
                    <span>Location</span>
                  </span>
                  <span className="detail-val">Nagpur, India</span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">
                    <Mail size={13} />
                    <span>Email</span>
                  </span>
                  <button
                    type="button"
                    className="detail-copy-btn"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                  >
                    <span className="detail-val">kunalgautam0076@email.com</span>
                    {copiedEmail ? (
                      <Check size={14} className="copy-ok" />
                    ) : (
                      <Copy size={14} className="copy-icon" />
                    )}
                  </button>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Freelance</span>
                  <span className="detail-val text-glow-green">Available</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Right Tabs Column */}
          <motion.div
            className="about-tabs-container"
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Tabs Header */}
            <div className="tabs-header glass-card" role="tablist" aria-label="Background">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                const TabIcon = tab.Icon;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    className={`tab-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="aboutTabIndicator"
                        className="tab-active-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="tab-btn-inner">
                      <TabIcon size={16} />
                      <span>{tab.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tabs Content */}
            <div className="tabs-content glass-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  className="timeline"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {TAB_DATA[activeTab].map((item, idx) => (
                    <motion.div
                      key={`${activeTab}-${idx}`}
                      className="timeline-item"
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: idx * 0.08,
                        duration: 0.38,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <div className="timeline-dot"></div>
                      <span className="timeline-duration">{item.duration || item.year}</span>
                      <h4 className="timeline-title">
                        {item.role || item.degree || item.name}
                      </h4>
                      <h5 className="timeline-subtitle">
                        {item.company || item.institution || item.issuer}
                      </h5>
                      <p className="timeline-desc">{item.description}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
