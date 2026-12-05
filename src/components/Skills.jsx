import { motion } from 'framer-motion';
import { Layout, Server, Wrench } from 'lucide-react';
import { SectionHeader, TiltCard, AnimatedCounter } from './MotionPrimitives';
import { VIEWPORT_CONFIG } from './motionConfig';
import './Skills.css';

const SKILLS_DATA = [
  {
    category: 'Frontend Core',
    Icon: Layout,
    accent: 'cyan',
    skills: [
      { name: 'React / Next.js', level: 90, color: 'var(--accent-cyan)' },
      { name: 'JavaScript / ES6+', level: 85, color: 'var(--accent-purple)' },
      { name: 'HTML5 / CSS3 / Sass', level: 95, color: 'var(--accent-pink)' },
      { name: 'Redux / Context API', level: 80, color: 'var(--accent-cyan)' },
    ],
  },
  {
    category: 'Backend & Databases',
    Icon: Server,
    accent: 'purple',
    skills: [
      { name: 'Node.js / Express', level: 85, color: 'var(--accent-purple)' },
      { name: 'MongoDB / Mongoose', level: 80, color: 'var(--accent-cyan)' },
      { name: 'SQL / PostgreSQL', level: 75, color: 'var(--accent-pink)' },
      { name: 'GraphQL / REST APIs', level: 80, color: 'var(--accent-purple)' },
    ],
  },
  {
    category: 'Tools & Cloud',
    Icon: Wrench,
    accent: 'pink',
    skills: [
      { name: 'Git & GitHub Workflow', level: 90, color: 'var(--accent-pink)' },
      { name: 'Docker / Containers', level: 70, color: 'var(--accent-purple)' },
      { name: 'AWS Services (S3, EC2)', level: 75, color: 'var(--accent-cyan)' },
      { name: 'Figma (UI/UX Design)', level: 80, color: 'var(--accent-pink)' },
    ],
  },
];

const TECH_STACK_PILLS = [
  'React 19',
  'Next.js',
  'TypeScript',
  'JavaScript ES6+',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'GraphQL',
  'REST APIs',
  'Framer Motion',
  'Tailwind CSS',
  'Docker',
  'AWS',
  'Git & GitHub',
  'Figma',
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <SectionHeader
          eyebrow="My Expertise"
          title="Technical Skills"
          subtitle="A well-rounded full-stack toolkit built for scalable architecture, clean APIs, and responsive UI craft."
        />

        <div className="skills-grid">
          {SKILLS_DATA.map((categoryCard, idx) => {
            const CategoryIcon = categoryCard.Icon;
            return (
              <motion.div
                key={categoryCard.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard
                  className="skills-card glass-card"
                  maxTilt={5}
                  glareColor="rgba(139, 92, 246, 0.14)"
                >
                  <div className="category-header">
                    <span className={`category-icon-box accent-${categoryCard.accent}`}>
                      <CategoryIcon size={20} />
                    </span>
                    <h3 className="category-title">{categoryCard.category}</h3>
                  </div>

                  <div className="skills-list">
                    {categoryCard.skills.map((skill, sIdx) => (
                      <div key={skill.name} className="skill-item">
                        <div className="skill-info">
                          <span className="skill-name">{skill.name}</span>
                          <span className="skill-level">
                            <AnimatedCounter value={skill.level} suffix="%" duration={1.1} />
                          </span>
                        </div>
                        <div className="skill-bar-container">
                          <motion.div
                            className="skill-bar-fill"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{
                              duration: 1.05,
                              delay: idx * 0.08 + sIdx * 0.07,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              background: skill.color,
                              boxShadow: `0 0 12px ${skill.color}`,
                            }}
                          >
                            <span className="skill-bar-shimmer" aria-hidden="true" />
                          </motion.div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Continuous Tech Stack Marquee */}
        <motion.div
          className="tech-marquee-wrapper"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, delay: 0.2 }}
          aria-label="Core technologies"
        >
          <div className="tech-marquee-track">
            {[...TECH_STACK_PILLS, ...TECH_STACK_PILLS].map((tech, i) => (
              <span key={`${tech}-${i}`} className="marquee-pill glass-card">
                <span className="marquee-dot" aria-hidden="true" />
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
