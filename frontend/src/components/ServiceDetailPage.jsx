import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../styles/landing-glass.css';
import { SITE_CONTENT } from '../content/site';
import AmbientBackground from './landing/AmbientBackground';
import CursorLight from './landing/CursorLight';
import LandingNav from './landing/LandingNav';
import LightGlassFooter from './landing/LightGlassFooter';
import LandingChatbot from './landing/LandingChatbot';

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams();
  const navigate = useNavigate();
  const service = serviceSlug ? SITE_CONTENT.serviceDetails?.[serviceSlug] : null;

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const otherServices = SITE_CONTENT.services.items.filter(
    (item) => item.to !== `/services/${serviceSlug}`
  );

  return (
    <div className="fla-daylight-root">
      <AmbientBackground />
      <CursorLight />

      <LandingNav onPrimaryCtaClick={() => handleNavigate(SITE_CONTENT.brand.catalogPath)} />

      <main className="relative z-10 py-10 sm:py-14">
        <div className="fla-container">
          <div className="mb-6">
            <button
              type="button"
              onClick={() => handleNavigate('/')}
              className="fla-btn-secondary !py-2 !px-4 min-h-[44px] text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
            >
              Back to Home
            </button>
          </div>

          {!service ? (
            <section className="glass glass--strong p-6 sm:p-10 max-w-[70ch]">
              <h1 className="fla-display-h1">Service not found</h1>
              <p className="mt-4 text-base leading-[1.6] text-[#4A5058]">
                The requested service page could not be found. Return to the home page to explore all Fairmacs services.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => handleNavigate('/')}
                  className="fla-btn-primary min-h-[44px]"
                >
                  Back to Home
                </button>
              </div>
            </section>
          ) : (
            <div className="space-y-8">
              {/* Service Hero Header & Relatable Image */}
              <section aria-labelledby="fla-service-detail-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 max-w-[70ch]">
                  <h1 id="fla-service-detail-heading" className="fla-display-h1">
                    {service.title}
                  </h1>
                  {service.subtitle && (
                    <p className="mt-3 text-lg sm:text-xl font-semibold text-[#0B5CAB]">
                      {service.subtitle}
                    </p>
                  )}
                  <div className="mt-4 space-y-4">
                    {service.introParagraphs.map((paragraph, idx) => (
                      <p key={idx} className="text-base leading-[1.65] text-[#4A5058]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {service.image && (
                  <div className="lg:col-span-5">
                    <div className="glass glass--strong p-3">
                      <img
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        className="w-full aspect-[16/10] object-cover rounded-2xl"
                      />
                    </div>
                  </div>
                )}
              </section>

              {/* Service Subsections (Capabilities, Exports/Imports, Equipment, etc.) */}
              {service.sections && service.sections.length > 0 && (
                <section aria-label="Service details" className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                  {service.sections.map((section) => (
                    <article
                      key={section.heading}
                      className={`glass glass--strong p-6 flex flex-col h-full ${
                        section.bullets && section.bullets.length > 10 ? 'md:col-span-2' : ''
                      }`}
                    >
                      <h2 className="fla-display-h3">{section.heading}</h2>

                      {section.paragraphs && section.paragraphs.length > 0 && (
                        <div className="mt-3 space-y-3 max-w-[70ch]">
                          {section.paragraphs.map((p, idx) => (
                            <p key={idx} className="text-base leading-[1.6] text-[#4A5058]">
                              {p}
                            </p>
                          ))}
                        </div>
                      )}

                      {section.bullets && section.bullets.length > 0 && (
                        <ul
                          className={`mt-4 gap-x-6 gap-y-2 text-base leading-[1.55] text-[#4A5058] list-disc pl-5 ${
                            section.bullets.length > 10
                              ? 'grid grid-cols-1 md:grid-cols-2'
                              : 'space-y-2'
                          }`}
                        >
                          {section.bullets.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </section>
              )}

              {/* Explore Other Services */}
              <section aria-labelledby="fla-other-services-heading" className="pt-4">
                <h2 id="fla-other-services-heading" className="fla-display-h3 mb-4">
                  Explore other services
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                  {otherServices.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavigate(item.to)}
                      className="glass glass--strong p-5 text-left flex flex-col justify-between h-full min-h-[44px] hover:border-[#0B5CAB]/40 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
                    >
                      <span className="text-base font-bold text-[#1F2328]">{item.title}</span>
                      <span className="mt-2 text-sm font-semibold text-[#0B5CAB]">
                        {SITE_CONTENT.services.ctaLabel}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </main>

      <LightGlassFooter onNavigate={handleNavigate} />

      <LandingChatbot onNavigate={handleNavigate} />
    </div>
  );
}
