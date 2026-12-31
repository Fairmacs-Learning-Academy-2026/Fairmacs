import React from 'react';
import { SITE_CONTENT } from '../../content/site';

export default function AboutAndVisionSection() {
  return (
    <>
      {/* SECTION 2: About the Academy */}
      <section
        id="about"
        aria-labelledby="fla-about-heading"
        className="fla-section"
      >
        <div className="fla-container">
          <div className="max-w-[70ch]">
            <h2 id="fla-about-heading" className="fla-display-h2">
              {SITE_CONTENT.about.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <div className="mt-5 space-y-4">
              {SITE_CONTENT.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.65] text-[#4A5058] text-justify"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Our Vision and Mission */}
      <section
        id="vision-mission"
        aria-labelledby="fla-vision-heading"
        className="fla-section"
      >
        <div className="fla-container">
          <h2 id="fla-vision-heading" className="fla-display-h2 mb-6 sm:mb-8">
            {SITE_CONTENT.visionMission.heading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
            {SITE_CONTENT.visionMission.items.map((item) => (
              <article
                key={item.title}
                className="glass glass--strong p-6 flex flex-col h-full"
              >
                <h3 className="fla-display-h3">{item.title}</h3>
                <p className="mt-3 text-base leading-[1.65] text-[#4A5058] max-w-[70ch]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
