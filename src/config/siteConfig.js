/**
 * SINGLE SOURCE OF TRUTH for all business-specific content.
 * For a new client: edit this file (+ replace images in /public/images). Nothing else.
 */
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com",
  name: "Evergreen Tree Care",
  shortName: "Evergreen",
  tagline: "Tree Service & Certified Arborists",
  description:
    "Licensed & insured tree removal, trimming, stump grinding and 24/7 emergency storm cleanup. ISA Certified Arborists. Free written estimates.",
  city: "Austin",
  state: "TX",
  phone: "(555) 123-4567",
  phoneHref: "+15551234567",
  email: "info@evergreentreecare.example",
  address: "123 Oak Street, Austin, TX 78701",
  license: "TX Lic. #000000 • Fully Insured",
  mapEmbedUrl: "", // Paste a Google Maps embed URL here to replace the map placeholder.
  hours: [
    { days: "Mon – Fri", hours: "7:00 AM – 6:00 PM" },
    { days: "Saturday", hours: "8:00 AM – 4:00 PM" },
    { days: "Sunday", hours: "Closed (Emergency calls only)" },
  ],

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Our Work", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],

  hero: {
    headline: "Safe, Reliable Tree Removal & Care in",
    sub: "Certified arborists, modern equipment and upfront pricing. Get a free, no-obligation estimate — most quotes answered within 1 business hour.",
    badge: "24/7 Emergency Storm Response",
    image: "/images/hero.jpg",
    // image: null, // optional: "/images/hero.jpg"
  },

  trust: [
    {
      icon: "ShieldCheck",
      title: "Licensed & Fully Insured",
      text: "Full liability & workers' comp",
    },
    {
      icon: "BadgeCheck",
      title: "ISA Certified Arborists",
      text: "Expert, science-based care",
    },
    {
      icon: "Award",
      title: "15+ Years Experience",
      text: "Thousands of trees handled",
    },
    {
      icon: "Sparkles",
      title: "100% Yard Cleanup Guarantee",
      text: "We leave it spotless",
    },
  ],

  services: [
    {
      slug: "tree-removal",
      image: null, // "/images/services/tree-removal.jpg"
      image: "/images/services/tree-removal.jpg",
      icon: "TreeDeciduous",
      title: "Tree Removal",
      short:
        "Safe removal of dead, hazardous or unwanted trees — including tight-access and crane-assisted jobs.",
      description:
        "Large, leaning or storm-damaged trees near homes and power lines need a trained crew. We assess every tree, plan the drop zone, and use rigging or a crane when needed so your property stays protected.",
      includes: [
        "Free on-site assessment & written quote",
        "Rigging & crane-assisted removal for tight spaces",
        "Complete debris haul-away",
        "Lawn & landscape protection mats",
        "Optional stump grinding bundle",
      ],
    },
    {
      slug: "tree-trimming",
      // image: null, // "/images/services/tree-trimming.jpg"
      image: "/images/services/tree-trimming.jpg",
      icon: "Scissors",
      title: "Tree Trimming & Pruning",
      short:
        "Structural pruning, crown thinning and deadwood removal that keeps trees healthy and safe.",
      description:
        "Proper pruning improves tree health, reduces storm risk and protects your roof and power lines. Our arborists follow ANSI A300 pruning standards — no topping, no shortcuts.",
      includes: [
        "Crown thinning, raising & reduction",
        "Deadwood & hazard branch removal",
        "Clearance from roofs, wires & structures",
        "Seasonal health check",
        "Cleanup of all clippings",
      ],
    },
    {
      slug: "stump-grinding",
      image: "/images/services/stump-grinding.jpg",
      // image: null, // "/images/services/stump-grinding.jpg"
      icon: "Cog",
      title: "Stump Grinding",
      short:
        "Eliminate stumps below grade so you can replant, build or simply reclaim your yard.",
      description:
        "Our grinders reach tight backyards and leave a clean, level surface. Stumps are ground well below grade and the chips are raked, hauled or left as free mulch — your choice.",
      includes: [
        "Grinding 6–12 in. below grade",
        "Compact machines for gated yards",
        "Wood chips hauled or left as mulch",
        "Surface leveled & raked",
        "Root flare removal",
      ],
    },
    {
      slug: "emergency-storm-cleanup",
      image: "/images/services/emergency-storm-cleanup.jpg",
      // image: null, // "/images/services/emergency-storm-cleanup.jpg"
      icon: "CloudLightning",
      title: "24/7 Emergency Storm Cleanup",
      short:
        "Fallen trees, blocked driveways, roof damage — rapid response day or night.",
      description:
        "When a storm hits, every hour counts. Our emergency crews respond around the clock to secure hazards, clear access and help with insurance documentation.",
      includes: [
        "Priority dispatch, 24 hours a day",
        "Fallen tree & limb removal",
        "Emergency roof & structure protection",
        "Driveway & road clearing",
        "Photo documentation for insurance claims",
      ],
    },
    {
      slug: "land-clearing",
      image: "/images/services/land-clearing.jpg",
      // image: null, // "/images/services/land-clearing.jpg"
      icon: "Trees",
      title: "Land & Lot Clearing",
      short:
        "Brush, trees and overgrowth cleared for construction, fencing, pools or new landscaping.",
      description:
        "From small residential lots to multi-acre parcels, we clear vegetation efficiently with the right equipment and leave the site ready for your next project.",
      includes: [
        "Tree, brush & overgrowth removal",
        "Forestry mulching available",
        "Stump removal & grading prep",
        "Debris haul-off or on-site mulching",
        "Residential & commercial lots",
      ],
    },
  ],

  why: {
    image: "/images/why.jpg",
    // image: null, // optional: "/images/why.jpg"
    // PLACEHOLDER numbers — replace with the client's real figures.
    stats: [
      { value: "15+", label: "Years Experience" },
      { value: "5,000+", label: "Trees Handled" },
      { value: "24/7", label: "Emergency Response" },
      { value: "100%", label: "Cleanup Guarantee" },
    ],
    heading: "Tree care you can trust — done safely, done right.",
    text: "We're a locally owned crew of certified arborists. We treat your property like our own: clear communication, fair upfront pricing, and no surprises.",
    items: [
      {
        icon: "HardHat",
        title: "Professional Safety Gear",
        text: "Certified climbers, modern rigging and full PPE on every job.",
      },
      {
        icon: "Truck",
        title: "Crane-Assisted Removal",
        text: "Large or hazardous trees lifted out piece by piece — no yard damage.",
      },
      {
        icon: "DollarSign",
        title: "Transparent Upfront Pricing",
        text: "Written quotes before work begins. The price we quote is the price you pay.",
      },
      {
        icon: "Leaf",
        title: "Zero-Damage Lawn Protection",
        text: "Ground mats and careful routing protect your lawn and landscaping.",
      },
    ],
  },

  process: [
    {
      title: "Free On-Site Assessment",
      text: "An arborist inspects the tree, access and hazards.",
    },
    {
      title: "Written Upfront Quote",
      text: "Clear scope and price — no hidden fees.",
    },
    {
      title: "Safe, Insured Crew",
      text: "Planned drop zones, PPE, rigging and property protection.",
    },
    {
      title: "Full Cleanup & Walkthrough",
      text: "We haul debris and review the finished job with you.",
    },
  ],

  // Gallery: put images in /public/images/gallery and set paths. null = placeholder.
  // category must match a service slug above.
  gallery: [
    {
      id: "g1",
      title: "Oversized Oak Removal",
      location: "Westlake",
      category: "tree-removal",
      before: null,
      after: null,
    },
    {
      id: "g2",
      title: "Crown Thinning & Clearance",
      location: "Round Rock",
      category: "tree-trimming",
      before: null,
      after: null,
    },
    {
      id: "g3",
      title: "Storm-Damaged Pecan Cleanup",
      location: "Cedar Park",
      category: "emergency-storm-cleanup",
      before: null,
      after: null,
    },
    {
      id: "g4",
      title: "Backyard Stump Grinding",
      location: "Pflugerville",
      category: "stump-grinding",
      before: null,
      after: null,
    },
    {
      id: "g5",
      title: "Half-Acre Lot Clearing",
      location: "Leander",
      category: "land-clearing",
      before: null,
      after: null,
    },
    {
      id: "g6",
      title: "Hazardous Cedar Elm Removal",
      location: "Downtown Austin",
      category: "tree-removal",
      before: null,
      after: null,
    },
    {
      id: "g7",
      title: "Fruit Tree Restoration Pruning",
      location: "Georgetown",
      category: "tree-trimming",
      before: null,
      after: null,
    },
    {
      id: "g8",
      title: "Fallen Oak Emergency Response",
      location: "Lakeway",
      category: "emergency-storm-cleanup",
      before: null,
      after: null,
    },
  ],

  serviceAreas: [
    "Austin",
    "Round Rock",
    "Cedar Park",
    "Pflugerville",
    "Leander",
    "Georgetown",
    "Lakeway",
    "Westlake",
    "Bee Cave",
    "Dripping Springs",
    "Manor",
    "Buda",
  ],

  faqs: [
    {
      q: "Are you licensed and insured?",
      a: "Yes. We carry full liability insurance and workers' compensation, and our crews are led by ISA Certified Arborists. Proof of insurance is available on request.",
    },
    {
      q: "Is the estimate really free?",
      a: "Always. We provide free, no-obligation written estimates with no hidden fees. Most estimates are completed within 24–48 hours of your request.",
    },
    {
      q: "Do you handle emergencies and storm damage?",
      a: "Yes — our emergency line is staffed 24/7. Call us for fallen trees, blocked driveways or damage to structures and we'll dispatch a crew as quickly as safely possible.",
    },
    {
      q: "Do you clean up after the job?",
      a: "Every job includes complete cleanup: branches, logs and sawdust hauled away and the area raked. That's our 100% Yard Cleanup Guarantee.",
    },
  ],

  urgencyOptions: [
    { value: "emergency", label: "Emergency — ASAP" },
    { value: "this-week", label: "Within this week" },
    { value: "two-weeks", label: "Within 2 weeks" },
    { value: "flexible", label: "Flexible / just planning" },
  ],

  reviewServiceOptions: [
    "Tree Removal",
    "Tree Trimming & Pruning",
    "Stump Grinding",
    "Emergency Storm Cleanup",
    "Land & Lot Clearing",
    "Other",
  ],
};
