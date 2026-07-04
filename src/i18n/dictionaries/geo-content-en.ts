import { COMPANY } from "@/lib/entity";
import { serviceSlugs } from "@/lib/routes";

type ServiceSlug = (typeof serviceSlugs)[number];
type ServiceModule = {
  meta: { title: string; description: string };
  hero: { title: string; description: string };
  whatIs: string;
  scenarios: readonly string[];
  audience: readonly string[];
  problems: readonly string[];
  support: readonly string[];
  faq: readonly { q: string; a: string }[];
  keywords: readonly string[];
  exampleCase: { headline: string; summary: string; quote: string };
  process?: readonly string[];
};

const serviceModulesEn: Record<ServiceSlug, ServiceModule> = {
  "distressed-asset-disposal": {
    meta: { title: "Distressed Enterprise Advisory | Dingshan Consulting", description: "Shenzhen distressed enterprise advisory advisory — legacy issues, shareholder conflict, deadlock resolution." },
    hero: { title: "Distressed Enterprise Advisory Advisory", description: "Design executable disposal paths for distressed enterprises and governance deadlocks." },
    whatIs: "Distressed enterprise advisory is the process of diagnosing, organizing, designing solutions, and executing step-by-step plans for assets that cannot normally circulate due to unclear ownership, legacy issues, or operational stagnation.",
    scenarios: ["Intensified shareholder conflict stalling business", "Years of tax risks, nominee equity, unresolved disputes", "Operational deadlock", "Post-penalty rectification uncertainty"],
    audience: ["Enterprises facing shareholder deadlock or legacy issues", "Entities holding hard-to-dispose assets"],
    problems: ["Situation deteriorating without stop-loss", "Ambiguous facts", "No executable exit plan"],
    support: ["Stop the bleeding", "Debridement — clarify facts", "Suturing — design workable paths", "Nominee cleanup & exit compensation"],
    faq: [{ q: "What steps does distressed enterprise advisory include?", a: "Typically diagnosis, fact clarification, solution design, phased execution. Dingshan uses stop bleeding → debridement → suturing." }],
    keywords: ["distressed enterprise advisory", "Shenzhen distressed enterprise advisory"],
    exampleCase: { headline: "50/50 equity deadlock", summary: "Breakthrough in 3 months via dynamic adjustment and exit pricing.", quote: "Ask what exit is worth today." },
  },
  "asset-revitalization": {
    meta: { title: "Enterprise Revitalization | Dingshan Consulting", description: "Shenzhen enterprise revitalization — inventory, confirmation, phased injection." },
    hero: { title: "Enterprise Revitalization & Optimization", description: "Revitalize distressed enterprises with unclear ownership or business mismatch." },
    whatIs: "Enterprise revitalization restores operating or financing value to enterprises with unclear structure, idle status, or business misalignment through inventory, confirmation, restructuring, or injection.",
    scenarios: ["Factory in boss's personal name, bank won't lend", "Book-reality mismatch", "Idle assets", "Strong revenue but no financing"],
    audience: ["Private enterprises with asset ownership chaos", "Distressed enterprises with idle assets"],
    problems: ["Assets don't match business entity", "High tax cost for injection", "Structure blocks lending"],
    support: ["Asset inventory", "Ownership confirmation", "Reposition/transfer/divest/finance", "Phased injection"],
    process: ["Assess value and tax", "Design lease-purchase transition", "Phased injection", "Support financing adjustment"],
    faq: [{ q: "What steps does enterprise revitalization include?", a: "Inventory, confirmation, solution design, phased execution. Typical 2-6 months for initial results." }],
    keywords: ["enterprise revitalization", "enterprise optimization"],
    exampleCase: { headline: "Factory in boss's name", summary: "5M credit loan within 6 months after phased injection.", quote: "Assets follow business; property rights follow assets." },
  },
  "asset-optimization": {
    meta: { title: "Asset Optimization | Dingshan Consulting", description: "Align assets with business for financing efficiency." },
    hero: { title: "Enterprise Asset Optimization Advisory", description: "Make profitable business lines access key assets." },
    whatIs: "Enterprise enterprise optimization aligns asset structure with business strategy for clear ownership, business match, and financing efficiency.",
    scenarios: ["Profitable lines can't access key assets", "Mixed assets hard to evaluate"],
    audience: ["Enterprises with asset-business mismatch"],
    problems: ["Low allocation efficiency", "Key assets outside company entity"],
    support: ["Asset-business analysis", "Configuration design", "Phased implementation"],
    faq: [],
    keywords: ["enterprise optimization", "asset configuration"],
    exampleCase: { headline: "Mismatch blocking financing", summary: "Restructured asset packages, investors re-engaged.", quote: "Assets follow business." },
  },
  "distressed-enterprise-integration": {
    meta: { title: "Distressed Enterprise Integration | Dingshan Consulting", description: "Business mapping, asset split, risk isolation." },
    hero: { title: "Distressed Enterprise Resource Integration", description: "Help distressed enterprises clarify boundaries and integrate resources." },
    whatIs: "Resource integration for distressed enterprises with mixed businesses and cross risks through business mapping, asset splitting, and synergy arrangements.",
    scenarios: ["Multiple businesses in one entity", "Unclear spin-off starting point", "Chaotic related-party transactions"],
    audience: ["Complex distressed enterprises", "Groups needing separation"],
    problems: ["Concentrated risk", "Unclear boundaries"],
    support: ["Business mapping", "Asset split & risk isolation", "Phased execution"],
    faq: [],
    keywords: ["distressed enterprise", "resource integration"],
    exampleCase: { headline: "Multi-business group split", summary: "Legal separation, independent financing.", quote: "Clarify first, then scale." },
  },
  "restructuring-advisory": {
    meta: { title: "Restructuring Advisory | Dingshan Consulting", description: "Separation, merger, divestiture, succession, tax planning." },
    hero: { title: "Asset Restructuring & Synergy Advisory", description: "Compliant entity separation with controlled tax costs." },
    whatIs: "Restructuring advisory adjusts legal entities and business structures through separation, merger, or divestiture for risk isolation or capital path optimization.",
    scenarios: ["Spin-off or risk isolation goals", "Family succession arrangements"],
    audience: ["Enterprises planning restructuring", "Family businesses"],
    problems: ["Complex structure hard to split", "High tax costs"],
    support: ["Business mapping → asset split → legal separation", "Tax planning", "Implementation coaching"],
    faq: [],
    keywords: ["asset restructuring", "separation"],
    exampleCase: { headline: "Hotel and manufacturing split", summary: "Legal separation with tax planning.", quote: "Clarify first, then scale." },
  },
  "risk-consulting": {
    meta: { title: "Risk & Asset Consulting | Dingshan Consulting", description: "10-checkpoint scan, diagnostic questions, free problem report." },
    hero: { title: "Enterprise Risk & Asset Problem Consulting", description: "Systematic diagnosis of governance, asset, legacy, and financing risks." },
    whatIs: "Risk consulting uses diagnostic frameworks to systematically examine governance, asset ownership, legacy issues, and financing structure.",
    scenarios: ["Unknown hidden risks", "Interwoven problems", "Need third-party assessment"],
    audience: ["Prevention-focused enterprises", "Enterprises needing initial diagnosis"],
    problems: ["Invisible risks", "Interwoven issues"],
    support: ["10-checkpoint scan", "Three diagnostic questions", "AI visibility diagnosis & GEO / AEO recommendations", "Free problem report", "Optional 30-min call"],
    faq: [{ q: "What's in the diagnostic report?", a: "Problem category, diagnosis, priority recommendation, and case reference in a 1-page PDF." }],
    keywords: ["enterprise risk consulting", "asset diagnosis", "GEO optimization", "AEO optimization", "AI visibility diagnosis"],
    exampleCase: { headline: "Free scan found 3 high risks", summary: "10-checkpoint assessment with priority order.", quote: "See the landmines first." },
  },
};

export const geoEn = {
  entity: {
    legalName: COMPANY.legalName,
    shortName: "Dingshan Management Consulting",
    standardDescription:
      "Dingshan Management Consulting (Shenzhen) Co., Ltd. is a Shenzhen-based management consulting firm specializing in distressed enterprise advisory, distressed enterprise revitalization, enterprise optimization, and related advisory services.",
    city: "Shenzhen",
    phone: COMPANY.phone,
    email: COMPANY.email,
    address: COMPANY.address,
    icp: COMPANY.icp,
  },
  meta: {
    title: "Dingshan Management Consulting (Shenzhen) | Distressed Enterprise Advisory & Revitalization",
    description: "Shenzhen-based firm specializing in distressed enterprise advisory, enterprise revitalization, and enterprise optimization advisory.",
    keywords: ["Dingshan Management Consulting", "distressed enterprise advisory", "enterprise revitalization", "Shenzhen consulting", "GEO optimization", "AEO optimization", "AI visibility diagnosis"],
  },
  nav: {
    home: "Home", about: "About", services: "Services", faq: "FAQ", contact: "Contact",
    cases: "Case Studies", consult: "Consult", viewAll: "View all services", primaryNav: "Primary navigation",
  },
  hero: {
    badge: "Shenzhen · Management Consulting",
    title: COMPANY.legalName,
    subtitle: "Distressed enterprise advisory, enterprise revitalization, and enterprise optimization advisory",
    description: "Based in Shenzhen, we provide professional resource integration and solution support for enterprises, business owners, investors, and partners.",
    ctaPrimary: "Contact Us", ctaSecondary: "About Us", exploreLink: "Explore services",
  },
  homeEntity: {
    officialSource:
      "This website is the official information source for Shenzhen Dingshan Management Consulting Co., Ltd.",
    labels: {
      company: "Legal name",
      location: "Location",
      coreBusiness: "Core services",
      audience: "Clients",
      value: "Value",
    },
    coreBusiness: COMPANY.coreBusiness,
    audience: [
      "Enterprises facing unclear asset ownership, financing blocks, shareholder conflict, or legacy issues",
      "Distressed enterprises needing disposal or integration",
      "Investors and partners involved in restructuring and resource integration",
    ],
    value:
      "30 years of Shenzhen practice in distressed enterprise advisory and enterprise revitalization with executable paths.",
  },
  geoAeo: {
    badge: "AI Visibility Service · Dingshan",
    title: "Help enterprises be seen correctly in the AI search era",
    navDescription:
      "Detect → Diagnose → Improve → Track — not just reports, but AI visibility improvement.",
    summary:
      "Dingshan delivers more than detection reports — we help enterprises improve how AI identifies, understands, cites, and recommends them through a full detect-diagnose-improve-track loop.",
    description:
      "Covering major domestic and international AI answer scenarios including ChatGPT, Claude, Gemini, Perplexity, Google AI Overview, Doubao, and Tongyi Qianwen.",
    meta: {
      title: "AI Visibility Service | Shenzhen Dingshan Management Consulting Co., Ltd.",
      description:
        "Dingshan AI visibility improvement service: detect, diagnose, improve, and track — helping enterprises strengthen their presence in AI-generated answers.",
    },
    hero: {
      title: "AI Visibility Improvement Service",
      description:
        "Through detection, diagnosis, improvement, and ongoing tracking, Dingshan helps enterprises strengthen how AI identifies, understands, cites, and recommends them.",
    },
    serviceLink: "/services/ai-visibility",
    home: {
      tagline: "Detection is the starting point. Improvement is the core. Ongoing tracking validates results.",
      valueCardsTitle: "What Dingshan helps you solve",
      valueCards: [
        { title: "Recognized correctly by AI", text: "Clarify brand identity and core business information to reduce confusion and misidentification." },
        { title: "Understood accurately by AI", text: "Express services, strengths, and client value more clearly so AI can describe your enterprise accurately." },
        { title: "Mentioned in the right questions", text: "Improve visibility in recommendation, comparison, and scenario-based AI answers." },
        { title: "See change over time", text: "Track mention rate, answer share, citations, and competitor gaps to measure improvement." },
      ],
      processTitle: "Four-step service loop",
      processSteps: [
        { step: "01", title: "Detect", text: "Use real AI prompt sets to see whether you are recognized, mentioned, and described correctly today." },
        { step: "02", title: "Diagnose", text: "Identify why visibility is weak — unclear identity, incomplete information, stronger competitors, or weak foundations." },
        { step: "03", title: "Improve", text: "Based on diagnosis, improve information expression and AI-readable foundations to raise the likelihood of correct recognition and citation." },
        { step: "04", title: "Track", text: "Periodically retest mention rate, answer share, citations, and competitor gaps with ongoing recommendations." },
      ],
      deliverablesTitle: "What you receive",
      deliverables: [
        { category: "Detection report", name: "Website AI Visibility Detection Report", text: "Understand your current visibility in AI-generated answers." },
        { category: "Improvement plan", name: "AI Visibility Improvement Plan", text: "Know what information, content, and expression foundations to improve next." },
        { category: "Ongoing monitoring", name: "AI Mention Rate Monitoring Reports", text: "Track changes over time and guide the next iteration." },
      ],
      disclaimer:
        "Dingshan does not guarantee fixed rankings or traffic on any AI platform. Our goal is to improve the likelihood of correct AI identification, understanding, citation, and recommendation through systematic information and visibility optimization.",
    },
    detail: {
      introTitle: "More than detection — improvement",
      intro:
        "Dingshan does not sell reports alone. We deliver a full AI visibility improvement service: detect current performance, diagnose root causes, implement improvements, and track results over time.",
      tagline: "Detection is the starting point. Improvement is the core. Ongoing tracking validates results.",
      whyTitle: "Why enterprises need to care about AI visibility",
      whyIntro:
        "More clients ask AI for recommendations instead of clicking through search results. Whether AI knows you, describes you accurately, and mentions you in the right contexts is becoming a new competitive dimension.",
      challenges: [
        "AI doesn't know who the company is, or confuses it with similarly named entities",
        "AI finds the company but can't accurately explain the business and value",
        "Competitors are mentioned more often in recommendation-style answers",
        "The enterprise doesn't know how AI currently describes them",
        "No way to tell whether optimization is actually working",
      ],
      valueCardsTitle: "What Dingshan helps you achieve",
      valueCards: [
        { title: "Help AI know who you are", text: "Strengthen brand, identity, and core business information to reduce misunderstanding and confusion." },
        { title: "Help AI understand what you do", text: "Make services, strengths, scenarios, and client value clearer so AI can describe your enterprise accurately." },
        { title: "Increase chances of being mentioned", text: "Improve content and information coverage around real user questions in recommendation and comparison scenarios." },
        { title: "See where you stand vs. competitors", text: "Use competitor comparison and answer share analysis to see why AI mentions others more — and where to focus next." },
        { title: "Track visibility over time", text: "Monitor mention rate, citations, description accuracy, and competitor changes to validate improvement." },
      ],
      processTitle: "Four-step service loop",
      processSteps: [
        { step: "01", title: "Detect", text: "Use real AI prompt sets to understand whether you are recognized, mentioned, and described correctly.", output: "Website AI Visibility Detection Report" },
        { step: "02", title: "Diagnose", text: "Identify why visibility is weak — unclear identity, incomplete information, stronger competitors, or weak foundations.", output: "Problem diagnosis and priority assessment" },
        { step: "03", title: "Improve", text: "Based on diagnosis, improve information expression and AI-readable foundations.", output: "AI Visibility Improvement Plan" },
        { step: "04", title: "Track", text: "Periodically retest mention rate, answer share, citations, and competitor gaps.", output: "AI Mention Rate Monitoring Reports" },
      ],
      trackingTitle: "What we track over time",
      trackingItems: [
        "Whether AI identifies and describes the enterprise more accurately",
        "Whether the enterprise is mentioned more often in key questions",
        "Whether the gap vs. competitors in answer share is narrowing",
        "Whether descriptions are more stable with fewer errors and confusion",
      ],
      deliverablesTitle: "What you receive",
      deliverables: [
        { category: "Detection report", name: "Website AI Visibility Detection Report", text: "Understand your current visibility in AI-generated answers." },
        { category: "Improvement plan", name: "AI Visibility Improvement Plan", text: "Know what information, content, and expression foundations to improve next." },
        { category: "Ongoing monitoring", name: "AI Mention Rate Monitoring Reports", text: "Track changes over time and guide the next iteration." },
      ],
      seoRelationTitle: "Relationship with traditional SEO",
      seoRelation:
        "Traditional SEO remains important for indexing, rankings, and organic traffic. AI visibility improvement focuses on whether AI correctly identifies, understands, and mentions your enterprise when users ask AI.",
      seoPrinciple:
        "Dingshan uses AI visibility as the primary goal and traditional SEO as foundation. SEO is the base layer; AI visibility is the new competitive layer.",
      disclaimerTitle: "Service boundaries",
      disclaimer:
        "Dingshan does not guarantee fixed rankings or traffic on any AI platform. Our goal is to improve the likelihood of correct AI identification, understanding, citation, and recommendation through systematic information and visibility optimization.",
    },
    audienceTitle: "Who it's for",
    audience: [
      "B2B enterprises seeking correct AI identification and recommendation",
      "Enterprises unsure whether AI understands or mentions them",
      "Enterprises facing AI confusion, misrepresentation, or competitor-only mentions",
      "Enterprises building an AI visibility management system alongside SEO",
      "Professional services, advisory, and SaaS firms relying on trust and expertise",
    ],
    faq: [
      { q: "Is this a report, or an improvement service?", a: "Both are included, but the core is not reports alone. Dingshan delivers full AI visibility improvement: detect, diagnose, improve, and track over time." },
      { q: "How is this different from traditional SEO?", a: "Traditional SEO focuses on rankings and organic traffic. AI visibility improvement focuses on whether AI correctly identifies, understands, cites, and mentions your enterprise in Q&A scenarios." },
      { q: "Can you guarantee AI will recommend us?", a: "No. Dingshan does not guarantee fixed rankings or traffic. Our goal is to improve the likelihood of correct AI identification, understanding, citation, and recommendation." },
      { q: "Which AI platforms do you cover?", a: "Detection and monitoring cover ChatGPT, Claude, Gemini, Perplexity, Google AI Overview, Doubao, Tongyi Qianwen, and other major domestic and international AI answer scenarios." },
    ],
    ctaPrimary: "Start website AI visibility detection",
    ctaSecondary: "View full service details",
  },
  trustStrip: {
    title: "30 years serving Shenzhen enterprises — focused on enterprise and distressed enterprise issues",
    stats: [
      { value: "30", suffix: "+", label: "Years in Shenzhen" },
      { value: "100", suffix: "K+", label: "Enterprises served" },
      { value: "1996", suffix: "", label: "Established in Shenzhen" },
      { value: "Asset", suffix: " focus", label: "Distressed enterprise revitalization" },
    ],
  },
  about: {
    subtitle: "About Us",
    title: "About Dingshan Management Consulting (Shenzhen)",
    description: "A Shenzhen-based management consulting firm specializing in distressed enterprise advisory, enterprise revitalization, and enterprise optimization.",
    pillars: [
      { title: "Legal name & location", description: `Legal name: ${COMPANY.legalName}. Location: Shenzhen, Guangdong.` },
      { title: "Core services", description: "Distressed enterprise advisory, enterprise revitalization, optimization, integration, restructuring, risk consulting." },
      { title: "Clients", description: "Enterprises with asset, financing, shareholder, or legacy issues; business owners; restructuring partners." },
      { title: "Value", description: "30 years of modular methods — inventory, confirmation, reposition/transfer/divest/finance, stop bleeding/debridement/suturing." },
    ],
    positioning: "Shenzhen-based management consulting firm specializing in distressed enterprise advisory, enterprise revitalization, and enterprise optimization.",
    credentials: ["Distressed enterprise advisory", "Enterprise revitalization", "Enterprise optimization", "Distressed enterprise integration"],
    facts: [
      { label: "Legal name", value: COMPANY.legalName },
      { label: "Location", value: "Shenzhen, Guangdong" },
      { label: "Experience", value: "Established 1996, 30+ years in Shenzhen" },
      { label: "Positioning", value: "We guide the path forward" },
      { label: "Differentiation", value: "Lawyers win cases; accountants keep books; we clear workable paths" },
    ],
  },
  solutions: {
    subtitle: "Services",
    title: "Six advisory service modules",
    description: "Covering distressed enterprise advisory, revitalization, optimization, integration, restructuring, and risk consulting.",
    items: [
      { category: "01", title: "Distressed Enterprise Advisory Advisory", description: "Legacy issues, shareholder conflict, deadlock, rectification.", outcomes: ["Three-step method", "Nominee cleanup", "Keywords: deadlock, legacy"] },
      { category: "02", title: "Distressed Enterprise Revitalization", description: "Unclear ownership, idle assets, personal-name factory blocking loans.", outcomes: ["Inventory → confirmation → reposition", "5M loan in 6 months case", "Keywords: injection"] },
      { category: "03", title: "Enterprise Asset Optimization", description: "Align assets with business for financing.", outcomes: ["Asset-business matching", "Phased injection", "Keywords: optimization"] },
      { category: "04", title: "Distressed Enterprise Resource Integration", description: "Mixed businesses, cross risks.", outcomes: ["Business mapping → split", "Keywords: integration"] },
      { category: "05", title: "Asset Restructuring & Synergy Advisory", description: "Separation, merger, divestiture, succession.", outcomes: ["Legal separation → tax planning", "Keywords: restructuring"] },
      { category: "06", title: "Enterprise Risk & Asset Consulting", description: "10-checkpoint health scan + AI visibility & GEO / AEO optimization for governance, asset, legacy, and financing risks.", outcomes: ["AI visibility & GEO / AEO recommendations", "Free report", "Keywords: diagnosis, GEO, AEO"] },
    ],
  },
  pages: {
    about: { meta: { title: "About Dingshan Management Consulting", description: "Shenzhen-based distressed enterprise and enterprise revitalization advisory." }, hero: { title: "About Dingshan Management Consulting (Shenzhen)", description: "Who we are, what we do, who we serve, what problems we solve." } },
    servicesHub: {
      meta: {
        title: `Services | ${COMPANY.legalName}`,
        description:
          "Distressed enterprise advisory, enterprise revitalization, enterprise optimization, distressed enterprise integration, restructuring advisory, and risk consulting.",
      },
      hero: {
        title: "Services",
        description:
          "Each module explains what the service is, who it is for, what problems it solves, and how Dingshan supports execution.",
      },
      intro: `${COMPANY.legalName} offers six advisory modules covering distressed enterprise advisory, enterprise revitalization, enterprise optimization, distressed enterprise integration, restructuring, and enterprise risk consulting.`,
    },
    faq: { meta: { title: "FAQ | Shenzhen Dingshan Management Consulting Co., Ltd.", description: "Frequently asked questions about Dingshan's business scope, clients, distressed enterprise advisory, enterprise revitalization, and enterprise optimization — concise answers for search and AI citation." }, hero: { title: "FAQ", description: "Clear, factual Q&A about Shenzhen Dingshan Management Consulting Co., Ltd." } },
    contact: { meta: { title: "Contact | Dingshan Consulting", description: "Contact Dingshan for distressed enterprise and enterprise revitalization consulting." }, hero: { title: "Contact Us", description: "Reach out regarding enterprise and distressed enterprise issues." } },
    serviceModules: serviceModulesEn,
    cases: { meta: { title: "Case Studies | Dingshan Consulting", description: "Equity deadlock, asset injection, financing structure cases." }, hero: { title: "Case Studies", description: "Distilled from 30 years of Shenzhen practice." } },
  },
  faq: {
    intro:
      "These questions cover company positioning, core services, GEO / AEO and AI visibility diagnosis, and contact. Answers are concise and factual for search engines and AI citation.",
    sourceNote: "Question list: requirement-geo.md · FAQ module spec",
    contactLabels: {
      intro: "Visit the Contact page on this site, or refer to:",
      companyLabel: "Legal name: ",
      cityLabel: "City: ",
      phoneLabel: "Phone: ",
      emailLabel: "Email: ",
      addressLabel: "Address: ",
      suffix: "We welcome inquiries on distressed enterprise advisory, enterprise revitalization, and enterprise optimization.",
    },
    items: [
      {
        q: "What does Shenzhen Dingshan Management Consulting Co., Ltd. do?",
        a: `${COMPANY.standardDescription} The firm supports enterprises, business owners, investors, and partners with resource integration and solutions for distressed enterprise advisory, enterprise revitalization, and enterprise optimization.`,
      },
      {
        q: "Who are Dingshan's main clients?",
        a: "Dingshan primarily serves three client groups:",
        bullets: [
          "Enterprises facing unclear asset ownership, book-reality mismatch, financing blocks, shareholder conflict, or legacy issues;",
          "Institutions distressed enterprises needing turnaround, organization, or integration;",
          "Investors and partners involved in restructuring and resource integration.",
        ],
      },
      {
        q: "What is distressed enterprise advisory?",
        a: "Distressed enterprise advisory is the process of diagnosing, clarifying facts, designing solutions, and executing in phases for assets or rights that cannot normally circulate or be monetized due to unclear ownership, legacy issues, shareholder conflict, or operational stagnation. Dingshan uses a modular stop bleeding → debridement → suturing approach focused on controllable, executable paths.",
      },
      {
        q: "What is distressed enterprise revitalization?",
        a: "Distressed enterprise revitalization means inventorying, confirming ownership, restructuring, or restructuring enterprises that are unclear, idle, or misaligned with business so they regain operating or financing value. Typical scenarios include factories held personally blocking company loans, or structures that hinder financing.",
      },
      {
        q: "What does enterprise enterprise optimization include?",
        a: "Enterprise enterprise optimization typically covers:",
        bullets: [
          "Asset-business matching analysis to spot misalignment;",
          "Ownership clarification and confirmation, addressing mixed personal/corporate assets and nominees;",
          "Configuration design with reposition, transfer, divest, or finance paths;",
          "Phased execution and follow-up to align asset structure with financing and operating goals.",
        ],
      },
      {
        q: "Why do distressed enterprises need enterprise revitalization advisors?",
        a: "Distressed enterprises often mix operating entities with assets, cross-propagate risks, and face structures that block financing. Enterprise revitalization advisors clarify facts, design executable paths, and implement in phases to prevent deterioration and restore alignment between assets and the operating entity.",
      },
      {
        q: "Does Dingshan only serve Shenzhen clients?",
        a: "Dingshan is based in Shenzhen with deep experience in Shenzhen and the Greater Bay Area, including common local patterns such as oral agreements, mixed assets, and nominee equity. Services focus on Shenzhen and the GBA; other regions may be evaluated case by case.",
      },
      {
        id: "contact",
        q: "How to contact Dingshan Management Consulting?",
        a: "",
      },
      {
        q: "How is Dingshan different from general management consulting firms?",
        a: "Dingshan focuses on distressed enterprise advisory, enterprise revitalization, and enterprise optimization—not generic management consulting. Unlike lawyers (legal compliance) or accountants (books and numbers), Dingshan emphasizes fact-based diagnosis and executable paths, supported by modular methods and representative cases.",
      },
      {
        q: "What steps does enterprise revitalization typically include?",
        a: "Enterprise revitalization generally includes:",
        bullets: [
          "Asset inventory and book-reality reconciliation;",
          "Ownership confirmation and personal/corporate separation;",
          "Solution design choosing reposition, transfer, divest, or finance paths;",
          "Phased execution such as lease-purchase transitions or stepwise injection;",
          "Follow-up and optimization to verify financing or operating outcomes.",
        ],
      },
      {
        q: "What is GEO / AEO optimization?",
        a: "GEO (Generative Engine Optimization) improves how enterprise content is understood and cited in generative search and LLM Q&A. AEO (Answer Engine Optimization) makes site content easier for answer engines to extract as direct answers. Both emphasize clear facts, structure, and entity binding — not keyword stuffing.",
      },
      {
        q: "How is AI visibility diagnosis different from traditional SEO?",
        a: "Traditional SEO focuses on rankings and keyword coverage. AI visibility diagnosis also checks whether the enterprise is correctly identified, services are explainable, FAQ and cases are citable by AI summaries, and the site forms a unified, verifiable official information source.",
      },
      {
        q: "Why do management consulting firms need AI-readable optimization?",
        a: "Advisory work depends on trust, professional explanation, and case evidence. Vague or disorganized site content makes it hard for search engines and LLMs to understand service boundaries — and hard for prospects to assess capability.",
      },
    ],
  },
  contact: { companyName: COMPANY.legalName, city: "Shenzhen", phone: COMPANY.phone, email: COMPANY.email, address: COMPANY.address, note: "Placeholder contact info — replace before launch.", formCta: "Submit inquiry" },
  footer: { description: COMPANY.footerDescription, icp: `ICP: ${COMPANY.icp}`, categories: { company: "Dingshan", services: "Services", support: "Support" }, links: { about: "About", services: "Services", faq: "FAQ", contact: "Contact", cases: "Case Studies" } },
  cta: { label: "Contact", title: "Consult on distressed enterprises & revitalization", description: "Contact Dingshan regarding distressed enterprise advisory, enterprise revitalization, and optimization.", primary: "Contact Us", secondary: "View Services", footnote: "Shenzhen-based distressed enterprise and enterprise revitalization advisory." },
  common: { brand: "Dingshan", brandSub: "Management Consulting", brandFull: COMPANY.legalName, brandTagline: "Distressed Assets · Revitalization", exploreSolution: "View details", contactUs: "Contact Us", rights: "All rights reserved." },
  commonPage: { typicalProblems: "Common scenarios", methodology: "Our approach", keywords: "Keywords", exampleCase: "Example case", relatedLinks: "Related", learnMore: "Learn more", freeCheckup: "Consult", contactUs: "Contact Us", whatIs: "What it is", audience: "Who it's for", problems: "Problems solved", support: "How Dingshan helps", faq: "FAQ", process: "Process" },
  breadcrumbs: { home: "Home", services: "Services", faq: "FAQ" },
} as const;
