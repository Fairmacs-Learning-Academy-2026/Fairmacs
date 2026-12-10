import React from 'react';
import { SITE_CONTENT } from '../../content/site';

export default function ServicesGridSection({ onNavigate }) {
  return (
    <section
      id="services"
      aria-labelledby="fla-services-heading"
      className="fla-section"
    >
      <div className="fla-container">
        <div className="max-w-[70ch] mb-7 sm:mb-9">
          <h2 id="fla-services-heading" className="fla-display-h2">
            {SITE_CONTENT.services.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.6] text-[#4A5058]">
            {SITE_CONTENT.services.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {SITE_CONTENT.services.items.map((service) => (
            <article
              key={service.id}
              className="glass glass--strong p-6 flex flex-col justify-between h-full"
            >
              <div>
                <h3 className="fla-display-h3 break-words">{service.title}</h3>
                <p className="mt-3 text-base leading-[1.6] text-[#4A5058] break-words">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#1F2328]/10">
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate(service.to)}
                  className="inline-flex items-center min-h-[44px] text-base font-semibold text-[#0B5CAB] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] rounded-lg px-1"
                >
                  {SITE_CONTENT.services.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
