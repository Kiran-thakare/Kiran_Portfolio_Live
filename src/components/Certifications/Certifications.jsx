import React, { useState } from 'react';
import { Award, Maximize2, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { certificatesData } from '../../data/certificatesData';
import Modal from '../common/Modal';
import './Certifications.css';

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certifications" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Credentials</span>
          <h2 className="section-title">Certifications & Achievements</h2>
          <p className="section-subtitle">
            Formal technical certifications validating deep expertise in Java, full-stack web development, and software architecture.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="certificates-grid">
          {certificatesData.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              onClick={() => setActiveCert(cert)}
              className="certificate-card"
            >
              {/* Image Preview */}
              <div className="certificate-img-container">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="certificate-img"
                  loading="lazy"
                />
                <div className="certificate-overlay-hint">
                  <Maximize2 size={18} />
                  <span>Click to Enlarge Certificate</span>
                </div>
              </div>

              {/* Details */}
              <div className="certificate-details-body">
                <h3 className="certificate-title">{cert.title}</h3>
                <p className="certificate-issuer">{cert.issuer}</p>
                <p className="certificate-desc">{cert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Full Resolution Lightbox Modal */}
      <Modal
        isOpen={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
        title={activeCert?.title || 'Certificate Preview'}
      >
        {activeCert && (
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                background: '#0f172a',
                padding: '0.5rem',
                border: '1px solid var(--border-medium)',
                marginBottom: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <img
                src={activeCert.image}
                alt={activeCert.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: 'min(42vh, 320px)',
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-sm)'
                }}
              />
            </div>

            <h4 style={{ fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>{activeCert.title}</h4>
            <p style={{ color: 'var(--accent-primary)', fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.45rem' }}>
              {activeCert.issuer}
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5, maxWidth: '580px', margin: '0 auto 0.75rem' }}>
              {activeCert.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', justifyContent: 'center' }}>
              {activeCert.skills.map((skill, i) => (
                <span key={i} className="badge">
                  <CheckCircle2 size={12} color="#10b981" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
