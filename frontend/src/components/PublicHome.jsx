import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/landing-glass.css';
import { SITE_CONTENT } from '../content/site';
import { useAuth } from '../context/AuthContext';
import { trackEvent } from '../utils/analytics';
import AmbientBackground from './landing/AmbientBackground';
import CursorLight from './landing/CursorLight';
import LandingNav from './landing/LandingNav';
import LandingHero from './landing/LandingHero';
import PartnersLogoStrip from './landing/PartnersLogoStrip';
import AboutAndVisionSection from './landing/AboutAndVisionSection';
import ServicesGridSection from './landing/ServicesGridSection';
import ExpertiseHowPrinciplesSection from './landing/ExpertiseHowPrinciplesSection';
import LeadershipAndClosingSection from './landing/LeadershipAndClosingSection';
import LightGlassFooter from './landing/LightGlassFooter';
import EducationalOrgJsonLd from './landing/EducationalOrgJsonLd';
import LandingChatbot from './landing/LandingChatbot';

export default function PublicHome() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const hashId = String(location.hash || '').replace(/^#/, '');
    if (!hashId) return undefined;

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    const scrollToTarget = () => {
      const target = document.getElementById(hashId);
      if (!target) return false;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      return true;
    };

    let timeoutId;
    const rafId = window.requestAnimationFrame(() => {
      if (!scrollToTarget()) {
        timeoutId = window.setTimeout(scrollToTarget, 80);
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [location.hash, location.key]);

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const goToLogin = () => {
    trackEvent('public_login_cta_click', { location: 'landing_home' });
    handleNavigate(SITE_CONTENT.brand.loginPath);
  };

  const goToCatalog = () => {
    trackEvent('public_catalog_cta_click', { location: 'landing_home' });
    handleNavigate(SITE_CONTENT.brand.catalogPath);
  };

  const goToDashboard = () => {
    handleNavigate(SITE_CONTENT.brand.dashboardPath);
  };

  return (
    <div className="fla-daylight-root">
      <EducationalOrgJsonLd />

      {/* Skip-to-content Accessibility Link */}
      <a
        href="#fla-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 fla-btn-primary text-xs"
      >
        Skip to main content
      </a>

      {/* Ambient Daylight Glass Background */}
      <AmbientBackground />
      <CursorLight />

      {/* Sticky Navigation */}
      <LandingNav onPrimaryCtaClick={goToCatalog} />

      <main id="fla-main-content">
        {/* Section 1: Hero */}
        <LandingHero
          isAuthenticated={isAuthenticated}
          onBrowseCourses={goToCatalog}
          onSignIn={goToLogin}
          onContinueLearning={goToDashboard}
        />

        {/* Affiliations & Certifications Logo Strip */}
        <PartnersLogoStrip />

        {/* Section 2: About the Academy & Section 3: Vision and Mission */}
        <AboutAndVisionSection />

        {/* Section 4: Learn Our Services */}
        <ServicesGridSection onNavigate={handleNavigate} />

        {/* Section 5: Logistics Expertise, Section 6: How Learning Works, Section 7: Business Principles */}
        <ExpertiseHowPrinciplesSection />

        {/* Section 8: Leadership & Section 9: Closing Call to Action */}
        <LeadershipAndClosingSection
          isAuthenticated={isAuthenticated}
          onSignIn={goToLogin}
          onContinueLearning={goToDashboard}
          onExploreCatalog={goToCatalog}
        />
      </main>

      {/* Section 10: Footer */}
      <LightGlassFooter onNavigate={handleNavigate} />

      {/* Floating Glassmorphic AI Assistant */}
      <LandingChatbot onNavigate={handleNavigate} />
    </div>
  );
}
