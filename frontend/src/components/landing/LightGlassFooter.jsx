import React from 'react';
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
      className="relative z-10 mt-4 bg-white/75 backdrop-blur-md border-t border-[#1F2328]/10 fla-safe-bottom"
    >
      <div className="fla-container py-5 sm:py-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-4 border-b border-[#1F2328]/10">
          {/* Brand & Contact */}
          <div className="md:col-span-6 space-y-2">
            <div
              className="flex items-center select-none"
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
              style={{ WebkitTouchCallout: 'none' }}
            >
              <img
                src="/fairmacs-header-logo.png"
                alt="FAIRMACS"
                draggable={false}
                className="h-7 sm:h-8 w-auto object-contain block pointer-events-none select-none"
              />
            </div>

            <address className="not-italic space-y-1 text-xs sm:text-sm leading-snug text-[#4A5058]">
              <div className="font-semibold text-[#1F2328]">Contact</div>
              <div className="font-medium text-[#1F2328]">
                {SITE_CONTENT.brand.legalEntity}
              </div>
              <div className="max-w-[56ch]">{SITE_CONTENT.contact.fullAddress}</div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5">
                <a
                  href={`mailto:${SITE_CONTENT.contact.email}`}
                  className="font-semibold text-[#0B5CAB] hover:underline"
                >
                  {SITE_CONTENT.contact.email}
                </a>
                <span aria-hidden="true" className="text-[#4A5058]/50">·</span>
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

          {/* Academy Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[#1F2328] mb-2">
              Academy
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-4 gap-y-1.5 text-xs sm:text-sm">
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

          {/* Portal & Governance */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold text-[#1F2328] mb-2">
              Portal &amp; Governance
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm">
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
        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#4A5058]">
          <span>
            © {year} {SITE_CONTENT.brand.legalEntity} All rights reserved.
          </span>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
            }
            aria-label="Scroll back to top"
            className="fla-btn-secondary !py-1.5 !px-3.5 min-h-[44px] text-xs sm:text-sm"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
