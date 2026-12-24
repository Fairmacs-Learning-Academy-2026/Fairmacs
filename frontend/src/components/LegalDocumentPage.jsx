import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, FileText, LogIn, Mail, MapPin, ShieldCheck } from 'lucide-react';
import '../styles/landing-glass.css';
import AmbientBackground from './landing/AmbientBackground';
import LightGlassFooter from './landing/LightGlassFooter';

const PRIVACY_SECTIONS = [
  {
    title: '1. Overview & Scope',
    body: 'Fairmacs Shipping & Transport Services Pvt. Ltd. ("Fairmacs", "we", "our") is committed to protecting the privacy and personal information of visitors to our public website and authorized users of Fairmacs Learning Academy. This Privacy Policy explains how information is collected, used, and safeguarded in connection with our logistics information pages and corporate learning portal.',
  },
  {
    title: '2. Information We Collect',
    body: 'When you browse our public pages, you may view information about Fairmacs and our logistics services without creating an account. If you contact us with an enquiry, we collect only the contact details and message you choose to share. For authorized Fairmacs employees and learners who sign in to Fairmacs Learning Academy, we process basic work profile details along with course enrollments, learning progress, assessment results, and completion records.',
  },
  {
    title: '3. How We Use Information',
    body: 'We use this information solely to respond to public enquiries, deliver Fairmacs Learning Academy training programs, record course completions and certifications, support internal operational and compliance standards, and maintain the reliability and security of the portal.',
  },
  {
    title: '4. Cookies & Site Preferences',
    body: 'The website uses essential session functionality needed to keep signed-in accounts working properly and to remember your cookie preference choices. Any optional site usage analytics are enabled only with your consent and are used strictly to improve user experience.',
  },
  {
    title: '5. Data Sharing, Confidentiality & Protection',
    body: 'Fairmacs does not sell, rent, or trade personal information to third parties. Access to learner and company records is restricted to authorized Fairmacs personnel for legitimate business, training, and administrative purposes. We maintain appropriate organizational and security safeguards in line with applicable Indian data protection laws, including the Digital Personal Data Protection Act, 2023.',
  },
  {
    title: '6. Data Retention, Updates & Contact',
    body: 'Information is retained only for as long as necessary to fulfill training, business, or legal obligations. Fairmacs may update this Privacy Policy from time to time as operational or regulatory needs evolve. For questions, corrections, or privacy requests, please contact Fairmacs Shipping & Transport Services Pvt. Ltd. at fla@fairmacs.com or at our Chennai office.',
  },
];

const TERMS_SECTIONS = [
  {
    title: '1. Acceptance & Scope',
    body: 'These Terms of Use govern your access to the public website and Fairmacs Learning Academy portal operated by Fairmacs Shipping & Transport Services Pvt. Ltd. ("Fairmacs"). By accessing or using this website, you agree to comply with these terms.',
  },
  {
    title: '2. Public Access & Authorized Accounts',
    body: 'Public pages describing Fairmacs and our logistics services are available for general informational browsing. Access to Fairmacs Learning Academy training workspaces is restricted to authorized Fairmacs personnel, who are responsible for keeping their sign-in credentials confidential and using their accounts solely for authorized company learning.',
  },
  {
    title: '3. Intellectual Property',
    body: 'All content on this website, including the Fairmacs name, logo, service descriptions, training materials, text, and graphics, is the property of Fairmacs Shipping & Transport Services Pvt. Ltd. and is protected by applicable intellectual property laws. Materials may not be copied, modified, republished, or distributed for external or commercial use without prior written permission from Fairmacs.',
  },
  {
    title: '4. Acceptable Use',
    body: 'You agree to use this website only for lawful purposes and in a manner that does not interfere with its normal operation, security, or availability to other visitors and learners.',
  },
  {
    title: '5. Updates, Disclaimers & Contact',
    body: 'Fairmacs may update website content, service descriptions, learning resources, and these Terms of Use at any time without prior notice. Public service descriptions are provided for general information and do not by themselves constitute a binding commercial contract. For questions regarding these terms, please contact fla@fairmacs.com.',
  },
];

export default function LegalDocumentPage({ type = 'privacy' }) {
  const navigate = useNavigate();
  const isPrivacy = type === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [type]);

  return (
    <div className="fla-daylight-root flex flex-col justify-between">
      <AmbientBackground />

      <header className="sticky top-0 z-40 fla-safe-top px-3 sm:px-6">
        <div className="mx-auto max-w-[1240px] glass glass--strong rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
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

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="fla-btn-secondary !py-2 !px-3.5 text-xs"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Home</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="fla-btn-primary !py-2 !px-4 text-xs"
            >
              <LogIn size={14} aria-hidden="true" />
              <span>Login</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6 py-12 sm:py-16">
        
        <h1 className="fla-display-h1 !text-4xl sm:!text-5xl mt-4">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
        </h1>

        {/* Document Switcher */}
        <div className="mt-6 inline-flex rounded-full glass-pill p-1">
          <button
            type="button"
            onClick={() => navigate('/privacy-policy')}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${isPrivacy ? 'bg-[#0B5CAB] text-white shadow-sm' : 'text-[#4A5058] hover:text-[#1F2328]'
              }`}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => navigate('/terms')}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${!isPrivacy ? 'bg-[#0B5CAB] text-white shadow-sm' : 'text-[#4A5058] hover:text-[#1F2328]'
              }`}
          >
            Terms of Use
          </button>
        </div>

        <div className="mt-10 space-y-5">
          {sections.map((section) => (
            <section key={section.title} className="glass glass--strong p-6 sm:p-7">
              <h2 className="fla-display-h3 !text-lg sm:!text-xl">{section.title}</h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5058]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <section className="mt-8 glass glass--strong p-6 sm:p-8 bg-white/80">
          <h2 className="fla-display-h3 mt-2">
            Fairmacs Shipping &amp; Transport Services Pvt. Ltd.
          </h2>
          <div className="mt-4 space-y-2 text-sm text-[#4A5058]">
            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#0B5CAB]" aria-hidden="true" />
              <span>
                No. 8, 34th Street, Ashok Nagar, Chennai – 600083.
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail size={16} className="shrink-0 text-[#0B5CAB]" aria-hidden="true" />
              <a
                href="mailto:fla@fairmacs.com"
                className="font-semibold text-[#0B5CAB] underline underline-offset-4"
              >
                fla@fairmacs.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <LightGlassFooter
        onNavigate={(path) => {
          navigate(path);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
      />
    </div>
  );
}
