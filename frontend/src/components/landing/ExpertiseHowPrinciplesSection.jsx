import React from 'react';
import { SITE_CONTENT } from '../../content/site';

export default function ExpertiseHowPrinciplesSection() {
  return (
    <>
      {/* SECTION 5: Logistics Expertise */}
      <section
        id="skills"
        aria-labelledby="fla-skills-heading"
        className="fla-section"
      >
        <div className="fla-container">
          <h2 id="fla-skills-heading" className="fla-display-h2 mb-6 sm:mb-8">
            {SITE_CONTENT.expertise.heading}
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {SITE_CONTENT.expertise.items.map((item) => (
              <li
                key={item.title}
                className="glass glass--strong p-6 flex flex-col h-full"
              >
                <h3 className="fla-display-h3">{item.title}</h3>
                <p className="mt-2.5 text-base leading-[1.6] text-[#4A5058]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 6: How Learning Works (Verified LMS Capabilities) */}
      <section
        id="how-it-works"
        aria-labelledby="fla-how-heading"
        className="fla-section"
      >
        <div className="fla-container">
          <h2 id="fla-how-heading" className="fla-display-h2 mb-6 sm:mb-8">
            {SITE_CONTENT.howLearningWorks.heading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {SITE_CONTENT.howLearningWorks.items.map((item) => (
              <article
                key={item.title}
                className="glass glass--strong p-6 flex flex-col h-full"
              >
                <h3 className="fla-display-h3">{item.title}</h3>
                <p className="mt-3 text-base leading-[1.6] text-[#4A5058]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Business Principles */}
      <section
        id="principles"
        aria-labelledby="fla-principles-heading"
        className="fla-section"
      >
        <div className="fla-container">
          <h2 id="fla-principles-heading" className="fla-display-h2 mb-6 sm:mb-8">
            {SITE_CONTENT.principles.heading}
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {SITE_CONTENT.principles.items.map((principle, index) => (
              <li
                key={index}
                className="glass glass--strong p-6 flex items-center h-full"
              >
                <p className="text-base font-semibold leading-[1.55] text-[#1F2328]">
                  {principle}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
