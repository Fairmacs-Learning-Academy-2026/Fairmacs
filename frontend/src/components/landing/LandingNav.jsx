import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE_CONTENT } from '../../content/site';
import { ease, usePrefersReducedMotion } from './motionHooks';

export default function LandingNav({ onPrimaryCtaClick }) {
  const navigate = useNavigate();
  const reduced = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => setMounted(true));
    if (typeof window === 'undefined') return () => cancelAnimationFrame(rafId);
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const scrollToAnchor = (href) => {
    setMobileOpen(false);
    const id = String(href || '').replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <header
      style={
        reduced
          ? undefined
          : {
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translate3d(0, 0, 0)' : 'translate3d(0, -16px, 0)',
              transition: `opacity 420ms ${ease.out} 60ms, transform 420ms ${ease.out} 60ms`,
            }
      }
      className="sticky top-0 z-40 w-full fla-safe-top px-2 sm:px-3"
    >
      <div
        style={{ borderRadius: '18px' }}
        className={`w-full rounded-[18px] border transition-all duration-300 ${
          scrolled
            ? 'glass glass--strong py-2.5 shadow-lg'
            : 'glass py-3 shadow-sm'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            className="flex items-center text-left rounded-full select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
            style={{ WebkitTouchCallout: 'none' }}
            aria-label="Fairmacs"
          >
            <img
              src="/fairmacs-header-logo.png"
              alt="FAIRMACS"
              draggable={false}
              className="h-8 sm:h-10 w-auto object-contain block pointer-events-none select-none"
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav aria-label="Primary sections" className="hidden lg:flex items-center gap-1">
            {SITE_CONTENT.navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollToAnchor(link.href)}
                className="fla-nav-link rounded-full px-4 py-2 text-sm font-semibold text-[#4A5058] transition"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="fla-mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full bg-white/75 border border-white/90 text-[#1F2328] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div
          id="fla-mobile-nav-drawer"
          className="lg:hidden mt-2 w-full glass glass--strong rounded-3xl p-4 space-y-1.5"
        >
          {SITE_CONTENT.navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollToAnchor(link.href)}
              className="flex w-full items-center rounded-2xl px-4 py-3 text-left text-base font-semibold text-[#1F2328] active:bg-white/80"
            >
              <span>{link.label}</span>
            </button>
          ))}

          <div className="pt-2 border-t border-black/5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPrimaryCtaClick();
              }}
              className="fla-btn-primary w-full justify-center min-h-[44px] text-sm"
            >
              <span>{SITE_CONTENT.hero.primaryCta}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
