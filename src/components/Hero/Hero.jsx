import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Download, Mail, ArrowRight, Briefcase, Sparkles, Layers, Cpu } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../../config/siteConfig';
import { downloadResumeFile } from '../../utils/downloadResume';
import { LinkedinIcon, GithubIcon, TwitterIcon, InstagramIcon } from '../common/SocialIcons';
import profileImg from '/assets/kiran_Profile.JPG';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

// Live Animated Title with subtle cursor pulse
function LiveTitle() {
  const titles = [
    'Full Stack Java Developer',
    'Spring Boot & REST Architect',
    'React & Enterprise UI Engineer'
  ];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState(titles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[currentIdx];
    let timer;

    if (!isDeleting && displayedText === currentTitle) {
      timer = setTimeout(() => setIsDeleting(true), 3800);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setCurrentIdx((prev) => (prev + 1) % titles.length);
    } else {
      const speed = isDeleting ? 30 : 65;
      timer = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentTitle.substring(0, prev.length - 1)
            : currentTitle.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentIdx]);

  return (
    <div className="hero-role-wrapper">
      <span className="hero-role-text">{displayedText}</span>
      <span className="live-cursor-blink">|</span>
    </div>
  );
}

// Expandable Floating Skill Badge
function FloatingSkillBadge({ icon: Icon, label, topics, className, delay = 0 }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`floating-skill-badge ${className} ${isHovered ? 'badge-expanded' : ''}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 22 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="badge-header">
        <Icon size={16} className="badge-icon" />
        <span className="badge-title">{`{ ${label} }`}</span>
      </div>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="badge-topics-list"
          >
            {topics.map((t, idx) => (
              <span key={idx} className="badge-topic-chip">
                {t}
              </span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Interactive Tilt Profile Image with 3-8px movement & 3-5 deg tilt
function ProfileVisual() {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);

    mouseX.set(dx * 7);
    mouseY.set(dy * 7);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <div
      ref={cardRef}
      className="hero-avatar-area"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-avatar-ambient-glow" aria-hidden="true" />

      <motion.div
        className="hero-avatar-frame"
        style={{
          x: springX,
          y: springY,
        }}
      >
        <div className="avatar-ring-outer">
          <div className="avatar-ring-inner">
            <div className="avatar-img-box">
              <img
                src={profileImg}
                alt={siteConfig.name}
                className="hero-avatar-img"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Status Pill */}
        <div className="avatar-live-status">
          <span className="live-pulse-dot" />
          <span>Full Stack Java Dev • NJ Group</span>
        </div>

        {/* 3 Expandable Floating Skill Badges */}
        {/* <FloatingSkillBadge
          icon={Cpu}
          label="Core Java & Spring"
          topics={['Java', 'OOP', 'Collections', 'Streams', 'Spring MVC', 'REST APIs']}
          className="badge-pos-1 animate-float"
          delay={0.5}
        />

        <FloatingSkillBadge
          icon={Layers}
          label="React & REST APIs"
          topics={['React', 'Components', 'Hooks', 'REST', 'AJAX', 'API Integration']}
          className="badge-pos-2 animate-float-delayed"
          delay={0.7}
        />

        <FloatingSkillBadge
          icon={Sparkles}
          label="Full Stack Developer"
          topics={['Frontend', 'Backend', 'Database', 'API']}
          className="badge-pos-3 animate-float"
          delay={0.9}
        /> */}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const [downloadingResume, setDownloadingResume] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-item', {
        opacity: 0,
        y: 28,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.1
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const elem = document.getElementById(id);
    if (elem) {
      const top = elem.offsetTop - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleDownloadResume = async (e) => {
    e?.preventDefault?.();
    if (downloadingResume) return;
    setDownloadingResume(true);
    try {
      await downloadResumeFile();
    } catch (err) {
      console.error('Download resume error:', err);
    } finally {
      setTimeout(() => {
        setDownloadingResume(false);
      }, 1500);
    }
  };

  return (
    <section id="profile" className="hero-section" ref={heroRef}>
      {/* Subtle Ambient Background Gradients */}
      <div className="hero-ambient-blob blob-left" aria-hidden="true" />
      <div className="hero-ambient-blob blob-right" aria-hidden="true" />

      <div className="container hero-grid">
        {/* Left Column: Information */}
        <div className="hero-content">
          {/* Company Badge */}
          <div className="hero-company-pill gsap-hero-item">
            <span className="pulse-green-dot" />
            <span>NJ Group (Finlogic Technology Pvt Ltd)</span>
          </div>

          <p className="hero-greeting gsap-hero-item">
            {siteConfig.bio.greeting}
          </p>

          <h1 className="hero-name gsap-hero-item">
            {siteConfig.name}
          </h1>

          {/* Live Typing Title */}
          <div className="gsap-hero-item">
            <LiveTitle />
          </div>

          {/* Technical Scope Line */}
          <div className="hero-tech-line gsap-hero-item">
            <code>{'{ Java • Spring MVC • React • MySQL • REST APIs }'}</code>
          </div>

          <p className="hero-bio gsap-hero-item">
            {siteConfig.bio.summary}
          </p>

          {/* Action CTAs */}
          <div className="hero-cta-group gsap-hero-item">
            <a
              href={siteConfig.resume.primaryPdf}
              download={siteConfig.resume.fileName}
              className="btn btn-primary"
              onClick={handleDownloadResume}
              aria-label="Download Resume"
              id="hero-download-resume-btn"
            >
              <Download size={18} />
              <span>{downloadingResume ? 'Downloading Resume...' : 'Download Resume'}</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => handleScrollToSection(e, 'contact')}
              className="btn btn-secondary"
            >
              <Mail size={18} />
              <span>Contact Me</span>
            </a>

            <a
              href="#projects"
              onClick={(e) => handleScrollToSection(e, 'projects')}
              className="btn btn-outline"
            >
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Joining Date & Socials */}
          <div className="hero-footer-meta gsap-hero-item">
            <div className="hero-join-tag">
              <Briefcase size={14} color="var(--accent-primary)" />
              <span>Joined: 30 September 2025</span>
            </div>

            <div className="hero-socials">
              {[
                { href: siteConfig.socials.linkedin, Icon: LinkedinIcon, label: 'LinkedIn' },
                { href: siteConfig.socials.github, Icon: GithubIcon, label: 'GitHub' },
                { href: siteConfig.socials.twitter, Icon: TwitterIcon, label: 'Twitter' },
                { href: siteConfig.socials.instagram, Icon: InstagramIcon, label: 'Instagram' }
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  aria-label={`${label} Profile`}
                  title={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visual Profile Avatar */}
        <div className="hero-visual-col">
          <ProfileVisual />
        </div>
      </div>
    </section>
  );
}
