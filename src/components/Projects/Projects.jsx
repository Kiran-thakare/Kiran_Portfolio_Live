import React, { useState, useEffect, useRef } from 'react';
import {
  ExternalLink, ShieldAlert, Sparkles, CheckCircle2, Layers, X,
  FileCode, ChevronRight, Eye, Database, Server, Layout, Terminal, Code2, Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalProjects, professionalProject, projectCategories } from '../../data/projectsData';
import { GithubIcon } from '../common/SocialIcons';
import './Projects.css';

// Compact Project Card (4 per row on desktop)
function CompactProjectCard({ project, onOpen }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="compact-project-card"
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(project)}
    >
      <div className="card-thumb-wrapper">
        <img src={project.image} alt={project.title} className="card-thumb-img" loading="lazy" />
        <div className="card-hover-scrim">
          <span className="scrim-view-tag">
            <Eye size={14} />
            <span>View Details</span>
          </span>
        </div>
      </div>
      <div className="card-content-body">
        <h3 className="card-title" title={project.title}>
          {project.shortTitle || project.title}
        </h3>
        <p className="card-tech-text">
          {project.shortTech || project.technologies.slice(0, 3).join(' • ')}
        </p>
        <div className="card-action-bar">
          <span className="card-action-tag">{'{ VIEW DETAILS }'}</span>
          <ChevronRight size={14} className="card-chevron" />
        </div>
      </div>
    </motion.div>
  );
}

// ====================================================================
// PREMIUM PROJECT DETAIL MODAL — compact, modern, with GitHub link
// ====================================================================
function FullProjectModal({ project, onClose }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = 0;
        scrollRef.current.focus({ preventScroll: true });
      }
    });

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <motion.div
      className="pm-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      data-lenis-prevent="true"
    >
      <motion.div
        className="pm-dialog"
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent="true"
      >
        {/* ── Header bar ─────────────────────────────── */}
        <div className="pm-header">
          <div className="pm-traffic">
            <span className="pm-dot pm-dot-r" />
            <span className="pm-dot pm-dot-y" />
            <span className="pm-dot pm-dot-g" />
          </div>
          <span className="pm-header-tag">
            <Terminal size={11} />
            <span>{project.title.toLowerCase().replace(/\s+/g, '_')}.json</span>
          </span>
          <button className="pm-close" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        {/* ── Scrollable body ────────────────────────── */}
        <div className="pm-body" ref={scrollRef} tabIndex={-1} data-lenis-prevent="true">

          {/* Project image */}
          {project.image && (
            <div className="pm-img-wrap">
              <img src={project.image} alt={project.title} className="pm-img" />
            </div>
          )}

          {/* Title row with GitHub link */}
          <div className="pm-title-row">
            <div className="pm-title-text">
              <h3 className="pm-title">{project.title}</h3>
              {project.shortTech && (
                <span className="pm-subtitle">{project.shortTech}</span>
              )}
            </div>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-github-link"
                title="View on GitHub"
                onClick={(e) => e.stopPropagation()}
              >
                <GithubIcon size={18} />
              </a>
            )}
            {project.isConfidential && (
              <span className="pm-nda-badge" title="Enterprise Proprietary">
                <ShieldAlert size={14} />
              </span>
            )}
          </div>

          {/* Overview */}
          <div className="pm-card">
            <h4 className="pm-card-heading">
              <FileCode size={14} />
              <span>Overview</span>
            </h4>
            <p className="pm-card-text">{project.description}</p>
          </div>

          {/* Tech stack */}
          <div className="pm-card">
            <h4 className="pm-card-heading">
              <Layers size={14} />
              <span>Tech Stack</span>
            </h4>
            <div className="pm-pills">
              {project.technologies.map((tech, i) => (
                <span key={i} className="badge">{tech}</span>
              ))}
            </div>
          </div>

          {/* Features */}
          {project.features && project.features.length > 0 && (
            <div className="pm-card">
              <h4 className="pm-card-heading">
                <CheckCircle2 size={14} />
                <span>Key Features</span>
              </h4>
              <ul className="pm-feat-list">
                {project.features.map((feat, i) => (
                  <li key={i} className="pm-feat-item">
                    <span className="pm-feat-dot" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Contribution */}
          {project.contribution && (
            <div className="pm-card">
              <h4 className="pm-card-heading">
                <Code2 size={14} />
                <span>My Role</span>
              </h4>
              <p className="pm-card-text">{project.contribution}</p>
            </div>
          )}

          {/* Architecture */}
          {project.architecture && (
            <div className="pm-card">
              <h4 className="pm-card-heading">
                <Server size={14} />
                <span>Architecture</span>
              </h4>
              <div className="pm-arch-grid">
                {project.architecture.frontend && (
                  <div className="pm-arch-item">
                    <div className="pm-arch-label"><Layout size={12} /><span>Frontend</span></div>
                    <p className="pm-arch-val">{project.architecture.frontend}</p>
                  </div>
                )}
                {project.architecture.backend && (
                  <div className="pm-arch-item">
                    <div className="pm-arch-label"><Server size={12} /><span>Backend</span></div>
                    <p className="pm-arch-val">{project.architecture.backend}</p>
                  </div>
                )}
                {project.architecture.database && (
                  <div className="pm-arch-item">
                    <div className="pm-arch-label"><Database size={12} /><span>Database</span></div>
                    <p className="pm-arch-val">{project.architecture.database}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Footer actions */}
          <div className="pm-actions">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                <GithubIcon size={15} />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                <ExternalLink size={15} />
                <span>Live Demo</span>
              </a>
            )}
            {project.isConfidential && (
              <div className="pm-nda-notice">
                <ShieldAlert size={13} />
                <span>Protected under NDA — source code unavailable</span>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ====================================================================
// Projects Section
// ====================================================================
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = activeFilter === 'all'
    ? personalProjects
    : personalProjects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Featured Work</span>
          <h2 className="section-title">Projects & Architecture</h2>
          <p className="section-subtitle">
            Compact showcase of full-stack software systems developed with Java, Spring Boot, React, and MySQL.
          </p>
        </div>

        {/* Enterprise Spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="enterprise-compact-banner"
          onClick={() => setSelectedProject(professionalProject)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && setSelectedProject(professionalProject)}
        >
          <div className="enterprise-banner-left">
            <div className="enterprise-badge-pill">
              <Sparkles size={14} />
              <span>Featured Enterprise Experience</span>
            </div>
            <h3 className="enterprise-banner-title">{professionalProject.title}</h3>
            <p className="enterprise-banner-org">{professionalProject.organization} • {professionalProject.role}</p>
            <p className="enterprise-banner-tech">{professionalProject.shortTech}</p>
          </div>
          <div className="enterprise-banner-right">
            <span className="banner-details-btn">
              <span>{'{ VIEW DETAILS }'}</span>
              <ChevronRight size={16} />
            </span>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div className="projects-filter-bar">
          {projectCategories.map((cat) => {
            const isActive = activeFilter === cat.id;
            return (
              <button key={cat.id} onClick={() => setActiveFilter(cat.id)} className={`project-filter-btn ${isActive ? 'active' : ''}`}>
                {isActive && (
                  <motion.div layoutId="activeProjectFilter" className="project-filter-active-bg" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />
                )}
                <span className="project-filter-label">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="projects-four-grid-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="projects-four-grid"
            >
              {filteredProjects.map((project) => (
                <CompactProjectCard key={project.id} project={project} onOpen={setSelectedProject} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <FullProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
