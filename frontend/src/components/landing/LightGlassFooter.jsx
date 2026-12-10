import React from 'react';
import FairmacsEmblem from '../FairmacsEmblem';
import { SITE_CONTENT } from '../../content/site';
import { usePrefersReducedMotion } from './motionHooks';

export default function LightGlassFooter({ onNavigate }) {
  const reduced = usePrefersReducedMotion();
  const year = new Date().getFullYear();

  const scrollToSection = (href) => {
    const id = String(href || '').replace(/^#/, '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    } else if (onNavigate) {
      onNavigate('/');
    }
  };

  return (
    <footer
      aria-label="Fairmacs Learning Academy Footer"
      className="relative z-10 mt-8 bg-white/75 backdrop-blur-md border-t border-[#1F2328]/10 fla-safe-bottom"
    >
      <div className="fla-container py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#1F2328]/10">
          {/* Brand & Registered Corporate HQ */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#1F2328]/10 shrink-0">
                <FairmacsEmblem size={24} fill="#0B5CAB" />
              </span>
              <div>
                <div className="text-base font-bold tracking-tight text-[#1F2328]">
                  {SITE_CONTENT.brand.name}
                </div>
                <div className="text-sm text-[#4A5058]">
                  {SITE_CONTENT.brand.tagline}
                </div>
              </div>
            </div>

            <address className="not-italic space-y-1.5 text-sm leading-[1.6] text-[#4A5058]">
              <div className="font-semibold text-[#1F2328]">
                {SITE_CONTENT.brand.legalEntity}
              </div>
              <div>{SITE_CONTENT.contact.fullAddress}</div>
              <div>
                <a
                  href={`mailto:${SITE_CONTENT.contact.email}`}
                  className="font-semibold text-[#0B5CAB] hover:underline"
                >
                  {SITE_CONTENT.contact.email}
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                {SITE_CONTENT.contact.phones.map((phone, idx) => (
                  <React.Fragment key={phone.label}>
                    {idx > 0 && <span aria-hidden="true">/</span>}
                    <a
                      href={phone.href}
                      className="font-medium text-[#1F2328] hover:text-[#0B5CAB] hover:underline"
                    >
                      {phone.label}
                    </a>
                  </React.Fragment>
                ))}
              </div>
              <div>
                <a
                  href={SITE_CONTENT.contact.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0B5CAB] hover:underline"
                >
                  {SITE_CONTENT.contact.websiteLabel}
                </a>
              </div>
            </address>
          </div>

          {/* Sitemap: Academy Sections */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#1F2328] mb-3">
              Academy
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONTENT.navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.href)}
                    className="font-medium text-[#4A5058] hover:text-[#0B5CAB] transition text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate(SITE_CONTENT.brand.catalogPath)}
                  className="font-medium text-[#4A5058] hover:text-[#0B5CAB] transition text-left"
                >
                  {SITE_CONTENT.hero.primaryCta}
                </button>
              </li>
            </ul>
          </div>

          {/* Portals & Legal */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#1F2328] mb-3">
              Portal &amp; Governance
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate(SITE_CONTENT.brand.loginPath)}
                  className="font-semibold text-[#0B5CAB] hover:underline text-left"
                >
                  Sign In
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('/privacy-policy')}
                  className="font-medium text-[#4A5058] hover:text-[#0B5CAB] transition text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('/terms')}
                  className="font-medium text-[#4A5058] hover:text-[#0B5CAB] transition text-left"
                >
                  Terms of Use
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#4A5058]">
          <span>
            © {year} {SITE_CONTENT.brand.legalEntity} All rights reserved.
          </span>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
            }
            aria-label="Scroll back to top"
            className="fla-btn-secondary !py-2 !px-4 min-h-[44px] text-sm"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
