import React, { useState, useEffect, useRef } from 'react';
import {
  Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader2,
  Copy, Check, ExternalLink, MessageSquare, Terminal, Map, X, Navigation, Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { siteConfig } from '../../config/siteConfig';
import { sendContactMessage } from '../../services/contactService';
import { LinkedinIcon, GithubIcon } from '../common/SocialIcons';
import LocationMap from '../Map/LocationMap';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pipelineStep, setPipelineStep] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const mapModalRef = useRef(null);

  useEffect(() => {
    if (!mapModalOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMapModalOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    setTimeout(() => {
      if (mapModalRef.current) {
        mapModalRef.current.focus({ preventScroll: true });
      }
    }, 50);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mapModalOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Please include a message';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      setPipelineStep('Connecting to message gateway...');
      await new Promise(r => setTimeout(r, 450));

      setPipelineStep('Sending payload...');
      const response = await sendContactMessage(formData);

      setPipelineStep('Request acknowledged ✓');
      await new Promise(r => setTimeout(r, 300));

      setStatus({ type: 'success', message: response.message || 'Message delivered successfully!' });
      setFormData({ name: '', email: '', subject: '', message: '' });

      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.7 }
        });
      } catch {}
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.message || 'Something went wrong. Please try again or email directly.'
      });
    } finally {
      setIsSubmitting(false);
      setPipelineStep('');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Contact & Collaboration</h2>
          <p className="section-subtitle">
            Open for enterprise Java development, Spring microservices, and React engineering opportunities.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Action Cards */}
          <div className="contact-info-column">
            {/* 1. Interactive Email Card */}
            <div className="contact-card-item email-action-card">
              <div className="contact-icon-box">
                <Mail size={22} />
              </div>
              <div className="contact-card-details">
                <div className="contact-card-label">Direct Email</div>
                <div className="contact-card-value">{siteConfig.email}</div>
                <div className="contact-quick-buttons">
                  <button
                    onClick={handleCopyEmail}
                    className="contact-pill-btn"
                  >
                    {copiedEmail ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
                    <span>{copiedEmail ? 'Copied ✓' : 'Copy Email'}</span>
                  </button>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="contact-pill-btn"
                  >
                    <Send size={13} />
                    <span>Open Mailer</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 2. Interactive Phone Card */}
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
              className="contact-card-item"
            >
              <div className="contact-icon-box">
                <Phone size={22} />
              </div>
              <div className="contact-card-details">
                <div className="contact-card-label">Call / WhatsApp</div>
                <div className="contact-card-value">{siteConfig.phone}</div>
              </div>
            </a>

            {/* 3. Interactive Location Card (Opens Map Modal) */}
            <div
              className="contact-card-item location-action-card"
              onClick={() => setMapModalOpen(true)}
            >
              <div className="contact-icon-box">
                <MapPin size={22} />
              </div>
              <div className="contact-card-details">
                <div className="contact-card-label">Location Base</div>
                <div className="contact-card-value">{siteConfig.location.label}</div>
                <span className="location-click-hint">Click to view map ↗</span>
              </div>
            </div>

            {/* 4. Professional Social Links */}
            <div className="contact-social-row">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
              >
                <LinkedinIcon size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-btn"
              >
                <GithubIcon size={18} />
                <span>GitHub</span>
              </a>
            </div>

            {/* Embedded Live Mini Map */}
            <div className="contact-embedded-map">
              <LocationMap />
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-card">
            <h3 className="form-title">Send a Direct Message</h3>
            <p className="form-subtitle">
              Fill out the form below and I will respond to your inquiry promptly.
            </p>

            {status.type && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`form-alert ${status.type === 'success' ? 'form-alert-success' : 'form-alert-error'}`}
              >
                {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                <span>{status.message}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="e.g. Alex Smith"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    disabled={isSubmitting}
                    required
                  />
                  {errors.name && <span className="form-error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Your Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="e.g. alex@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    disabled={isSubmitting}
                    required
                  />
                  {errors.email && <span className="form-error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="e.g. Java Full Stack Developer Opportunity"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Describe your project, team requirements, or greeting..."
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  disabled={isSubmitting}
                  required
                />
                {errors.message && <span className="form-error-msg">{errors.message}</span>}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin-slow" />
                    <span>{pipelineStep || 'Sending Message...'}</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Full Ultra-Modern Location Modal */}
      <AnimatePresence>
        {mapModalOpen && (
          <motion.div
            className="map-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMapModalOpen(false)}
            data-lenis-prevent="true"
          >
            <motion.div
              ref={mapModalRef}
              tabIndex={-1}
              data-lenis-prevent="true"
              className="map-modal-panel"
              initial={{ opacity: 0, scale: 0.93, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 15 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              style={{ outline: 'none' }}
            >
              {/* Modal Top Bar */}
              <div className="map-modal-header">
                <div className="modal-traffic-dots">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                </div>

                <span className="map-modal-tag">
                  <Compass size={13} />
                  <span>{'{ GEOGRAPHIC BASE HUD }'}</span>
                </span>

                <button
                  onClick={() => setMapModalOpen(false)}
                  className="modal-close-btn"
                  aria-label="Close Map"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Map Information Bento */}
              <div className="map-modal-info-strip">
                <div>
                  <h3 className="map-base-title">{siteConfig.location.label}</h3>
                  <p className="map-base-subtitle">Primary Operating Region • Surat / Mumbai Corridor</p>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${siteConfig.location.latitude},${siteConfig.location.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Map Canvas */}
              <div className="map-modal-viewport">
                <LocationMap />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
