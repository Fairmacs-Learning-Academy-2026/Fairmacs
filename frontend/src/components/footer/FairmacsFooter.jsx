import React from 'react';
import { useNavigate } from 'react-router-dom';
import FairmacsEmblem from '../FairmacsEmblem';
import { SITE_CONTENT } from '../../content/site';

const ROLE_DASHBOARD_LINKS = {
  EMPLOYEE: [
    { label: 'My Learning', path: '/dashboard' },
    { label: 'Progress Hub', path: '/progress' },
    { label: 'Course Catalog', path: '/courses' },
    { label: 'Certificates', path: '/certificates' },
    { label: 'Notifications', path: '/notifications' },
    { label: 'Profile', path: '/profile' },
  ],
  MANAGER: [
    { label: 'Team Compliance', path: '/manager' },
    { label: 'Course Catalog', path: '/courses' },
    { label: 'Policies & Agreements', path: '/manager/policies' },
    { label: 'Team Reports', path: '/reports' },
    { label: 'Training Calendar', path: '/training-calendar' },
    { label: 'Profile', path: '/profile' },
  ],
  TRAINER: [
    { label: 'Trainer Overview', path: '/trainer' },
    { label: 'Course Catalog', path: '/courses' },
    { label: 'Drafts', path: '/drafts' },
    { label: 'Training Analytics', path: '/reports' },
    { label: 'Training Calendar', path: '/training-calendar' },
    { label: 'Profile', path: '/profile' },
  ],
  HR_ADMIN: [
    { label: 'HR Overview', path: '/hr/overview' },
    { label: 'Employees', path: '/hr/employees' },
    { label: 'Policies & Agreements', path: '/hr/policies' },
    { label: 'HR Analytics', path: '/hr/reports' },
    { label: 'System Settings', path: '/hr/settings' },
    { label: 'Profile', path: '/profile' },
  ],
};

const ROLE_LABELS = {
  EMPLOYEE: 'Employee Workspace',
  MANAGER: 'Manager Workspace',
  TRAINER: 'Trainer Workspace',
  HR_ADMIN: 'HR Administration',
};

export default function FairmacsFooter({
  role = 'EMPLOYEE',
  onNavigate,
}) {
  const navigate = useNavigate();
  const normalizedRole = String(role || 'EMPLOYEE').toUpperCase();
  const workspaceLinks = ROLE_DASHBOARD_LINKS[normalizedRole] || ROLE_DASHBOARD_LINKS.EMPLOYEE;
  const workspaceLabel = ROLE_LABELS[normalizedRole] || ROLE_LABELS.EMPLOYEE;
  const currentYear = new Date().getFullYear();

  const handleNavigate = (path) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      navigate(path);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer
      aria-label="Fairmacs Dashboard Footer"
      className="w-full mt-10 border-t border-[#E2E8F0]/90 bg-white/90 backdrop-blur-md text-[#172B4D]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-9 sm:py-11">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E2E8F0]">
          {/* Brand & Registered Corporate HQ */}
          <div className="md:col-span-6 space-y-3.5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F7FC] border border-[#E2E8F0] shrink-0">
                <FairmacsEmblem size={24} fill="#1677FF" />
              </span>
              <div>
                <div className="text-base font-bold tracking-tight text-[#172B4D]">
                  {SITE_CONTENT.brand.name}
                </div>
                <div className="text-sm text-[#475569]">
                  {workspaceLabel}
                </div>
              </div>
            </div>

            <address className="not-italic space-y-1.5 text-sm leading-[1.6] text-[#475569]">
              <div className="font-semibold text-[#172B4D]">
                {SITE_CONTENT.brand.legalEntity}
              </div>
              <div>{SITE_CONTENT.contact.fullAddress}</div>
              <div>
                <a
                  href={`mailto:${SITE_CONTENT.contact.email}`}
                  className="font-semibold text-[#1677FF] hover:underline"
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
                      className="font-medium text-[#172B4D] hover:text-[#1677FF] hover:underline"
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
                  className="font-semibold text-[#1677FF] hover:underline"
                >
                  {SITE_CONTENT.contact.websiteLabel}
                </a>
              </div>
            </address>
          </div>

          {/* Role Workspace Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#172B4D] mb-3">
              Workspace
            </h3>
            <ul className="space-y-2 text-sm">
              {workspaceLinks.map((link) => (
                <li key={link.path}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(link.path)}
                    className="font-medium text-[#475569] hover:text-[#1677FF] transition text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Governance */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-[#172B4D] mb-3">
              Governance
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('/privacy-policy')}
                  className="font-medium text-[#475569] hover:text-[#1677FF] transition text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('/terms')}
                  className="font-medium text-[#475569] hover:text-[#1677FF] transition text-left"
                >
                  Terms of Use
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#475569]">
          <span>
            © {currentYear} {SITE_CONTENT.brand.legalEntity} All rights reserved.
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full border border-[#E2E8F0] bg-[#F2F7FC] text-sm font-semibold text-[#172B4D] hover:border-[#1677FF] hover:text-[#1677FF] transition"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
