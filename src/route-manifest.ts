export const SITE_URL = "https://oxyglobaltech.net";
export const SITE_NAME = "OXYGLOBAL.TECH";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/oxyglobal.png`;

export const publicRoutes = {
  home: "/",
  corporatePresentations: "/corporatepresentations",
  oxy4pEcosystem: "/oxy4pecosystem",
  oxyBfsai: "/oxybfsai",
} as const;

export type PublicRoutePath =
  (typeof publicRoutes)[keyof typeof publicRoutes];

export type RouteSeoMeta = {
  path: PublicRoutePath;
  title: string;
  description: string;
  h1: string;
  summary: string;
  keywords: string[];
  ogType: "website" | "article";
  ogImage: string;
  priority: string;
  changefreq: "weekly" | "monthly";
  structuredData: Record<string, unknown>[];
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OXYKART TECHNOLOGIES PVT LTD",
  alternateName: ["OXYGLOBAL.TECH", "OXYKART TECHNOLOGIES"],
  url: SITE_URL,
  logo: DEFAULT_OG_IMAGE,
  email: "CEO@oxyglobaltech.net",
  telephone: "+91-40-4189-7778",
  founder: {
    "@type": "Person",
    name: "Radhakrishna Thatavarti",
    alternateName: "TVRadhakrishna",
    jobTitle: "Founder & CEO",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Phase 9, The Annexe Phase-13, Indu Fortune Fields, CC-02, Ground Floor, Block-C, KPHB",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500085",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=61597652128696",
    "https://www.instagram.com/oxy.global/",
    "https://www.linkedin.com/company/oxyglobal-tech/home/",
  ],
};

export const routeSeoConfig: Record<PublicRoutePath, RouteSeoMeta> = {
  [publicRoutes.home]: {
    path: publicRoutes.home,
    title:
      "OXYGLOBAL.TECH | OXYKART TECHNOLOGIES — People, Platforms, Products & Capital",
    description:
      "OXYKART TECHNOLOGIES (OXYGLOBAL.TECH), led by Radhakrishna Thatavarti, builds scalable digital ecosystems connecting People, Platforms, Products, and Capital.",
    h1: "OXYKART TECHNOLOGIES — People, Platforms, Products & Capital",
    summary:
      "OXYKART TECHNOLOGIES PVT LTD (OXYGLOBAL.TECH), founded by Radhakrishna Thatavarti, builds digital ecosystems across FinTech, AI, Blockchain, and PropTech.",
    keywords: [
      "OXYGLOBAL.TECH",
      "OXYKART TECHNOLOGIES",
      "Radhakrishna Thatavarti",
      "TVRadhakrishna",
      "4P ecosystem",
      "global software technology company",
    ],
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    priority: "1.0",
    changefreq: "weekly",
    structuredData: [
      organizationSchema,
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        alternateName: "OXYKART TECHNOLOGIES",
        url: SITE_URL,
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is OXYGLOBAL.TECH (OXYKART TECHNOLOGIES)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "OXYKART TECHNOLOGIES PVT LTD (brand name OXYGLOBAL.TECH), founded by Radhakrishna Thatavarti, is a global software technology company building digital ecosystems connecting People, Platforms, Products, and Capital.",
            },
          },
          {
            "@type": "Question",
            name: "What is the 4P model at OXYGLOBAL.TECH?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The 4P Ecosystem Partnership Model unites People (100+ technical professionals), Platforms (OxyLoans, ASKOXY.AI, OxyBricks, OxyGold), Products (AI agents and FinTech solutions), and Capital.",
            },
          },
        ],
      },
    ],
  },

  [publicRoutes.corporatePresentations]: {
    path: publicRoutes.corporatePresentations,
    title: "Corporate Presentations & Pitch Decks | OXYGLOBAL.TECH",
    description:
      "Explore and download OXYGLOBAL.TECH corporate presentations, 4P Ecosystem Partnership decks, OXY BFSAI slides, and Mission Million AI Cofounders initiatives.",
    h1: "Explore Our Corporate Presentations & AI Initiative Decks",
    summary:
      "View and download official OXYGLOBAL.TECH pitch decks covering our Corporate Presentation, 4P Ecosystem Partnership Model, OXY BFSAI, and Mission Million AI Cofounders.",
    keywords: [
      "OXYGLOBAL corporate presentation",
      "OXYKART presentations",
      "Mission Million AI Cofounders",
      "4P ecosystem presentation",
      "OXY BFSAI deck",
    ],
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    priority: "0.9",
    changefreq: "monthly",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Corporate Presentations & Pitch Decks | OXYGLOBAL.TECH",
        url: `${SITE_URL}${publicRoutes.corporatePresentations}`,
        description:
          "Official corporate presentations, 4P ecosystem decks, OXY BFSAI slides, and Mission Million AI Cofounders materials.",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Corporate Presentations",
            item: `${SITE_URL}${publicRoutes.corporatePresentations}`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Where can I view or download OXYGLOBAL.TECH corporate presentations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can preview and download all OXYGLOBAL.TECH corporate decks, 4P Ecosystem Partnership slides, OXY BFSAI presentations, and Mission Million AI Cofounders decks on the /corporatepresentations page.",
            },
          },
        ],
      },
    ],
  },

  [publicRoutes.oxy4pEcosystem]: {
    path: publicRoutes.oxy4pEcosystem,
    title:
      "4P Ecosystem Partnership Model | People, Platforms, Products & Capital — OXYGLOBAL.TECH",
    description:
      "Discover the OXYGLOBAL.TECH 4P Ecosystem Partnership Model uniting People, Platforms, Products, and caPital across AI, FinTech, PropTech, and Blockchain.",
    h1: "4P Ecosystem Partnership Model",
    summary:
      "The OXYGLOBAL.TECH 4P Ecosystem Partnership Model connects 100+ technical professionals, scalable platforms (OxyLoans, ASKOXY.AI, OxyBricks, OxyGold), AI products, and strategic capital.",
    keywords: [
      "4P Ecosystem Partnership Model",
      "OXYGLOBAL 4P ecosystem",
      "People Platforms Products Capital",
      "OXYKART 4P model",
    ],
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    priority: "0.9",
    changefreq: "monthly",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "4P Ecosystem Partnership Model | OXYGLOBAL.TECH",
        url: `${SITE_URL}${publicRoutes.oxy4pEcosystem}`,
        description:
          "How OXYGLOBAL.TECH integrates People, Platforms, Products, and caPital with 15+ years of technology delivery and ₹2000+ Cr cumulative platform turnover.",
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "4P Ecosystem",
            item: `${SITE_URL}${publicRoutes.oxy4pEcosystem}`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What are the four pillars of the OXYGLOBAL.TECH 4P Ecosystem?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The four pillars are People (100+ technical professionals), Platforms (OxyLoans, ASKOXY.AI, OxyBricks, Bharat AI Store, OxyGold), Products (AI agents, fintech, blockchain, voice assistant), and caPital (strategic capital for startups and IP creation).",
            },
          },
        ],
      },
    ],
  },

  [publicRoutes.oxyBfsai]: {
    path: publicRoutes.oxyBfsai,
    title:
      "OXY BFSAI | Vibe Code & Responsible AI Platform for BFSI — OXYGLOBAL.TECH",
    description:
      "OXY BFSAI is India's regulation-native Generative AI Vibe Code platform (FinVibe & InsurVibe) built for RBI and IRDAI compliant banking and insurance teams.",
    h1: "Vibe Code & Responsible AI Platform for BFSI",
    summary:
      "OXY BFSAI delivers FinVibe for banking and InsurVibe for insurance with RBI and IRDAI compliance-focused Responsible AI full-stack application generation.",
    keywords: [
      "OXY BFSAI",
      "BFSI vibe code platform",
      "Responsible AI for BFSI",
      "FinVibe InsurVibe",
      "RBI IRDAI compliant AI platform",
    ],
    ogType: "website",
    ogImage: DEFAULT_OG_IMAGE,
    priority: "0.9",
    changefreq: "monthly",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "OXY BFSAI",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: `${SITE_URL}${publicRoutes.oxyBfsai}`,
        description:
          "Regulation-native Generative AI Vibe Code platform (FinVibe & InsurVibe) for Banking, Financial Services, and Insurance teams.",
        provider: {
          "@type": "Organization",
          name: "OXYKART TECHNOLOGIES PVT LTD",
          url: SITE_URL,
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "OXY BFSAI",
            item: `${SITE_URL}${publicRoutes.oxyBfsai}`,
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is OXY BFSAI?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "OXY BFSAI is India's regulation-native Generative AI Vibe Code platform for Banking, Financial Services, and Insurance (FinVibe for banking and InsurVibe for insurance) with RBI and IRDAI compliance-focused Responsible AI.",
            },
          },
        ],
      },
    ],
  },
};
