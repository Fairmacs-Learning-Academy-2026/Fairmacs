import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONTENT } from '../../content/site';
import { Reveal } from './motionPrimitives';
import { usePrefersReducedMotion } from './motionHooks';

export default function ServicesGridSection({ onNavigate }) {
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0.12);

  useEffect(() => {
    if (reduced || typeof window === 'undefined') return undefined;

    let rafId = 0;
    const computeProgress = () => {
      rafId = 0;
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.78;
      const end = vh * 0.22;
      const raw = (start - rect.top) / (rect.height - (start - end) + 200);
      const clamped = Math.max(0.08, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(computeProgress);
      }
    };

    rafId = requestAnimationFrame(computeProgress);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reduced]);

  const fillProgress = reduced ? 1 : scrollProgress;
  const totalServices = SITE_CONTENT.services.items.length;

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="fla-services-heading"
      className="fla-section relative z-10"
    >
      <div className="fla-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Sticky Intro Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal>
              <h2 id="fla-services-heading" className="fla-display-h2">
                {SITE_CONTENT.services.heading}
              </h2>
              <p className="mt-4 text-base leading-[1.65] text-[#4A5058] max-w-[70ch]">
                {SITE_CONTENT.services.intro}
              </p>
            </Reveal>
          </div>

          {/* Scroll-Linked Vertical Spine + Service Cards */}
          <div className="lg:col-span-7 relative pl-9 sm:pl-12">
            {/* Background Track Line */}
            <div
              aria-hidden="true"
              className="absolute left-3 sm:left-4 top-3 bottom-3 w-[3px] rounded-full bg-black/[0.08] overflow-hidden"
            >
              <div
                style={{
                  transform: `scaleY(${fillProgress.toFixed(3)})`,
                  transformOrigin: 'top center',
                }}
                className="h-full w-full bg-gradient-to-b from-[#0B5CAB] via-[#3898EC] to-[#0F766E] transition-transform duration-150 ease-out"
              />
            </div>

            <div className="space-y-5">
              {SITE_CONTENT.services.items.map((service, idx) => {
                const threshold = (idx + 0.45) / totalServices;
                const reached = fillProgress >= threshold;
                const stepNumber = String(idx + 1).padStart(2, '0');

                return (
                  <Reveal key={service.id} delay={idx * 0.04} className="relative">
                    {/* Numbered Node Marker */}
                    <span
                      aria-hidden="true"
                      className={`fla-tabular absolute -left-9 sm:-left-12 top-6 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full text-xs font-bold border-2 transition-colors duration-300 ${
                        reached
                          ? 'bg-[#0B5CAB] text-white border-white shadow-md'
                          : 'bg-[#FBF8F3] text-[#4A5058] border-black/15'
                      }`}
                    >
                      {stepNumber}
                    </span>

                    <article className="glass glass--strong p-5 sm:p-6">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                        {service.image && (
                          <div className="sm:col-span-4">
                            <img
                              src={service.image}
                              alt={service.imageAlt || service.title}
                              loading="lazy"
                              className="w-full aspect-[16/10] sm:aspect-[4/3] object-cover rounded-2xl border border-white/80"
                            />
                          </div>
                        )}

                        <div className={service.image ? 'sm:col-span-8' : 'sm:col-span-12'}>
                          <h3 className="fla-display-h3 break-words">{service.title}</h3>
                          <p className="mt-2 text-base leading-[1.6] text-[#4A5058] break-words">
                            {service.description}
                          </p>

                          <div className="mt-3 pt-3 border-t border-[#1F2328]/10">
                            <button
                              type="button"
                              onClick={() => onNavigate && onNavigate(service.to)}
                              className="inline-flex items-center min-h-[44px] text-base font-semibold text-[#0B5CAB] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] rounded-lg px-1"
                            >
                              {SITE_CONTENT.services.ctaLabel}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
