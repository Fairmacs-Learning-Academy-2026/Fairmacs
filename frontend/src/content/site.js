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
    fullAddress:
      'No. 8, 34th Street, Ashok Nagar, Chennai – 600083.',
    email: 'fla@fairmacs.com',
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
      'Fairmacs Learning Academy brings the knowledge behind our one-stop logistics solutions to every team member. So each shipment, document and customer conversation reflects the same high standard.',
    primaryCta: 'Browse Courses',
    secondaryCta: 'Sign In',
    signedInCta: 'Continue Learning',
  },

  partners: [
    { id: 'sla', src: '/images/partners/sla.webp', alt: 'Singapore Logistics Association' },
    { id: 'aon', src: '/images/partners/aon.webp', alt: 'AeroOceanNetwork (AON)' },
    { id: 'iso-27001', src: '/images/partners/iso-27001.webp', alt: 'ISO 27001:2005 UKAS Management Systems' },
    { id: 'ffi', src: '/images/partners/ffi.webp', alt: 'Freight Forwarders Association' },
    { id: 'wca', src: '/images/partners/wca.webp', alt: 'WCA — Leading the World in Logistics Partnering' },
    { id: 'amtoi', src: '/images/partners/amtoi.webp', alt: 'AMTOI — Catalysing Multimodalism' },
    { id: 'iata', src: '/images/partners/iata.webp', alt: 'IATA — International Air Transport Association' },
    { id: 'iso-9001', src: '/images/partners/iso-9001.webp', alt: 'ISO 9001 Quality System Certification — DNV' },
    { id: 'xlp', src: '/images/partners/xlp.webp', alt: 'XLP Projects Network' },
  ],

  about: {
    headingLines: [
      'One company.',
      'One system.',
      'One standard.',
    ],
    paragraphs: [
      'The Fairmacs Group of Companies was founded in 1956 and its Logistics wing was established in 1989. Today we are experienced freight forwarders and consolidators with offices and dedicated partners across the world, offering complete door-to-door services through one company and one system network.',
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
    ctaLabel: 'View Service Details',
    items: [
      {
        id: 'air-freight',
        title: 'Air Freight',
        description:
          'Understand air cargo movements, bookings and documentation, and how our global network supports fast, reliable shipments.',
        image: '/images/services/air-freight.jpg',
        imageAlt: 'Cargo aircraft being loaded with wrapped air freight pallets at sunset',
        to: '/services/air-freight',
      },
      {
        id: 'sea-freight',
        title: 'Sea Freight',
        description:
          'Learn ocean freight processes, consolidation and shipping documents that keep containers and cargo moving on schedule.',
        image: '/images/services/sea-freight.jpg',
        imageAlt: 'Aerial view of a container vessel sailing across open blue ocean water',
        to: '/services/sea-freight',
      },
      {
        id: 'project-cargo',
        title: 'Project Cargo',
        description:
          'Learn how large, heavy and complex shipments are planned and moved with careful coordination.',
        image: '/images/services/project-cargo.jpg',
        imageAlt: 'Port gantry crane loading heavy steel coils onto a multi-axle flatbed trailer beside a vessel',
        to: '/services/project-cargo',
      },
      {
        id: 'customs-clearance',
        title: 'Customs Clearance',
        description:
          'Follow import and export procedures, documentation and legal compliance requirements from start to finish.',
        image: '/images/services/customs-clearance.jpg',
        imageAlt: 'Port logistics inspectors in safety vests reviewing stacked shipping containers',
        to: '/services/customs-clearance',
      },
      {
        id: 'domestic-transportation',
        title: 'Domestic Transportation',
        description:
          'Learn road freight and trans-border distribution, and how we meet transit time needs cost-effectively.',
        image: '/images/services/domestic-transportation.jpg',
        imageAlt: 'Commercial freight truck transporting cargo along a clear highway',
        to: '/services/domestic-transportation',
      },
      {
        id: 'warehousing-distribution',
        title: 'Warehousing and Distribution',
        description:
          'Understand storage, handling and distribution, with an emphasis on compliance, safety, security and professionalism.',
        image: '/images/services/warehousing-distribution.jpg',
        imageAlt: 'Modern logistics warehouse interior with organized high-bay pallet racking',
        to: '/services/warehousing-and-distribution',
      },
      {
        id: 'coastal-cargo',
        title: 'Coastal Cargo',
        description:
          'Being a vessel operator, we have exhaustive knowledge and experience in handling Breakbulk, Special Equipments.',
        image: '/images/services/coastal-cargo.jpg',
        imageAlt: 'Coastal cargo vessel assisted by tugboats alongside dockside cranes and containers',
        to: '/services/coastal-cargo',
      },
      {
        id: 'vessel-chartering',
        title: 'Vessel Chartering',
        description:
          'You can opt for dedicated platforms from the advantages related to shared surfaces, resources and equipment.',
        image: '/images/services/vessel-chartering.jpg',
        imageAlt: 'Chartered cargo vessel sailing across coastal waters at sunset',
        to: '/services/vessel-chartering',
      },
    ],
  },

  serviceDetails: {
    'sea-freight': {
      slug: 'sea-freight',
      title: 'Sea Freight',
      subtitle: 'Discover our capabilities and network',
      image: '/images/services/sea-freight.jpg',
      imageAlt: 'Aerial view of a container vessel sailing across open blue ocean water',
      introParagraphs: [
        'Fairmacs is connected globally through a very proactive network of overseas partners that are the leading names in the industry in their respective countries. This allows ourselves to provide a truly global and integrated logistics and supply chain that will bring businesses closer together.',
        'Fairmacs has put into place systems that are second to none and today each and every customer of Fairmacs can electronically monitor cargo movement, both in inbound and outbound, allowing for a great degree of flexibility in their own individual business. Before your vessel arrives, over 120 people work in tandem to clear customs, excise, port, and other formalities. When it docks, our Customs clearance division swiftly moves and transports your cargo to its destination.',
      ],
      sections: [
        {
          heading: 'Exports',
          bullets: [
            'Weekly FCL & LCL to destinations all over the world',
            'Weekly Direct Consolidation services to Colombo, Singapore, Dubai, Dammam, Felixstowe, Hamburg, Rotterdam, New York, Houston & Los Angeles.',
            'Multimodal Bill of lading',
            'Door-to-door pick-up and delivery',
            'Specialist in providing DDU & DDP services to Europe, USA & Canada',
            'Worldwide network of agents aiding Cross country shipment',
            'L/C documentation support and consultancy',
            'Cargo Insurance services at competitive costs',
            'Online Cargo tracking system',
            'Service Contracts with carriers on the USA & Canada Trade lanes',
          ],
        },
        {
          heading: 'Imports',
          bullets: [
            'Managing multi-modal movements through one contact',
            'Fixed Weekly Departures',
            'Direct Routings',
            'Choice of Carriers',
            'Choice of Transit Times',
            'Competitive Transit Times',
            'Competitive Freight Rate, Ex-Works & Destination Charges',
            'Prompt Connections at Transshipment Ports',
            'Pre-Booked space on Carriers',
            'Thorough Bill Of Lading',
            'FCL Service from worldwide ports',
            'Delivery order under one roof',
          ],
        },
      ],
    },
    'air-freight': {
      slug: 'air-freight',
      title: 'Air Freight',
      subtitle: 'Global air cargo capabilities',
      image: '/images/services/air-freight.jpg',
      imageAlt: 'Cargo aircraft being loaded with wrapped air freight pallets at sunset',
      introParagraphs: [
        'Fairmacs Logistics provides air cargo services across the world; North America, Latin and South America, the Far and Middle East, Indian Sub-Continent, Europe, Australia and New Zealand, and South Africa to name a few places of service.',
      ],
      sections: [
        {
          heading: 'Consolidation',
          paragraphs: [
            'Fairmacs logistics Air Consolidation Service provides competitive rates, efficient transit times, multiple Airline options and flight schedules as well as shipment tracking from the booking stage to the delivery at the destination specified. Above all, we take up the responsibility of your shipments and its safe delivery as per your requirements.',
          ],
        },
        {
          heading: 'Key Carrier Partnerships',
          paragraphs: [
            'Our company partners with key carriers who offer the most consistent transit and largest lift. Because we contract with these carriers, we gain leverage in both space allocation and pricing. To offer the most direct, economical route for your cargo, we have contracted with multiple carriers. This allows us a lot of flexibility with respect to route and price.',
            'For measured cycle times in every shipment, we partner with the carriers to ensure that our high standards of on-time delivery are met. We include our customers in this process by providing tracking information.',
          ],
        },
        {
          heading: 'Direct IATA forwarder',
          paragraphs: [
            'Fairmacs is an IATA certified agent. We hold Air waybills of all IATA airlines and enjoy direct benefits of contractual rates with many major airlines.',
          ],
        },
        {
          heading: 'Sea + Air',
          paragraphs: [
            'In order to bridge the gap between time and cost, Fairmacs offers customers Air-Sea shipments. We have the specialization and experience to offer this service to our customers. Shipments moving on Fairmacs Sea+Air service use premium ocean and air carriers and move completely within our global network of offices. Fairmacs is capable of handling these shipments from start to finish thanks to its experience and expertise in the field.',
          ],
        },
        {
          heading: 'Charters',
          paragraphs: [
            'Our charter expertise allows customers to choose from viable alternatives to scheduled airlines movements. Fairmacs Air Charter program provides customized solutions when commercial airline capacity alone cannot adequately service your special requirements.',
          ],
        },
        {
          heading: 'Export Documents',
          paragraphs: [
            'As a company which offers full service capabilities with flexibility, Fairmacs can handle all components of your shipments - documentation, conformance to Customs regulations and the air transportation required for exporting your shipments from your door to your customer door, anywhere in the world.',
          ],
        },
        {
          heading: 'Freight Visibility',
          paragraphs: [
            'Our tracking and tracing system is second to none. Views into your shipment can be done in near real time by using our tracking link. Critical information about your shipment can be displayed or downloaded, giving you the tools and the information to make time sensitive decisions.',
          ],
        },
        {
          heading: 'Our services include and are not limited to the following',
          bullets: [
            'Airport to airport',
            'Airport to door',
            'Consolidation',
            'Dangerous Goods Handling',
            'Handling of sensitive/dangerous goods',
            'Door to airport services',
            'Door to door services',
            'Free Domicile',
            'Fixed Departures',
            'Pre-Booked Space',
            'Guaranteed space to all destinations',
            'Regular Import Consolidation from U.S.A., Europe and Far East',
            'Direct Routings',
            'Fastest Transit Times',
            'Competitive Rate Structure',
            'Ex-Works through Our Own Depots',
            'Self-Handling At Our Own Warehouse',
            'Cost-effective rates for both Export and Import',
            'Airline insurance',
            'Arranging inland transportation and local drayage to gateway airports',
            'Export packaging and labeling',
            'Technical support to negotiate Letters of Credit',
          ],
        },
      ],
    },
    'project-cargo': {
      slug: 'project-cargo',
      title: 'Project Cargo',
      subtitle: 'Over-sized and break-bulk cargo solutions',
      image: '/images/services/project-cargo.jpg',
      imageAlt: 'Port gantry crane loading heavy steel coils onto a multi-axle flatbed trailer beside a vessel',
      introParagraphs: [
        'Fairmacs provides solutions to move over-sized cargo and break-bulk shipments. Growing FCL volumes enable us to offer innovative transportation solutions. Having explored this domain for the past 10 years, we understand cargo like nobody else can. We have successfully moved the special equipment listed below.',
      ],
      sections: [
        {
          heading: 'Project & OOG Movements',
          bullets: [
            'Pipes',
            'Pleasure Boats, Yachts, Government Patrol boats',
            'Oil Well Equipment',
            'Mining Machinery',
            'Cross ocean fiber optic cable Drums',
            'Gensets (Bare & Crated) & Electrical Machinery',
            'Heavy Steel Drums 80 MT and 90 MT',
            'Flow Metering System',
          ],
        },
      ],
    },
    'customs-clearance': {
      slug: 'customs-clearance',
      title: 'Custom Clearance',
      subtitle: 'Compliant customs, excise and port clearance',
      image: '/images/services/customs-clearance.jpg',
      imageAlt: 'Port logistics inspectors in safety vests reviewing stacked shipping containers',
      introParagraphs: [
        'Experience & in-depth knowledge of the process involved is the key to ensure quick Customs Clearance of shipments. Over 120 well-experienced people work in tandem to meet the requirements of customs, excise, port, and other formalities these procedures demand. Fairmacs, with over 25 years of operation in this field, is well versed with the laws and regulations of the Indian Customs and Port authorities including the latest version of the EDI online filings systems with Customs to ensure that your shipments are cleared at the earliest and in the most cost effective way.',
        'We specialize in clearing Over Dimensional Cargo, Project Goods, Machinery, Spares, Ship stores, Duty free goods & Raw Materials under various schemes like EOU, EPCG, SFIS, FMS, Advance authorization & SEZ / STP Clearances.',
      ],
      sections: [],
    },
    'domestic-transportation': {
      slug: 'domestic-transportation',
      title: 'Domestic Transportation',
      subtitle: 'Road, rail and multimodal inland movement',
      image: '/images/services/domestic-transportation.jpg',
      imageAlt: 'Commercial freight truck transporting cargo along a clear highway',
      introParagraphs: [
        'We provide domestic transportation facilities to suit our customer requirements with our own/chartered fleet. We are equipped to handle any category of cargo depending on the rules and regulations followed at the place of service.',
        'Domestic transportation includes movement by road, rail and even barges or a combination of any of these to meet our customer delivery needs.',
        'We regularly move commodities such as cement, steel, heavy machinery, chemicals, consumer durables and consumables safely within a time bound delivery schedule.',
      ],
      sections: [],
    },
    'warehousing-and-distribution': {
      slug: 'warehousing-and-distribution',
      title: 'Warehousing and Distribution',
      subtitle: 'Bonded, non-bonded and temperature-controlled storage',
      image: '/images/services/warehousing-distribution.jpg',
      imageAlt: 'Modern logistics warehouse interior with organized high-bay pallet racking',
      introParagraphs: [
        'Warehousing and distribution requirements are a part of the cluster of services provided by us. We have Closed & Open storage areas around most Indian ports. Maintaining a clean and safe environment for the stored goods is of utmost priority to us. We hence employ state-of-the-art equipment and 24 hours security. Fairmacs provides customs bonding facilities and facilitates Inventory visibility through its 3PL software.',
      ],
      sections: [
        {
          heading: 'Key Capabilities',
          bullets: [
            'Maintains leased, open & covered Warehouses and Temperature controlled Warehouses at all major Sea ports & Airports, ICDs & SEZ.',
            'Clean & safe environment for stored goods.',
            'Specializes in Bonded & Non Bonded warehouse solutions.',
            'Our strong global freight-forwarding network is an added advantage while delivering customized supply-chain solutions.',
            '24x7 security systems in place at all of our facilities.',
            'Our aim is to help you rationalize your inventory levels thereby controlling your inventory carrying cost. We offer our customers complete warehousing & distribution services based on their Just In Time requirements.',
          ],
        },
      ],
    },
    'coastal-cargo': {
      slug: 'coastal-cargo',
      title: 'Coastal Cargo',
      subtitle: 'Bulk coastal trade between East Coast of India and Andaman & Nicobar Islands',
      image: '/images/services/coastal-cargo.jpg',
      imageAlt: 'Coastal cargo vessel assisted by tugboats alongside dockside cranes and containers',
      introParagraphs: [
        'Fairmacs Coastal Cargo Division has been involved in efficient and hassle-free transferring of goods from one location to another for the past 26 years. The goods have mainly constituted construction material. An interesting point here is that Fairmacs is a pioneer in chartering bulk vessels with the capacity to carry goods up to 10000 DWT between the East Coast of India and Andaman & Nicobar Islands. The prevailing practice was to carry goods in small vessels with the capacity ranging from 600 - 800 MT DWT.',
        'Fairmacs takes pride in mentioning that it has been one of the major contributors to the development of the Andaman & Nicobar Islands. As far as these Islands are concerned the Company has been dominating the Coastal Trade.',
      ],
      sections: [],
    },
    'vessel-chartering': {
      slug: 'vessel-chartering',
      title: 'Vessel Chartering',
      subtitle: 'Dedicated multi-purpose vessel chartering and project movements',
      image: '/images/services/vessel-chartering.jpg',
      imageAlt: 'Chartered cargo vessel sailing across coastal waters at sunset',
      introParagraphs: [
        'Fairmacs expertise in vessel Chartering helps clients to decide on suitable vessels based on the cargo and their requirements. With many Ship Owners and Ship Brokers as our long standing associates, we are able to identify and offer suitable available vessels at very short notice thus helping cargo owners to achieve their shipments at the earliest.',
        'The Company in-house chartering team enables commercial operation of various mid sized multi purpose vessels in and around Southern Asian region with specialisation in operating vessels of sizes varying from 3000 DWT to 12000 DWT to serve the Andaman & Nicobar Islands.',
        'Being a vessel operator, we have exhaustive knowledge and experience in handling Breakbulk, Special Equipments (which involves optimising the stowage of cargo and thus reducing the Slot Loss / wastage of space & providing appropriate Lashing points), RORO & Project Cargo Movements.',
      ],
      sections: [
        {
          heading: 'Recent Projects Handled',
          bullets: [
            'Patrol Vessels and Interceptor crafts for Indian Customs',
            'RORO vehicles for Indian Army to Andamans',
            'Pleasure Boats to Bangladesh & India',
          ],
        },
      ],
    },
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
