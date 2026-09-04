import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Briefcase, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from '../common/ThemeToggle';
import { siteConfig } from '../../config/siteConfig';
import { downloadResumeFile } from '../../utils/downloadResume';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { LinkedinIcon, GithubIcon } from '../common/SocialIcons';
import profileImg from '/assets/kiran_Profile.JPG';
import './Navbar.css';

const navItems = [
  { id: 'profile', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' }
];

// Profile click popup card
function ProfileModal({ isOpen, onClose }) {
  const modalRef = useRef(null);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    setTimeout(() => {
      if (modalRef.current) {
        modalRef.current.scrollTop = 0;
        modalRef.current.focus({ preventScroll: true });
      }
    }, 50);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleDownload = async (e) => {
    e?.preventDefault?.();
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadResumeFile();
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => setDownloading(false), 1500);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      className="profile-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      data-lenis-prevent="true"
    >
      <motion.div
        className="profile-popup-card"
        ref={modalRef}
        tabIndex={-1}
        initial={{ opacity: 0, scale: 0.92, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 10 }}
        transition={{ type: 'spring', damping: 28, stiffness: 350 }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent="true"
      >
        {/* Top Header Bar with Traffic Dots */}
        <div className="popup-header-bar">
          <div className="popup-traffic-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="popup-tag">@kiran_thakare</span>
          <button
            onClick={onClose}
            className="popup-close-btn"
            aria-label="Close Profile"
          >
            <X size={18} />
          </button>
        </div>

        <div className="popup-content" data-lenis-prevent="true">
          {/* Top Profile Card */}
          <div className="popup-profile-top">
            <div className="popup-avatar-ring">
              <img
                src={profileImg}
                alt={siteConfig.name}
                className="popup-avatar-img"
              />
              <span className="status-indicator-dot online" />
            </div>

            <div className="popup-profile-identity">
              <h3 className="popup-name">{siteConfig.name}</h3>
              <p className="popup-role">{siteConfig.role}</p>
              <div className="popup-company-badge">
                <Briefcase size={12} />
                <span>NJ Group (Finlogic Tech)</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="popup-quick-stats">
            <div className="popup-stat-box">
              <span className="stat-number">SURAT</span>
              <span className="stat-label">Location</span>
            </div>
            <div className="popup-stat-box">
              <span className="stat-number">M.Sc. IT</span>
              <span className="stat-label">Education</span>
            </div>
            <div className="popup-stat-box">
              <span className="stat-number">JAVA</span>
              <span className="stat-label">Specialist</span>
            </div>
          </div>

          {/* Mini Bio */}
          <p className="popup-bio">
            Full Stack Java Developer architecting high-performance backend systems with Spring Boot and building responsive modern web applications with React.
          </p>

          {/* Action Footer */}
          <div className="popup-action-row">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a
              href={siteConfig.resume.primaryPdf}
              download={siteConfig.resume.fileName}
              className="btn btn-primary btn-sm"
              onClick={handleDownload}
            >
              <FileText size={16} />
              <span>{downloading ? 'Downloading...' : 'Resume'}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Navbar({ theme, toggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profilePopupOpen, setProfilePopupOpen] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const activeSection = useScrollSpy(navItems.map(item => item.id), 120);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const top = element.offsetTop - 80;
      window.scrollTo({
        top: top >= 0 ? top : 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-container">
          {/* Brand Logo with Profile Hover Effect */}
          <div className="nav-brand-container">
            <button
              onClick={() => setProfilePopupOpen(true)}
              onMouseEnter={() => setIsLogoHovered(true)}
              onMouseLeave={() => setIsLogoHovered(false)}
              className="nav-profile-btn"
              aria-label="Open Kiran Thakare Developer Profile"
            >
              <div className="nav-avatar-wrapper">
                <img
                  src={profileImg}
                  alt={siteConfig.name}
                  className="nav-avatar-img"
                />
              </div>

              <div className="nav-logo-text-wrapper">
                {isLogoHovered ? (
                  <span className="nav-logo-name nav-logo-animated">
                    <span className="code-bracket">{'{'}</span>
                    <span className="name-highlight"> {siteConfig.shortName} </span>
                    <span className="code-bracket">{'}'}</span>
                    <span className="cursor-blink">|</span>
                  </span>
                ) : (
                  <span className="nav-logo-name">
                    <span className="nav-logo-tag">&lt;</span>
                    <span>{siteConfig.shortName}</span>
                    <span className="nav-logo-tag">/&gt;</span>
                  </span>
                )}
              </div>
            </button>
          </div>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main Navigation">
            <ul className="nav-desktop-menu">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="nav-item">
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeNavPill"
                          className="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="nav-link-label">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions (GitHub, LinkedIn, Theme, Mobile Hamburger) */}
          <div className="nav-actions">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-icon-link"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <GithubIcon size={18} />
            </a>

            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-icon-link"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>

            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="hamburger-btn"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="mobile-drawer"
            >
              <ul className="mobile-nav-list">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Profile Popup Modal */}
      <AnimatePresence>
        {profilePopupOpen && (
          <ProfileModal
            isOpen={profilePopupOpen}
            onClose={() => setProfilePopupOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
