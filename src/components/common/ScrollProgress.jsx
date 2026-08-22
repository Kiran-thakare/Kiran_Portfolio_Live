import React, { useState, useEffect } from 'react';

export default function ScrollProgress() {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const currentScroll = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollPercentage((currentScroll / scrollHeight) * 100);
      }
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        zIndex: 1000,
        background: 'transparent'
      }}
      aria-hidden="true"
    >
      <div
        style={{
          height: '100%',
          width: `${scrollPercentage}%`,
          background: 'var(--accent-gradient)',
          boxShadow: '0 0 10px var(--accent-glow)',
          transition: 'width 100ms ease-out'
        }}
      />
    </div>
  );
}
