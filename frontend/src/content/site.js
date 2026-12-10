/**
 * Fairmacs Learning Academy — Single Content & Brand Configuration (Pure JS)
 * Edit copy here without touching layout components.
 */

export const SITE_CONTENT = {
  brand: {
    name: 'Fairmacs Learning Academy',
    legalEntity: 'Fairmacs Shipping & Transport Services Pvt. Ltd.',
    tagline: 'Across All Boundaries',
    loginPath: '/login',
    catalogPath: '/courses',
    dashboardPath: '/dashboard',
  },

  contact: {
    fullAddress: 'New No 31, Moore Street, Chennai 600 001, India',
    email: 'info@fairmacs.com',
    phones: [
      { label: '+91-44-25210722', href: 'tel:+914425210722' },
      { label: '+91-44-49266699', href: 'tel:+914449266699' },
    ],
    websiteLabel: 'Fairmacs.com',
    websiteUrl: 'https://fairmacs.com',
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Principles', href: '#principles' },
  ],

  hero: {
    heading: 'Learn the way Fairmacs moves cargo with care.',
    paragraph:
      'Fairmacs Learning Academy brings the knowledge behind our one-stop logistics solutions to every team member, so each shipment, document and customer conversation reflects the same high standard.',
    primaryCta: 'Browse Courses',
    secondaryCta: 'Sign In',
    signedInCta: 'Continue Learning',
  },

  about: {
    heading: 'One company. One system. One standard.',
    paragraphs: [
      'The Fairmacs Group of Companies was founded in 1956, and its Logistics wing was established in 1989. Today we are experienced freight forwarders and consolidators with offices and dedicated partners across the world, offering complete door-to-door services through one company and one system network.',
      'That network works because our people share one way of working. The Academy exists to build that shared understanding, giving every employee a clear path to learn the processes, documentation, compliance rules and customer practices that make Fairmacs reliable.',
    ],
  },

  visionMission: {
    heading: 'Why we learn',
    items: [
      {
        title: 'Vision',
        description:
          'To be a leading logistics service provider by constantly innovating to build and operate an integrated world of logistics services that provides absolute customer satisfaction.',
      },
      {
        title: 'Mission',
        description:
          'To provide the customer a one-stop logistics solution, working in tandem with their business and giving the best possible solutions, whatever the need and however small the order, at the most reasonable and legitimate prices.',
      },
    ],
  },

  services: {
    heading: 'Learn every service we offer',
    intro:
      'Build practical knowledge across the full range of Fairmacs services, from the first booking to final delivery.',
    ctaLabel: 'Browse in Catalog',
    items: [
      {
        id: 'air-freight',
        title: 'Air Freight',
        description:
          'Understand air cargo movements, bookings and documentation, and how our global network supports fast, reliable shipments.',
        to: '/courses',
      },
      {
        id: 'sea-freight',
        title: 'Sea Freight',
        description:
          'Learn ocean freight processes, consolidation and shipping documents that keep containers and cargo moving on schedule.',
        to: '/courses',
      },
      {
        id: 'project-cargo',
        title: 'Project Cargo',
        description:
          'Learn how large, heavy and complex shipments are planned and moved with careful coordination.',
        to: '/courses',
      },
      {
        id: 'customs-clearance',
        title: 'Customs Clearance',
        description:
          'Follow import and export procedures, documentation and legal compliance requirements from start to finish.',
        to: '/courses',
      },
      {
        id: 'domestic-transportation',
        title: 'Domestic Transportation',
        description:
          'Learn road freight and trans-border distribution, and how we meet transit time needs cost-effectively.',
        to: '/courses',
      },
      {
        id: 'warehousing-distribution',
        title: 'Warehousing and Distribution',
        description:
          'Understand storage, handling and distribution, with an emphasis on compliance, safety, security and professionalism.',
        to: '/courses',
      },
      {
        id: 'india-ftwz',
        title: 'India Free Trade Warehousing Zone',
        description:
          'Learn how free trade warehousing supports flexible storage and distribution for international trade.',
        to: '/courses',
      },
    ],
  },

  expertise: {
    heading: 'Skills you will build',
    items: [
      {
        title: 'Multi-modal movements',
        description: 'Manage air, ocean and road movements through one point of contact.',
      },
      {
        title: 'Shipment management',
        description: 'Handle every activity under individual purchase orders.',
      },
      {
        title: 'Clear communication',
        description: 'Keep all parties informed throughout the shipment process.',
      },
      {
        title: 'Transparent documentation',
        description: 'Maintain accurate, open shipping records.',
      },
      {
        title: 'Cargo status updates',
        description: 'Provide continuous updates until the cargo reaches the end consignee.',
      },
    ],
  },

  // Learning paths omitted because /learning-paths is not an active route in this LMS.
  howLearningWorks: {
    heading: 'How learning works here',
    items: [
      {
        title: 'Foundation courses',
        description: 'Start with the essentials every Fairmacs team member needs.',
      },
      {
        title: 'Assigned and recommended courses',
        description:
          'Complete mandatory courses for your department and explore recommended ones for your role.',
      },
      {
        title: 'Progress and certificates',
        description:
          'Track your progress, keep a daily learning streak, and earn a certificate on eligible courses.',
      },
    ],
  },

  principles: {
    heading: 'The principles behind every course',
    items: [
      'We believe in intrapreneurship.',
      'Our customers always come first.',
      'We act as uninsured though insured.',
      'We stress legal compliance at all times.',
      'We ensure transparency in everything involved.',
      'We escalate any issue that looks obscure to a higher authority.',
    ],
  },

  leadership: {
    heading: 'Guided by experienced leadership',
    paragraph:
      'The company is led by three full-time directors, Mr. S. R. Shete, Mr. Sunil R. Shete and Mr. Anil P. Bakle, who bring extensive experience in logistics, trading and contract operations. They are supported by a team of dedicated professionals who adapt to the changing needs of customers. That experience is the foundation of what we teach.',
  },

  closingCta: {
    heading: 'Nothing is impossible when everyone is prepared.',
    paragraph:
      'Sign in to see your assigned courses, pick up where you left off, and keep building the skills that make Fairmacs a leading logistics service provider.',
    primaryCta: 'Sign In',
    signedInCta: 'Continue Learning',
    secondaryCta: 'Explore the Catalog',
  },
};
