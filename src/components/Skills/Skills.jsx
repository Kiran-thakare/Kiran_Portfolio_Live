import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Coffee, Server, Layers, LayoutGrid, Zap, ShieldCheck, Network,
  DatabaseBackup, Cable, Atom, FileCode, Globe, Palette, RefreshCw,
  Code2, Database, HardDrive, GitBranch, PackageCheck, ChevronRight,
  ArrowDown
} from 'lucide-react';
import { GithubIcon } from '../common/SocialIcons';
import { skillsData, skillCategories } from '../../data/skillsData';
import './Skills.css';

const iconMap = {
  Coffee, Server, Layers, LayoutGrid, Zap, ShieldCheck, Network,
  DatabaseBackup, Cable, Atom, FileCode, Globe, Palette, RefreshCw,
  Code2, Database, HardDrive, GitBranch, Github: GithubIcon, PackageCheck
};

// 1. Java Special Hover Content
function JavaSpecialInteractive() {
  const keywords = ['class', 'interface', 'List', 'Map', 'Stream', 'Thread', 'Lambda', 'Optional'];
  return (
    <div className="special-java-container">
      <div className="special-java-grid">
        {keywords.map((kw) => (
          <span key={kw} className="java-keyword-tag">
            <code>{kw}</code>
          </span>
        ))}
      </div>
    </div>
  );
}

// 2. Spring MVC Special Hover Content (Architecture Pipeline)
function SpringMvcSpecialInteractive() {
  const steps = [
    { label: '@Controller / Request', color: '#6366f1' },
    { label: '@Service Business Logic', color: '#06b6d4' },
    { label: 'REST API / Response', color: '#10b981' }
  ];

  return (
    <div className="special-spring-pipeline">
      {steps.map((step, idx) => (
        <React.Fragment key={idx}>
          <div className="pipeline-node" style={{ borderColor: `${step.color}40`, background: `${step.color}15` }}>
            <span className="pipeline-dot" style={{ background: step.color }} />
            <span className="pipeline-text" style={{ color: step.color }}>{step.label}</span>
          </div>
          {idx < steps.length - 1 && (
            <div className="pipeline-arrow-down">
              <ArrowDown size={14} color="var(--accent-secondary)" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// 3. React Special Hover Content
function ReactSpecialInteractive() {
  const reactFeatures = ['Components', 'Hooks', 'State & Props', 'API Integration', 'Virtual DOM'];
  return (
    <div className="special-react-container">
      <div className="react-atom-ring animate-spin-slow" aria-hidden="true" />
      <div className="react-features-list">
        {reactFeatures.map((feat) => (
          <span key={feat} className="react-feature-pill">
            {feat}
          </span>
        ))}
      </div>
    </div>
  );
}

// 4. MySQL Special Hover Content
function MysqlSpecialInteractive() {
  const rows = [
    { id: '101', name: 'Kiran T.', role: 'Java Dev' },
    { id: '102', name: 'NJ Group', role: 'Enterprise' }
  ];

  return (
    <div className="special-mysql-table">
      <div className="mysql-table-header">
        <span>TABLE: USERS</span>
      </div>
      <table className="mini-db-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>ROLE</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.name}</td>
              <td>{row.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Framer Motion Card Animation Variants
const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 320,
      damping: 24
    }
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.15 }
  }
};

// Interactive Skill Card with Mouse-Tracking Radial Gradient
function SkillCard({ skill }) {
  const cardRef = useRef(null);
  const [gradient, setGradient] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = iconMap[skill.iconName] || Code2;

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGradient(`radial-gradient(circle at ${x}% ${y}%, rgba(99,102,241,0.18) 0%, transparent 65%)`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setGradient('');
    setIsHovered(false);
  }, []);

  const isJava = skill.name === 'Core Java';
  const isSpringMvc = skill.name === 'Spring MVC' || skill.name === 'Spring Framework' || skill.name === 'Spring Boot';
  const isReact = skill.name === 'React';
  const isMysql = skill.name === 'MySQL';

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      className={`skill-card ${isHovered ? 'skill-card-active' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ background: gradient || undefined }}
    >
      {/* Card Top */}
      <div className="skill-card-top">
        <div className="skill-icon-wrapper">
          <IconComponent size={22} />
        </div>
        <div className="skill-card-header-badge">
          <span className="skill-badge-text">{`{ ${skill.name} }`}</span>
        </div>
      </div>

      <h3 className="skill-name">{skill.name}</h3>
      <p className="skill-desc">{skill.description}</p>

      {/* Interactive Micro-view or Topic Chips */}
      <div className="skill-interactive-box">
        {isJava && <JavaSpecialInteractive />}
        {isSpringMvc && <SpringMvcSpecialInteractive />}
        {isReact && <ReactSpecialInteractive />}
        {isMysql && <MysqlSpecialInteractive />}

        {!isJava && !isSpringMvc && !isReact && !isMysql && skill.detailedTopics && (
          <div className="skill-topics-simple">
            {skill.detailedTopics.slice(0, 4).map((t, idx) => (
              <span key={idx} className="topic-pill">{t}</span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Container Animation Variants for Smooth Grid Transition
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02
    }
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: {
      duration: 0.18,
      ease: 'easeOut'
    }
  }
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const filteredSkills = activeCategory === 'all'
    ? skillsData
    : skillsData.filter(skill => skill.category === activeCategory);

  const handleCategoryChange = (catId) => {
    if (catId === activeCategory || isTransitioning) return;
    setIsTransitioning(true);
    setActiveCategory(catId);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 250);
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Technical Proficiency</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Enterprise backend architecture, Spring ecosystem microservices, responsive React web apps, and relational databases.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-tabs-container">
          {skillCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`skill-tab-btn ${isActive ? 'active' : ''}`}
                aria-pressed={isActive}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className="skill-tab-active-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  />
                )}
                <span className="skill-tab-label">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Stable Grid Wrapper */}
        <div className="skills-grid-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="skills-grid"
            >
              {filteredSkills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
