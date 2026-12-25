import type {
  AppearanceSettings,
  BrandSettings,
  BusinessSettings,
  ContactSettings,
  FooterSettings,
  NavigationSettings,
  SeoSettings,
} from "@/content/types";

/* Business details below are taken from the company profile. The service-area
 * list is the one item that was not stated there — edit it in
 * Portal → Business information if the coverage is different. */

export const brand: BrandSettings = {
  name: "vantachile",
  nameLead: "vantachile",
  nameTrail: "",
  tagline: "Premium vehicle detailing and ceramic coating",
  positioningStatement: "Detailing and protective coatings: correct the surface first, then protect it.",
  descriptor: "Vehicle detailing · Ceramic coating · Paint correction",
};

export const business: BusinessSettings = {
  legalName: "vantachile",
  tradingName: "vantachile",
  registrationNumber: "",
  vatNumber: "",
  foundedYear: 2015,
  hasPhysicalAddress: false,
  address: {
    line1: "",
    line2: "",
    city: "",
    province: "",
    postalCode: "",
    country: "",
  },
  serviceAreaNote: "Message us on Telegram to arrange the work.",
  serviceAreas: [],
  currency: "ZAR",
  currencySymbol: "R",
  locale: "en-ZA",
  timezone: "Africa/Johannesburg",
};

export const contact: ContactSettings = {
  phone: "",
  phoneDisplay: "Telegram",
  whatsapp: "",
  whatsappMessage:
    "Hi vantachile — I would like a quote. Here is what I need:",
  email: "",
  quotesEmail: "",
  responseTimeNote:
    "Our team responds promptly to enquiries — usually the same working day.",
  mobileServiceNote: "Message us on Telegram to arrange the work.",
  hours: [],
  socials: [],
};

export const navigation: NavigationSettings = {
  primary: [
    { id: "home", label: "Home", href: "/" },
    {
      id: "services",
      label: "Services",
      href: "/services",
      children: [
        {
          id: "automotive",
          label: "Vehicle Detailing",
          href: "/services/automotive-detailing",
          description: "The full discipline — exterior, interior, engine bay and trim.",
          motif: "sedan",
          flag: "Most booked",
        },
        {
          id: "ceramic",
          label: "Ceramic Coating",
          href: "/services/ceramic-coating",
          description: "Multi-layer 9H protection bonded to corrected paint, glass and wheels.",
          motif: "shield",
        },
        {
          id: "correction",
          label: "Paint Correction",
          href: "/services/paint-correction",
          description: "Swirls, holograms and etching removed by machine, not filled.",
          motif: "polisher",
        },
        {
          id: "interior",
          label: "Interior Detailing",
          href: "/services/interior-detailing",
          description: "Extraction, leather, trim restoration and odour removed at source.",
          motif: "interior",
        },
        {
          id: "maintenance",
          label: "Maintenance Plans",
          href: "/services/maintenance-plans",
          description: "Scheduled safe washing that keeps a correction alive for years.",
          motif: "microfibre",
        },
        {
          id: "aircraft",
          label: "Aircraft Detailing",
          href: "/services/aircraft-detailing",
          description: "Airframe, cabin and cockpit, hangar-based and dry washed.",
          motif: "aircraft",
        },
        {
          id: "solar",
          label: "Solar Panel Ceramic Coating",
          href: "/services/solar-panel-ceramic-coating",
          description: "Our specialist renewable-energy division.",
          motif: "solar-panel",
          flag: "Specialist",
        },
        {
          id: "marine",
          label: "Marine Division",
          href: "/services/marine-detailing",
          description: "Hull, gelcoat and hardware protection.",
          motif: "marine",
        },
        {
          id: "windows",
          label: "Building Windows",
          href: "/services/building-window-coating",
          description: "Architectural glazing, self-cleaning and heat rejecting.",
          motif: "window",
        },
        {
          id: "fleet",
          label: "Fleet & Commercial",
          href: "/services/fleet-services",
          description: "Scheduled cycles for vehicles that earn their keep.",
          motif: "fleet",
        },
      ],
    },
    { id: "process", label: "Process", href: "/process" },
    { id: "gallery", label: "Gallery", href: "/gallery" },
    { id: "about", label: "About", href: "/about" },
    { id: "faq", label: "FAQ", href: "/faq" },
    { id: "contact", label: "Contact", href: "/contact" },
  ],
  cta: { label: "Get a quote", href: "/quote", intent: "primary" },
  announcement: {
    enabled: true,
    items: ["Vehicle detailing, paint correction and ceramic coating"],
  },
};

export const footer: FooterSettings = {
  blurb: "Vehicle detailing, paint correction and ceramic coating.",
  columns: [
    {
      id: "services",
      title: "Services",
      links: [
        { label: "Vehicle Detailing", href: "/services/automotive-detailing" },
        { label: "Ceramic Coating", href: "/services/ceramic-coating" },
        { label: "Paint Correction", href: "/services/paint-correction" },
        { label: "Interior Detailing", href: "/services/interior-detailing" },
        { label: "Maintenance Plans", href: "/services/maintenance-plans" },
        { label: "Aircraft Detailing", href: "/services/aircraft-detailing" },
        { label: "Solar Panel Ceramic Coating", href: "/services/solar-panel-ceramic-coating" },
        { label: "Marine Division", href: "/services/marine-detailing" },
        { label: "Building Windows", href: "/services/building-window-coating" },
        { label: "Fleet & Commercial", href: "/services/fleet-services" },
      ],
    },
    {
      id: "company",
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Our process", href: "/process" },
        { label: "Gallery", href: "/gallery" },
      ],
    },
    {
      id: "help",
      title: "Get started",
      links: [
        { label: "Get a quote", href: "/quote" },
        { label: "Maintenance plans", href: "/services/maintenance-plans" },
        { label: "Frequently asked questions", href: "/faq" },
        { label: "Contact us", href: "/contact" },
      ],
    },
  ],
  legalLinks: [],
  copyrightNote: "All rights reserved.",
  showWatermark: true,
};

export const appearance: AppearanceSettings = {
  accent: "#02c9e6",
  accentSecondary: "#1b6bff",
  motion: {
    loadingScreen: true,
    pageTransitions: true,
    particles: true,
    parallax: true,
    cursorEffects: true,
    grain: true,
    intensity: "balanced",
  },
  loader: {
    headline: "vantachile",
    subline: "Calibrating surface",
    minDurationMs: 600,
  },
  radius: 20,
};

export const seo: SeoSettings = {
  siteUrl: "https://vantachile.github.io",
  titleTemplate: "%s — vantachile",
  defaultTitle: "vantachile — Premium vehicle detailing and ceramic coating",
  defaultDescription:
    "Premium vehicle detailing, multi-stage paint correction and ceramic coating. Interior restoration, maintenance plans, and specialist coating for aircraft, boats, architectural glass and solar arrays.",
  keywords: [],
  twitterHandle: "",
  organisationType: "AutoDetailing",
  verification: { google: "", bing: "" },
  pages: {
    home: {
      title: "Premium vehicle detailing and ceramic coating",
      description:
        "vantachile corrects and protects paint — multi-stage paint correction, multi-layer ceramic coating, interior restoration and maintenance plans, plus specialist coating for aircraft, marine, architectural glass and solar.",
      ogImageText: "Premium detailing and ceramic coating",
    },
    about: {
      title: "About",
      description:
        "How we approach surface protection.",
      ogImageText: "From repair to protection",
    },
    process: {
      title: "Our process",
      description:
        "Eight stages from inspection to handover: how a vantachile coating is applied and what happens at each step.",
      ogImageText: "Eight stages, no shortcuts",
    },
    gallery: {
      title: "Gallery",
      description:
        "Machine correction, coated finishes, interiors and engine bays.",
      ogImageText: "The work, uncropped",
    },
    reviews: {
      title: "Reviews",
      description: "What owners, facility managers, pilots and skippers say after living with a vantachile coating.",
      ogImageText: "Verified customer reviews",
    },
    faq: {
      title: "Frequently asked questions",
      description:
        "Straight answers on paint correction, ceramic coating lifespan, interior restoration, maintenance intervals — and on solar economics, aviation compliance and marine antifouling.",
      ogImageText: "Straight answers",
    },
    contact: {
      title: "Contact",
      description:
        "Contact vantachile on Telegram.",
      ogImageText: "Talk to us",
    },
    quote: {
      title: "Get a quote",
      description:
        "Send us your vehicle and what you want done — correction, coating, interior or a maintenance plan — and get a written quote back within one working day.",
      ogImageText: "A written quote in one day",
    },
    services: {
      title: "Services",
      description:
        "Vehicle detailing, ceramic coating, paint correction, interior restoration and maintenance plans — plus specialist coating divisions for aviation, solar, marine and architectural glass.",
      ogImageText: "What we protect",
    },
    journal: {
      title: "Journal",
      description: "Field notes on coating chemistry, soiling losses and keeping a finish alive in local conditions.",
      ogImageText: "Field notes",
    },
  },
};
