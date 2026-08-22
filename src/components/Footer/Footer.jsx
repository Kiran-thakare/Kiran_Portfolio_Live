import React from 'react';
import { siteConfig } from '../../config/siteConfig';
import { LinkedinIcon, GithubIcon, TwitterIcon, InstagramIcon } from '../common/SocialIcons';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScroll = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - 80;
      window.scrollTo({ top: top >= 0 ? top : 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          {/* Brand Info */}
          <div className="footer-brand">
            <a href="#profile" onClick={(e) => handleScroll(e, 'profile')} className="footer-logo">
              &lt;{siteConfig.shortName} /&gt;
            </a>
            <p className="footer-bio">
              {siteConfig.role} at {siteConfig.company}.
            </p>
            {/* <p>Building high-performance Java & React software solutions.</p> */}
          </div>

          {/* Quick Nav Links */}
          <ul className="footer-nav">
            <li>
              <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="footer-nav-link">
                About
              </a>
            </li>
            <li>
              <a href="#experience" onClick={(e) => handleScroll(e, 'experience')} className="footer-nav-link">
                Experience
              </a>
            </li>
            <li>
              <a href="#skills" onClick={(e) => handleScroll(e, 'skills')} className="footer-nav-link">
                Skills
              </a>
            </li>
            <li>
              <a href="#projects" onClick={(e) => handleScroll(e, 'projects')} className="footer-nav-link">
                Projects
              </a>
            </li>
            <li>
              <a href="#certifications" onClick={(e) => handleScroll(e, 'certifications')} className="footer-nav-link">
                Certificates
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="footer-nav-link">
                Contact
              </a>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="footer-socials">
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={siteConfig.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="Twitter / X"
            >
              <TwitterIcon size={18} />
            </a>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="Instagram"
            >
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

        {/* Footer Bottom / Copyright */}
        <div className="footer-bottom">
          <p>
            Copyright &copy; {currentYear} <strong>{siteConfig.name}</strong>. All Rights Reserved.
          </p>
          {/* <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span>Designed & Engineered with React & Java</span>
          </p> */}
        </div>
      </div>
    </footer>
  );
}
