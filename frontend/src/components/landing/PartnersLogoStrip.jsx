import React, { useEffect, useMemo, useState } from 'react';
import { SITE_CONTENT } from '../../content/site';
import { usePrefersReducedMotion } from './motionHooks';

function getVisibleCount(width) {
  if (width >= 1024) return 6;
  if (width >= 640) return 4;
  return 2;
}

export default function PartnersLogoStrip() {
  const logos = SITE_CONTENT.partners || [];
  const reduced = usePrefersReducedMotion();

  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' ? getVisibleCount(window.innerWidth) : 6
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [withTransition, setWithTransition] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onResize = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (reduced || paused || logos.length <= 1) return undefined;

    const interval = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setWithTransition(true);
      setStepIndex((prev) => prev + 1);
    }, 2600);

    return () => clearInterval(interval);
  }, [reduced, paused, logos.length]);

  const handleTransitionEnd = () => {
    if (stepIndex >= logos.length) {
      setWithTransition(false);
      setStepIndex(0);
    }
  };

  useEffect(() => {
    if (!withTransition) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setWithTransition(true));
      });
      return () => cancelAnimationFrame(raf);
    }
    return undefined;
  }, [withTransition]);

  const trackLogos = useMemo(() => [...logos, ...logos], [logos]);

  if (logos.length === 0) return null;

  const liquidGlassStyle = {
    background:
      'linear-gradient(135deg, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0.34) 50%, rgba(235, 245, 255, 0.48) 100%)',
    backdropFilter: 'blur(28px) saturate(190%)',
    WebkitBackdropFilter: 'blur(28px) saturate(190%)',
    border: '1px solid rgba(255, 255, 255, 0.88)',
    borderRadius: '28px',
    boxShadow:
      '0 1px 2px rgba(31, 35, 40, 0.04), 0 12px 36px rgba(100, 125, 165, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.96), inset 0 -1px 0 rgba(255, 255, 255, 0.35)',
  };

  if (reduced) {
    return (
      <section aria-label="Affiliations and certifications" className="py-6 sm:py-8">
        <div className="fla-container">
          <div
            style={{ ...liquidGlassStyle, WebkitTouchCallout: 'none' }}
            className="px-4 sm:px-6 py-5 overflow-hidden select-none"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          >
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-items-center">
              {logos.map((logo) => (
                <li key={logo.id} className="flex items-center justify-center h-14 w-full">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    draggable={false}
                    className="max-h-12 w-auto max-w-[140px] object-contain mix-blend-multiply pointer-events-none select-none"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  const trackWidthPercent = (trackLogos.length / visibleCount) * 100;
  const itemWidthPercent = 100 / trackLogos.length;
  const translatePercent = (stepIndex / trackLogos.length) * 100;

  return (
    <section aria-label="Affiliations and certifications" className="py-6 sm:py-8">
      <div className="fla-container">
        <div
          style={{ ...liquidGlassStyle, WebkitTouchCallout: 'none' }}
          className="px-4 sm:px-6 py-4 sm:py-5 overflow-hidden select-none"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="relative overflow-hidden">
            <div
              onTransitionEnd={handleTransitionEnd}
              className="flex items-center"
              style={{
                width: `${trackWidthPercent}%`,
                transform: `translate3d(-${translatePercent}%, 0, 0)`,
                transition: withTransition
                  ? 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'none',
                willChange: 'transform',
              }}
            >
              {trackLogos.map((logo, idx) => (
                <div
                  key={`${logo.id}-${idx}`}
                  style={{ flex: `0 0 ${itemWidthPercent}%` }}
                  className="px-3 sm:px-4 flex items-center justify-center h-14 sm:h-16"
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    draggable={false}
                    className="max-h-12 sm:max-h-14 w-auto max-w-[130px] sm:max-w-[150px] object-contain mix-blend-multiply pointer-events-none select-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
