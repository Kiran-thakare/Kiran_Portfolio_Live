import React from 'react';
import { useSpring, animated } from '@react-spring/web';
import { Briefcase, GraduationCap, Code2, CheckCircle2, Award, Terminal } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import aboutImg from '/assets/kiranAbout.jpg';
import './About.css';

// React Spring 3D Tilt Card Helper
function TiltCard({ icon: Icon, title, subtitle, details }) {
  const [props, api] = useSpring(() => ({
    xys: [0, 0, 1],
    config: { mass: 5, tension: 350, friction: 40 }
  }));

  const calc = (x, y, rect) => [
    -(y - rect.top - rect.height / 2) / 20,
    (x - rect.left - rect.width / 2) / 20,
    1.03
  ];

  const trans = (x, y, s) =>
    `perspective(600px) rotateX(${x}deg) rotateY(${y}deg) scale(${s})`;

  return (
    <animated.div
      className="about-tilt-card"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        api.start({ xys: calc(e.clientX, e.clientY, rect) });
      }}
      onMouseLeave={() => api.start({ xys: [0, 0, 1] })}
      style={{
        transform: props.xys.to(trans)
      }}
      data-cursor="INFO"
    >
      <div className="about-card-icon-wrapper">
        <Icon size={22} />
      </div>
      <h3 className="about-card-title">{title}</h3>
      <p style={{ fontWeight: 600, color: 'var(--accent-primary)', fontSize: '0.92rem', marginBottom: '0.25rem' }}>
        {subtitle}
      </p>
      <p className="about-card-desc">{details}</p>
    </animated.div>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Get To Know More</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Passionate Full Stack Java Developer building enterprise-grade digital systems and scalable modern web solutions.
          </p>
        </div>

        <div className="about-grid">
          {/* Left: About Photo */}
          <div className="about-image-wrapper" data-cursor="PROFILE">
            <img
              src={aboutImg}
              alt={siteConfig.name}
              className="about-img"
              loading="lazy"
            />
            <div className="about-image-overlay">
              <div className="about-badge-role">{siteConfig.company}</div>
              <h4 style={{ color: '#fff', fontSize: '1.25rem' }}>{siteConfig.name}</h4>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                Full Stack Java Developer • Since September  2025
              </p>
            </div>
          </div>

          {/* Right: Narrative & Tilt Cards */}
          <div className="about-details">
            {/* Interactive Physics Tilt Cards */}
            <div className="about-cards-grid">
              <TiltCard
                icon={Briefcase}
                title="Professional Experience"
                subtitle="NJ Group (Finlogic Tech)"
                details="Full Stack Java Developer actively engineering backend Spring microservices and React web frontends."
              />
              <TiltCard
                icon={GraduationCap}
                title="Academic Background"
                subtitle="M.Sc. & B.Sc. in IT"
                details="Solid theoretical foundations in Object-Oriented Architecture, Data Structures, and Software Engineering."
              />
            </div>

            {/* Narrative text */}
            <div className="about-narrative">
              <p style={{ marginBottom: '1rem' }}>
                I am <strong>{siteConfig.name}</strong>, a dedicated Full Stack Java Developer working at <strong>{siteConfig.company}</strong>. I specialize in architecting scalable Java backends and building responsive, high-performance web applications using modern frontend frameworks like React.
              </p>
              <p>
                My technical foundation spans <strong>Java, Spring MVC, Spring Boot, REST APIs, JSP, Servlets, Hibernate, JavaScript, AJAX, jQuery, React, and MySQL</strong>. I take pride in crafting clean, maintainable code, implementing resilient API integrations, and driving continuous improvement in every product lifecycle.
              </p>
            </div>

            {/* Key Strengths / Highlights */}
            <div className="about-highlights-list">
              <div className="about-highlight-item">
                <CheckCircle2 size={18} color="#10b981" />
                <span>Enterprise Spring Boot & REST APIs</span>
              </div>
              <div className="about-highlight-item">
                <CheckCircle2 size={18} color="#10b981" />
                <span>Modern React & Fluid Interfaces</span>
              </div>
              <div className="about-highlight-item">
                <CheckCircle2 size={18} color="#10b981" />
                <span>Robust MySQL & Hibernate Data Layers</span>
              </div>
              <div className="about-highlight-item">
                <CheckCircle2 size={18} color="#10b981" />
                <span>Clean Architecture & Maven / Git Workflows</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
