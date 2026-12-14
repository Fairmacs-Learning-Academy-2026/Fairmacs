import { API_BASE_URL } from '../utils/apiConfig.js';
import { SITE_CONTENT } from '../content/site.js';

export const CHAT_QUICK_PROMPTS = [
  { label: 'Our Services', query: 'What logistics services does Fairmacs offer?' },
  { label: 'Air & Sea Freight', query: 'Tell me about Air Freight and Sea Freight.' },
  { label: 'Browse Courses', query: 'How do I browse courses and learn here?' },
  { label: 'Contact & Office', query: 'What is the Fairmacs office address and email?' },
];

const SERVICE_KEYWORDS = [
  {
    slug: 'air-freight',
    keywords: ['air', 'flight', 'iata', 'charter', 'sea+air', 'air-sea', 'dangerous goods', 'airway', 'waybill', 'airport'],
    summary:
      'Fairmacs Air Freight covers global air cargo across North America, Latin & South America, Middle East, Europe, Indian Sub-Continent, Australia/NZ, and South Africa — including Air Consolidation, Direct IATA forwarding, Sea+Air, Air Charters, Dangerous Goods handling, and near real-time freight visibility.',
  },
  {
    slug: 'sea-freight',
    keywords: ['sea', 'ocean', 'vessel', 'container', 'fcl', 'lcl', 'ddu', 'ddp', 'bill of lading', 'port', 'export', 'import', 'consolidation'],
    summary:
      'Fairmacs Sea Freight delivers weekly FCL & LCL exports, weekly direct consolidation to Colombo, Singapore, Dubai, Dammam, Felixstowe, Hamburg, Rotterdam, New York, Houston & Los Angeles, DDU/DDP to Europe/USA/Canada, multimodal Bills of Lading, and online cargo tracking backed by 120+ clearance specialists.',
  },
  {
    slug: 'project-cargo',
    keywords: ['project', 'oversized', 'over-sized', 'break-bulk', 'oog', 'heavy', 'pipe', 'yacht', 'boat', 'mining', 'oil', 'genset', 'drum', 'machinery'],
    summary:
      'Fairmacs Project Cargo handles over-sized and break-bulk shipments with over 10 years of specialized experience — moving pipes, pleasure boats & patrol boats, oil well & mining machinery, cross-ocean fiber optic cable drums, gensets, 80-90 MT heavy steel drums, and flow metering systems.',
  },
  {
    slug: 'customs-clearance',
    keywords: ['custom', 'customs', 'clearance', 'excise', 'edi', 'eou', 'epcg', 'sfis', 'fms', 'sez', 'stp', 'duty', 'compliance'],
    summary:
      'Fairmacs Custom Clearance brings 25+ years of experience and over 120 specialists handling customs, excise, port formalities, and EDI online filings — specializing in Over Dimensional Cargo, Project Goods, Machinery, Spares, Ship stores, and clearances under EOU, EPCG, SFIS, FMS, Advance Authorization & SEZ/STP.',
  },
  {
    slug: 'domestic-transportation',
    keywords: ['domestic', 'transport', 'transportation', 'road', 'rail', 'barge', 'fleet', 'truck', 'inland', 'cement', 'steel', 'chemical'],
    summary:
      'Fairmacs Domestic Transportation operates an own and chartered fleet across road, rail, and barges — moving cement, steel, heavy machinery, chemicals, consumer durables, and consumables on time-bound schedules.',
  },
  {
    slug: 'warehousing-and-distribution',
    keywords: ['warehouse', 'warehousing', 'distribution', 'storage', 'bonded', '3pl', 'inventory', 'temperature', 'jit', 'just in time', 'icd'],
    summary:
      'Fairmacs Warehousing & Distribution provides open, covered, and temperature-controlled storage (bonded and non-bonded) near major seaports, airports, ICDs & SEZs — with 24x7 security, 3PL inventory visibility, and Just-In-Time distribution.',
  },
  {
    slug: 'coastal-cargo',
    keywords: ['coastal', 'andaman', 'nicobar', 'east coast', '10000 dwt', 'construction material', 'bulk vessel'],
    summary:
      'Fairmacs Coastal Cargo Division has 26 years of experience moving goods (mainly construction material) and pioneered bulk vessels up to 10,000 DWT between the East Coast of India and the Andaman & Nicobar Islands.',
  },
  {
    slug: 'vessel-chartering',
    keywords: ['chartering', 'vessel charter', 'ship owner', 'roro', 'lashing', 'stowage', '3000 dwt', '12000 dwt', 'patrol vessel', 'interceptor'],
    summary:
      'Fairmacs Vessel Chartering operates multi-purpose vessels (3,000–12,000 DWT) across Southern Asia and the Andaman & Nicobar Islands, handling Breakbulk, Special Equipments, RORO & Project Cargo including patrol vessels for Indian Customs, RORO vehicles for the Indian Army, and pleasure boats.',
  },
];

function normalize(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9+\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsWholeKeyword(normalizedQuery, kw) {
  const pattern = new RegExp(`(?:^|\\s)${escapeRegex(kw)}(?:$|\\s|s\\b)`, 'i');
  return pattern.test(normalizedQuery);
}

function scoreKeywords(normalizedQuery, keywords) {
  let score = 0;
  for (const kw of keywords) {
    if (kw.includes(' ') || kw.includes('+') || kw.includes('-')) {
      if (normalizedQuery.includes(kw)) {
        score += 3;
      }
    } else if (containsWholeKeyword(normalizedQuery, kw)) {
      score += 2;
    }
  }
  return score;
}

function inferActions(normalizedText, isAuthenticated) {
  const actions = [];
  const added = new Set();
  const pushAction = (label, to) => {
    if (!added.has(to)) {
      added.add(to);
      actions.push({ label, to });
    }
  };

  for (const svc of SERVICE_KEYWORDS) {
    const detail = SITE_CONTENT.serviceDetails[svc.slug];
    if (!detail) continue;
    const titleHit = normalizedText.includes(svc.slug.replace(/-/g, ' ')) || normalizedText.includes(detail.title.toLowerCase());
    const kwHit = scoreKeywords(normalizedText, svc.keywords) >= 2;
    if (titleHit || kwHit) {
      pushAction(`View ${detail.title}`, `/services/${svc.slug}`);
    }
  }

  if (
    normalizedText.includes('course') ||
    normalizedText.includes('catalog') ||
    normalizedText.includes('learn') ||
    normalizedText.includes('training') ||
    normalizedText.includes('certificate')
  ) {
    pushAction('Browse Courses', SITE_CONTENT.brand.catalogPath);
  }

  if (
    normalizedText.includes('sign in') ||
    normalizedText.includes('login') ||
    normalizedText.includes('log in') ||
    normalizedText.includes('dashboard') ||
    normalizedText.includes('account')
  ) {
    pushAction(
      isAuthenticated ? 'Continue Learning' : 'Sign In',
      isAuthenticated ? SITE_CONTENT.brand.dashboardPath : SITE_CONTENT.brand.loginPath
    );
  }

  return actions.slice(0, 3);
}

export function generateLocalFairmacsReply(query, isAuthenticated = false) {
  const q = normalize(query);

  if (!q) {
    return {
      text: 'Ask me about Fairmacs logistics services, Fairmacs Learning Academy courses, leadership, or contact details.',
      actions: [{ label: 'Browse Courses', to: SITE_CONTENT.brand.catalogPath }],
      mode: 'local',
    };
  }

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|greetings)\b/.test(q)) {
    return {
      text: 'Hello! Welcome to Fairmacs Learning Academy. I can help you explore our 6 core logistics services, find courses, learn how the academy works, or share our office contact details. What would you like to know?',
      actions: [
        { label: 'Browse Courses', to: SITE_CONTENT.brand.catalogPath },
        {
          label: isAuthenticated ? 'Continue Learning' : 'Sign In',
          to: isAuthenticated ? SITE_CONTENT.brand.dashboardPath : SITE_CONTENT.brand.loginPath,
        },
      ],
      mode: 'local',
    };
  }

  // Contact / Address / Email / Phone
  if (
    q.includes('contact') ||
    q.includes('address') ||
    q.includes('location') ||
    q.includes('office') ||
    q.includes('email') ||
    q.includes('mail') ||
    q.includes('website') ||
    q.includes('chennai') ||
    q.includes('ashok nagar') ||
    q.includes('600083') ||
    q.includes('tamil nadu')
  ) {
    return {
      text: `You can reach ${SITE_CONTENT.brand.legalEntity} at:\nAddress: ${SITE_CONTENT.contact.fullAddress}\nEmail: ${SITE_CONTENT.contact.email}\nWebsite: ${SITE_CONTENT.contact.websiteLabel} (${SITE_CONTENT.contact.websiteUrl})`,
      actions: [],
      mode: 'local',
    };
  }

  // Leadership / Directors
  if (q.includes('leader') || q.includes('director') || q.includes('shete') || q.includes('bakle') || q.includes('management') || q.includes('who runs')) {
    return {
      text: SITE_CONTENT.leadership.paragraph,
      actions: [],
      mode: 'local',
    };
  }

  // Vision & Mission
  if (q.includes('vision') || q.includes('mission') || q.includes('why we learn')) {
    const [vision, mission] = SITE_CONTENT.visionMission.items;
    return {
      text: `Vision: ${vision.description}\n\nMission: ${mission.description}`,
      actions: [],
      mode: 'local',
    };
  }

  // Business Principles
  if (q.includes('principle') || q.includes('value') || q.includes('ethic') || q.includes('intrapreneurship')) {
    const list = SITE_CONTENT.principles.items.map((item) => `• ${item}`).join('\n');
    return {
      text: `The principles behind every course at Fairmacs:\n${list}`,
      actions: [],
      mode: 'local',
    };
  }

  // Specific services matching (prioritize before generic "about" / "history")
  const scoredServices = SERVICE_KEYWORDS.map((svc) => ({
    svc,
    score: scoreKeywords(q, svc.keywords),
  }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scoredServices.length > 0 && !(q.includes('all service') || q.includes('what service') || q.includes('what logistics service'))) {
    const topMatches = scoredServices.slice(0, 2);
    const text = topMatches
      .map(({ svc }) => {
        const title = SITE_CONTENT.serviceDetails[svc.slug]?.title || svc.slug;
        return `${title}: ${svc.summary}`;
      })
      .join('\n\n');
    const actions = topMatches.map(({ svc }) => ({
      label: `View ${SITE_CONTENT.serviceDetails[svc.slug]?.title || svc.slug}`,
      to: `/services/${svc.slug}`,
    }));
    return { text, actions, mode: 'local' };
  }

  // About / History / 1956 / 1989
  if (
    q.includes('about fairmacs') ||
    q.includes('about the academy') ||
    q.includes('history') ||
    q.includes('1956') ||
    q.includes('1989') ||
    q.includes('founded') ||
    q.includes('who is fairmacs') ||
    q === 'about'
  ) {
    return {
      text: `${SITE_CONTENT.about.paragraphs[0]}\n\n${SITE_CONTENT.about.paragraphs[1]}`,
      actions: [{ label: 'Browse Courses', to: SITE_CONTENT.brand.catalogPath }],
      mode: 'local',
    };
  }

  // General services overview
  if (q.includes('service') || q.includes('offer') || q.includes('logistics') || q.includes('freight') || q.includes('cargo')) {
    const names = SITE_CONTENT.services.items.map((item) => `• ${item.title}`).join('\n');
    return {
      text: `Fairmacs offers 6 integrated logistics services:\n${names}\n\nSelect any service below or ask me about a specific one for full details.`,
      actions: SITE_CONTENT.services.items.slice(0, 3).map((item) => ({
        label: item.title,
        to: item.to,
      })),
      mode: 'local',
    };
  }

  // LMS / Courses / Sign In / Certificates / Streak
  if (
    q.includes('course') ||
    q.includes('catalog') ||
    q.includes('learn') ||
    q.includes('certificate') ||
    q.includes('streak') ||
    q.includes('sign in') ||
    q.includes('login') ||
    q.includes('enroll') ||
    q.includes('assigned') ||
    q.includes('academy')
  ) {
    const howList = SITE_CONTENT.howLearningWorks.items
      .map((item) => `• ${item.title}: ${item.description}`)
      .join('\n');
    return {
      text: `How learning works at Fairmacs Learning Academy:\n${howList}`,
      actions: [
        { label: 'Browse Courses', to: SITE_CONTENT.brand.catalogPath },
        {
          label: isAuthenticated ? 'Continue Learning' : 'Sign In',
          to: isAuthenticated ? SITE_CONTENT.brand.dashboardPath : SITE_CONTENT.brand.loginPath,
        },
      ],
      mode: 'local',
    };
  }

  // Skills / Expertise
  if (q.includes('skill') || q.includes('expertise') || q.includes('multi-modal') || q.includes('documentation')) {
    const skills = SITE_CONTENT.expertise.items
      .map((item) => `• ${item.title}: ${item.description}`)
      .join('\n');
    return {
      text: `Key logistics skills you will build:\n${skills}`,
      actions: [{ label: 'Browse Courses', to: SITE_CONTENT.brand.catalogPath }],
      mode: 'local',
    };
  }

  // FCL vs LCL
  if (q.includes('fcl') || q.includes('lcl')) {
    return {
      text: 'FCL (Full Container Load) means your cargo occupies an entire container exclusively, while LCL (Less than Container Load) consolidates smaller shipments from multiple shippers into one shared container. Fairmacs handles weekly FCL & LCL exports and imports worldwide.',
      actions: [{ label: 'View Sea Freight', to: '/services/sea-freight' }],
      mode: 'local',
    };
  }

  // Freight forwarding vs shipping
  if (q.includes('freight forwarding') || q.includes('difference between freight')) {
    return {
      text: 'Shipping refers to the physical movement of goods by sea, air, or land. Freight forwarding coordinates the complete logistics chain—carrier space booking, consolidation, export/import documentation, customs clearance, insurance, and door-to-door delivery. Fairmacs is an experienced freight forwarder and consolidator established in 1989.',
      actions: [
        { label: 'View Sea Freight', to: '/services/sea-freight' },
        { label: 'View Air Freight', to: '/services/air-freight' },
      ],
      mode: 'local',
    };
  }

  // Shipping documents: Bill of Lading, Air Waybill, Commercial Invoice, Packing List
  if (q.includes('bill of lading') || q.includes('air waybill') || q.includes('waybill') || q.includes('commercial invoice') || q.includes('packing list') || q.includes('documents required') || q.includes('document')) {
    return {
      text: 'Key shipping documents include:\n• Commercial Invoice: declares goods value and sale terms for customs.\n• Packing List: details weights, dimensions, and package counts.\n• Bill of Lading (Sea) / Air Waybill (Air): transport contract and shipment receipt.\n\nFairmacs supports L/C documentation, Multimodal & Thorough Bills of Lading, IATA Air Waybills, and EDI customs filings. For specific shipment documents, contact fla@fairmacs.com.',
      actions: [
        { label: 'View Custom Clearance', to: '/services/customs-clearance' },
        { label: 'View Sea Freight', to: '/services/sea-freight' },
      ],
      mode: 'local',
    };
  }

  // Import & Export process
  if (q.includes('import') || q.includes('export') || q.includes('door-to-door') || q.includes('door to door')) {
    return {
      text: 'Fairmacs manages end-to-end import and export shipments—including door-to-door pickup and delivery, DDU & DDP services, carrier space booking, EDI customs clearance, and delivery orders under one roof.',
      actions: [
        { label: 'View Sea Freight', to: '/services/sea-freight' },
        { label: 'View Custom Clearance', to: '/services/customs-clearance' },
      ],
      mode: 'local',
    };
  }

  // Shipment tracking & delivery status
  if (q.includes('track') || q.includes('transit') || q.includes('arrived') || q.includes('delayed') || q.includes('stuck') || q.includes('delivery date') || q.includes('eta')) {
    return {
      text: 'Fairmacs provides an online cargo tracking system to monitor inbound and outbound shipments. "In transit" means cargo is moving between origin and destination; "Arrived at destination" means it has reached the destination port/airport for customs clearance and final delivery. If updates pause or a shipment is delayed/stuck, please contact fla@fairmacs.com with your booking or reference number.',
      actions: [{ label: 'View Air Freight', to: '/services/air-freight' }],
      mode: 'local',
    };
  }

  // Pricing & Quotations
  if (q.includes('quot') || q.includes('price') || q.includes('cost') || q.includes('rate') || q.includes('pricing') || q.includes('bulk') || q.includes('customis') || q.includes('customiz')) {
    return {
      text: `Freight rates depend on origin/destination, mode (air, sea, road, multimodal), cargo weight/volume (CBM), special handling needs, and Incoterms (e.g., Ex-Works, DDU, DDP). Customs duties are separate unless quoted under DDP. To request a bulk or customised quotation, email ${SITE_CONTENT.contact.email} or visit ${SITE_CONTENT.contact.websiteLabel} with your cargo details and route.`,
      actions: [],
      mode: 'local',
    };
  }

  // Customer support, representative, meeting, enquiry, complaint
  if (q.includes('representative') || q.includes('speak') || q.includes('meeting') || q.includes('enquir') || q.includes('complaint') || q.includes('support') || q.includes('why should i choose') || q.includes('industr')) {
    return {
      text: `For business enquiries, scheduling a meeting, speaking with a representative, or raising a support request, please reach Fairmacs at ${SITE_CONTENT.contact.email} or via ${SITE_CONTENT.contact.websiteUrl}.\nOffice: ${SITE_CONTENT.contact.fullAddress}`,
      actions: [],
      mode: 'local',
    };
  }

  return {
    text: 'I can help with Fairmacs services (Air Freight, Sea Freight, Project Cargo, Custom Clearance, Domestic Transportation, Warehousing & Distribution), Fairmacs Learning Academy courses, Sign In guidance, company leadership, and contact info. Try asking about one of those topics!',
    actions: [
      { label: 'Browse Courses', to: SITE_CONTENT.brand.catalogPath },
      { label: 'Air Freight', to: '/services/air-freight' },
      { label: 'Sea Freight', to: '/services/sea-freight' },
    ],
    mode: 'local',
  };
}

export async function sendPublicChatMessage(message, history = [], isAuthenticated = false) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${API_BASE_URL}/public/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        history: history.slice(-6).map((item) => ({
          role: item.role,
          content: item.content,
        })),
      }),
      signal: controller.signal,
    });

    if (response.ok) {
      const data = await response.json();
      if (data && data.mode === 'llm' && typeof data.reply === 'string' && data.reply.trim()) {
        return {
          text: data.reply.trim(),
          actions: inferActions(normalize(`${message} ${data.reply}`), isAuthenticated),
          mode: 'llm',
        };
      }
    }
  } catch {
    // Cleanly fall back to built-in Fairmacs knowledge assistant
  } finally {
    clearTimeout(timeoutId);
  }

  return generateLocalFairmacsReply(message, isAuthenticated);
}
