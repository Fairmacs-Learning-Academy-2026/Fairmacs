import React from 'react';
import { SITE_CONTENT } from '../../content/site';
import { usePrefersReducedMotion } from './motionHooks';

export default function LandingHero({
  isAuthenticated = false,
  onBrowseCourses,
  onSignIn,
  onContinueLearning,
}) {
  const reduced = usePrefersReducedMotion();

  const secondaryLabel = isAuthenticated
    ? SITE_CONTENT.hero.signedInCta
    : SITE_CONTENT.hero.secondaryCta;
  const handleSecondary = isAuthenticated ? onContinueLearning : onSignIn;

  return (
    <section
      aria-labelledby="fla-hero-heading"
      className={`relative z-10 pt-12 pb-12 sm:pt-16 sm:pb-16 ${
        reduced ? '' : 'transition-opacity duration-300'
      }`}
    >
      <div className="fla-container">
        <div className="max-w-[70ch]">
          <h1 id="fla-hero-heading" className="fla-display-h1">
            {SITE_CONTENT.hero.heading}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-[1.6] text-[#4A5058] max-w-[70ch] text-justify">
            {SITE_CONTENT.hero.paragraph}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <button
              type="button"
              onClick={onBrowseCourses}
              className="fla-btn-primary w-full sm:w-auto min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] focus-visible:ring-offset-2"
            >
              {SITE_CONTENT.hero.primaryCta}
            </button>

            <button
              type="button"
              onClick={handleSecondary}
              className="fla-btn-secondary w-full sm:w-auto min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] focus-visible:ring-offset-2"
            >
              {secondaryLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
