export const site = {
  name: "Turnkey Property Solutions",
  shortName: "Turnkey Property Solutions",
  // TODO: real phone number needed — none found on the business's Facebook page (facebook.com/61576330754558)
  phone: "(912) 555-0100",
  phoneHref: "tel:+19125550100",
  email: "info@turnkeypropertysolutionsga.com", // placeholder — confirm with client
  address: "Savannah, GA", // mobile property services, no storefront
  mapsHref: "https://maps.google.com/?q=Savannah,+GA",
  hours: "Call ahead to confirm today's hours",
  tagline: "Savannah's veteran-owned crew for property make-ready, repairs & renovation.",
  serving: "Construction, remodeling & property renovation across Savannah, GA",
  city: "Savannah",
  region: "Coastal Georgia", // broader service region, used in narrative copy
  license: "", // leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Local & Veteran Owned",
  },

  // ── Header red strip ─────────────────────────────────────────────────
  headerTag: "Local & veteran-owned construction, remodeling & property renovation",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A local, veteran-owned crew handling decks, docks, fencing, framing, floors, masonry, concrete, siding and roofs — plus full remodels, renovations and additions for homeowners and property managers across Savannah, GA.",
  footerVisitLine: "Mobile crew — we come to you, no storefront",
  footerAreaSuffix: "and surrounding Coastal Georgia communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Getting a property ready?",
  ctaHeadingAccent: "We'll turn it around fast.",
  ctaSub:
    "Call, text or send a message with the scope of work — repair, remodel, or full turnover — and we'll get back to you with a straight quote.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Turnkey Property Solutions. What can we help you with?",
    quick: [
      { key: "quote", label: "🛠️ Get a repair/reno quote" },
      { key: "turnover", label: "🏠 Rental turnover / make-ready" },
      { key: "schedule", label: "📅 Schedule a visit" },
      { key: "areas", label: "📍 Service area" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Repair/renovation quote",
      turnover: "Rental turnover / make-ready",
      schedule: "Scheduling",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's the property and what needs done — a repair, a full remodel, or a turnover between tenants?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Turnkey Property Solutions | Construction, Remodeling & Property Renovation in Savannah, GA",
      description:
        "Turnkey Property Solutions is Savannah, GA's local, veteran-owned construction crew: decks, docks, fencing, framing, floors, masonry, concrete, siding, roofs, remodels, renovations, additions and rental turnover work. Call ahead to schedule.",
      keywords: [
        "property renovation Savannah GA",
        "handyman Savannah GA",
        "rental turnover Savannah",
        "make-ready contractor Savannah",
        "deck and fence builder Savannah GA",
        "remodeling contractor Savannah",
        "veteran owned contractor Savannah GA",
        "property maintenance Savannah",
      ],
    },
    services: {
      title: "Services | Turnkey Property Solutions — Savannah, GA",
      description:
        "Decks, docks, fencing, framing, floors, masonry, concrete, siding and roofs, plus remodels, renovations, additions and rental turnover/make-ready work — Turnkey Property Solutions in Savannah, GA.",
    },
    contact: {
      title: "Contact | Turnkey Property Solutions — Savannah, GA",
      description:
        "Reach Turnkey Property Solutions for a repair, renovation, or rental turnover quote in Savannah, GA. Local, veteran-owned, mobile crew — we come to you.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61576330754558", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Savannah,+GA", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Decks & Docks",
  "Fencing & Framing",
  "Floors & Masonry",
  "Concrete & Siding",
  "Roofing",
  "Full Remodel / Renovation / Addition",
  "Rental Turnover / Make-Ready",
  "Something Else",
];
export const contactFormButtonLabel = "Get My Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Decks & Docks", icon: "wrench" },
  { label: "Fencing & Framing", icon: "gauge" },
  { label: "Remodels & Additions", icon: "showerhead" },
  { label: "Rental Turnover", icon: "droplets" },
];

// "Tired of…" pain points
export const painPoints = [
  "A contractor who never calls back after the estimate",
  "A quoted price that changes once the work starts",
  "A vacant rental sitting empty while repairs drag on",
  "Property managers juggling five different trade contacts",
  "A punch list that never actually gets finished",
  "Work that looks fine until the next tenant moves in",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Veteran-Owned & Local",
    desc: "A local, veteran-owned crew that shows up, communicates straight, and stands behind the work.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "One clear quote before we start — whether it's a single repair or a full property renovation.",
  },
  {
    icon: "store",
    title: "One Crew, Every Trade",
    desc: "Decks, framing, masonry, concrete, siding, roofing and remodels — one call covers the whole scope.",
  },
  {
    icon: "warehouse",
    title: "Built for Rentals & Turnover",
    desc: "Property managers and landlords get fast, reliable turnaround between tenants — no scrambling for trades.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "A local, veteran-owned crew for every job",
  "Upfront pricing before any work begins",
  "Decks, docks, fencing, framing, floors, masonry, concrete, siding & roofs",
  "Full remodels, renovations and additions",
  "Fast turnaround on rental make-ready and turnover work",
];

// Honest trust strip
export const trustBadges = [
  "Veteran Owned & Operated",
  "Local to Savannah, GA",
  "Upfront Pricing",
  "Residential & Rental Property",
  "Full-Service Crew",
  "Reliable Turnaround",
];

// What We Do (image cards)
export const services = [
  {
    title: "Decks, Docks & Fencing",
    desc: "Built, repaired or replaced — decks, docks and fencing that hold up to coastal Georgia weather.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Framing & Structural Repair",
    desc: "Framing, floors and structural repairs done to hold, not just look right for the walkthrough.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Masonry, Concrete & Siding",
    desc: "Concrete work, masonry repair and siding installs and repairs for a property that looks cared-for.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Roofing",
    desc: "Roof repairs and replacements handled by a crew that won't cut corners you can't see from the ground.",
    img: "/images/tools.jpg",
  },
  {
    title: "Remodels, Renovations & Additions",
    desc: "Full remodels, room renovations and additions — planned and built by one crew from start to finish.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Rental Turnover & Make-Ready",
    desc: "Fast, reliable turnover work between tenants — repairs, paint, punch lists — so the unit's ready to list again.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "Veteran-Owned, Locally Run",
    desc: "A growing, local, veteran-owned crew — not a franchise call center reading from a script.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before we start. No surprise numbers once the work's already underway.",
  },
  {
    title: "One Crew, Every Trade",
    desc: "Decks, fencing, framing, masonry, concrete, siding, roofing and full renovations — one point of contact.",
  },
  {
    title: "Built for Property Managers",
    desc: "Fast, dependable turnover and repair work for landlords and property managers who can't afford delays.",
  },
];

export const steps = [
  {
    title: "Tell Us the Scope",
    desc: "Call, text or message us — a single repair, a remodel, or a full rental turnover. A few photos help.",
  },
  {
    title: "We Walk the Property",
    desc: "We take a look (in person or by photo/video) and scope out exactly what's needed.",
  },
  {
    title: "Upfront Price, No Surprises",
    desc: "One clear quote before any work starts — no change-order surprises halfway through.",
  },
  {
    title: "The Work Gets Done Right",
    desc: "Our veteran-owned crew handles the job start to finish, trade by trade, under one roof.",
  },
  {
    title: "Property Ready to Go",
    desc: "Repaired, renovated, or turned over and ready for the next tenant or owner — on schedule.",
  },
];

// Testimonials — clearly placeholder, not yet confirmed with client
export const testimonials = [
  {
    name: "Property Manager, Savannah, GA (placeholder)",
    area: "Savannah, GA",
    text: "Placeholder testimonial — pending real client feedback. Turnkey handled our rental turnover between tenants fast and communicated the whole way through.",
  },
  {
    name: "Homeowner, Pooler, GA (placeholder)",
    area: "Pooler, GA",
    text: "Placeholder testimonial — pending real client feedback. Deck rebuild came out solid and the crew was upfront about pricing from day one.",
  },
  {
    name: "Landlord, Garden City, GA (placeholder)",
    area: "Garden City, GA",
    text: "Placeholder testimonial — pending real client feedback. Good to have one crew that covers framing, siding and roofing instead of juggling three contractors.",
  },
];

export const areas = [
  "Savannah",
  "Pooler",
  "Garden City",
  "Port Wentworth",
  "Richmond Hill",
  "Bloomingdale",
  "Tybee Island",
  "Thunderbolt",
  "Wilmington Island",
  "Skidaway Island",
  "Rincon",
  "Guyton",
  "Hardeeville, SC",
  "Bluffton, SC",
];

export const faqs = [
  {
    q: "What kind of work does Turnkey Property Solutions do?",
    a: "We're a local, veteran-owned construction and renovation crew — decks, docks, fencing, framing, floors, masonry, concrete, siding and roofs, plus full remodels, renovations and additions.",
  },
  {
    q: "Do you do rental turnover / make-ready work?",
    a: "Yes. We handle turnover between tenants — repairs, punch lists, and getting a rental property back on the market fast, for landlords and property managers.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. You'll get a clear, upfront price before any repair, renovation or build begins — no surprise numbers once the job is underway.",
  },
  {
    q: "Do you work with property managers on multiple properties?",
    a: "Yes — that's a core part of what we do. One point of contact for repairs and turnover work across a whole portfolio instead of juggling separate trades.",
  },
  {
    q: "Do you handle full additions and remodels, or just repairs?",
    a: "Both. Small repairs, full room renovations, additions and everything in between — one crew, start to finish.",
  },
  {
    q: "Is there a storefront I can visit?",
    a: "We're a mobile crew — no storefront. We come to you across Savannah and the surrounding Coastal Georgia area.",
  },
  {
    q: "Are you licensed and insured?",
    a: "We're a local, veteran-owned crew — ask us for current insurance and licensing details specific to your project when you call.",
  },
  {
    q: "How do I get a quote?",
    a: "Call, text or send a message describing the property and the scope of work, and we'll get back to you with a straight, upfront quote.",
  },
];

export const gallery = [
  { img: "/images/repair-plumber.jpg", title: "Decks, docks & fencing" },
  { img: "/images/pipes.jpg", title: "Framing & structural repair" },
  { img: "/images/fixtures.jpg", title: "Remodels & additions" },
  { img: "/images/tools.jpg", title: "Roofing" },
  { img: "/images/fittings.jpg", title: "Masonry, concrete & siding" },
  { img: "/images/faucet.jpg", title: "Rental turnover & make-ready" },
  { img: "/images/commercial.jpg", title: "Residential & rental properties" },
  { img: "/images/home.jpg", title: "Every property, done right" },
];
