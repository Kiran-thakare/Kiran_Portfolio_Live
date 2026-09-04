import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Modal({ isOpen, onClose, title, children }) {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);

      setTimeout(() => {
        if (modalRef.current) {
          modalRef.current.scrollTop = 0;
          modalRef.current.focus({ preventScroll: true });
        }
      }, 50);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const content = (
    <div
      data-lenis-prevent="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 850,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'calc(76px + 1.25rem) 1.25rem 1.25rem 1.25rem',
        backgroundColor: 'rgba(0, 0, 0, 0.78)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        overscrollBehavior: 'contain'
      }}
      onClick={onClose}
    >
      {/* Modal Container */}
      <motion.div
        ref={modalRef}
        tabIndex={-1}
        data-lenis-prevent="true"
        initial={{ opacity: 0, scale: 0.93, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 12 }}
        transition={{ type: 'spring', damping: 28, stiffness: 360 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          zIndex: 851,
          maxWidth: '620px',
          width: '100%',
          maxHeight: 'calc(100vh - 76px - 2.5rem)',
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          background: 'var(--bg-card)',
          border: '1px solid var(--border-medium)',
          borderRadius: '14px',
          boxShadow: 'var(--shadow-lg), 0 0 40px var(--accent-glow)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          outline: 'none',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {/* Traffic lights header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.6rem 1rem',
            background: 'var(--bg-tertiary)',
            borderBottom: '1px solid var(--border-subtle)',
            flexShrink: 0
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ef4444', display: 'inline-block', boxShadow: '0 0 6px rgba(239, 68, 68, 0.4)' }} />
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#eab308', display: 'inline-block', boxShadow: '0 0 6px rgba(234, 179, 8, 0.4)' }} />
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e', display: 'inline-block', boxShadow: '0 0 6px rgba(34, 197, 94, 0.4)' }} />
          </div>

          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: 'var(--accent-secondary)',
              background: 'var(--bg-card)',
              padding: '0.15rem 0.55rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            {'{ CREDENTIAL VERIFICATION }'}
          </span>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '0.3rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 'var(--radius-sm)',
              transition: 'all var(--transition-fast)'
            }}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content body */}
        <div style={{ padding: '1rem', overflowY: 'auto', overscrollBehavior: 'contain', flex: 1, minHeight: 0 }}>
          {children}
        </div>
      </motion.div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : content;
}
