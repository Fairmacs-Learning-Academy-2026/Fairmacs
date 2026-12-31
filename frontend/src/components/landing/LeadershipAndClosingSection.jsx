import React from 'react';
import { SITE_CONTENT } from '../../content/site';

export default function LeadershipAndClosingSection({
  isAuthenticated = false,
  onSignIn,
  onContinueLearning,
  onExploreCatalog,
}) {
  const primaryLabel = isAuthenticated
    ? SITE_CONTENT.closingCta.signedInCta
    : SITE_CONTENT.closingCta.primaryCta;
  const handlePrimary = isAuthenticated ? onContinueLearning : onSignIn;

  return (
    <>
      {/* SECTION 8: Leadership */}
      <section
        id="leadership"
        aria-labelledby="fla-leadership-heading"
        className="fla-section"
      >
        <div className="fla-container">
          <div className="max-w-[70ch]">
            <h2 id="fla-leadership-heading" className="fla-display-h2">
              {SITE_CONTENT.leadership.heading}
            </h2>
            <p className="mt-5 text-base leading-[1.65] text-[#4A5058] text-justify">
              {SITE_CONTENT.leadership.paragraph}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 9: Closing Call to Action */}
      <section
        id="closing-cta"
        aria-labelledby="fla-closing-heading"
        className="fla-section"
      >
        <div className="fla-container">
          <div className="max-w-[70ch]">
            <h2 id="fla-closing-heading" className="fla-display-h2">
              {SITE_CONTENT.closingCta.heading}
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-[#4A5058]">
              {SITE_CONTENT.closingCta.paragraph}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={handlePrimary}
                className="fla-btn-primary w-full sm:w-auto min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] focus-visible:ring-offset-2"
              >
                {primaryLabel}
              </button>

              <button
                type="button"
                onClick={onExploreCatalog}
                className="fla-btn-secondary w-full sm:w-auto min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] focus-visible:ring-offset-2"
              >
                {SITE_CONTENT.closingCta.secondaryCta}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
