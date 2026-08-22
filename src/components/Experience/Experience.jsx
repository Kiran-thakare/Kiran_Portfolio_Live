import React, { useEffect, useRef } from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, Code, Layers, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experienceData } from '../../data/experienceData';
import './Experience.css';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="section" ref={sectionRef}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Career History</span>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            Engineering scalable full-stack applications with enterprise Java, Spring ecosystem, and modern frontend technologies.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="experience-timeline">
          <div className="timeline-line" />

          {experienceData.map((exp) => (
            <div key={exp.id} className="timeline-item">
              {/* Timeline Dot */}
              <div className="timeline-dot-wrapper">
                <Briefcase size={26} />
              </div>

              {/* Experience Card */}
              <div className="timeline-content-card" ref={cardRef}>
                <div className="experience-header">
                  <div>
                    <h3 className="experience-company-title">{exp.company}</h3>
                    <div className="experience-role-pill">
                      <Code size={16} />
                      <span>{exp.role}</span>
                    </div>
                  </div>

                  <div className="experience-date-badge">
                    <Calendar size={14} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="experience-summary">{exp.summary}</p>

                <h4 className="experience-list-title">Core Responsibilities & Impact:</h4>
                <ul className="experience-resp-list">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="experience-resp-item">
                      <CheckCircle size={16} className="experience-resp-icon" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <h4 className="experience-list-title">Technologies & Frameworks Utilized:</h4>
                <div className="tech-tags-container">
                  {exp.techStack.map((tech, idx) => (
                    <span key={idx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
