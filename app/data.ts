export const brand = {
  name: "Diamond Star Group",
  color: "/logos/ds-color.png",
  white: "/logos/ds-white.png",
  email: "info@diamondstarfzc.com",
  phone: "+966 12 670 4100",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/group", label: "The Group" },
  { href: "/companies", label: "Our Companies" },
  { href: "/sectors", label: "Our Sectors" },
  { href: "/impact", label: "Impact" },
  { href: "/contact", label: "Contact" },
] as const;

export const stats = [
  { value: "6", label: "Industries" },
  { value: "10", label: "Companies" },
  { value: "11", label: "Operating units" },
  { value: "KSA · UAE", label: "Operating and trading presence" },
];

export const sectors = [
  {
    id: "recycling",
    name: "Recycling & Circular Economy",
    text: "Metal, paper and plastic recovery with industrial waste management across the Group’s recycling businesses.",
    points: ["Metal scrap recovery", "Waste paper", "Plastic waste", "Industrial waste management", "Secure document destruction"],
    image: "/media/site/recycling.jpg",
    cta: "Enquire about recycling",
    accent: "green" as const,
  },
  {
    id: "engineering",
    name: "Manufacturing, Engineering & Contracting",
    text: "Fabrication, cabling, processing and industrial support through specialist operating units.",
    points: ["Aluminium fabrication", "Electrical cabling", "Industrial processing", "Elevator equipment", "Maintenance support"],
    image: "/media/site/manufacturing.jpg",
    cta: "Discuss an industrial requirement",
    accent: "blue" as const,
  },
  {
    id: "trading",
    name: "Trading, Logistics & Supply Chain",
    text: "Materials trading and transport services linking local and international markets.",
    points: ["Ferrous and non-ferrous trading", "Paper and plastic trading", "Local and international sourcing", "Diamond Express logistics"],
    image: "/media/site/logistics.jpg",
    cta: "Make a trading enquiry",
    accent: "green" as const,
  },
  {
    id: "technology",
    name: "Technology & Digital Solutions",
    text: "IT products and managed support through Al Manar Digital Business Company (MDBC).",
    points: ["IT products trading", "IT support services", "Business applications", "Infrastructure and networking"],
    image: "/media/site/technology.jpg",
    cta: "Discuss a technology project",
    accent: "blue" as const,
  },
  {
    id: "realestate",
    name: "Real Estate & Development",
    text: "Real estate activity through the AYAT Development & Real Estate division of Al Yaqeen.",
    points: ["Property and development enquiries", "Scope confirmed with the operating team"],
    image: "/media/site/realestate.jpg",
    cta: "Real estate enquiries",
    accent: "green" as const,
  },
  {
    id: "consumer",
    name: "Consumer Products & Food",
    text: "Fragrance manufacturing and food-related activity through Abu Raihan and Niemat Al Tayibat.",
    points: ["Perfume manufacturing", "Food products", "Packaging", "Commercial food-product trading"],
    image: "/media/site/fmcg-perfumes.jpg",
    cta: "Enquire about our products",
    accent: "blue" as const,
  },
];

export const companies = [
  {
    id: "ayat",
    short: "Al Yaqeen",
    name: "Al Yaqeen Advanced Trading Company (AYAT)",
    sector: "Recycling",
    location: "Correspondence: Building 3202 / No. 2302, Unit 453, Ad-Dahiah District, P.O. Box 43104, Jeddah 21561, KSA · Operations: Jeddah & AYAT-Ain Dar (Eastern Province)",
    intro:
      "Al Yaqeen is a Saudi-based industrial and contracting company specialising in metal recycling, electrical cabling, aluminium fabrication, elevator solutions and real estate development.",
    services: [
      "AYCC Cabling & Contracting: electrical cabling, fibre optic installation & testing (OTDR), water pipelines, roads & earthworks, civil & structural works, industrial demolition, steel structures, roofing & waterproofing",
      "Building & Specialist Packages: architectural aluminium & glass, façade delivery, elevator equipment, technology & security systems (CCTV, X-ray, access control)",
      "Materials & Recovery: metal scrap trading, paper/plastic recycling streams, industrial waste management",
      "Development & Real Estate: residential/commercial property development and real estate mandates",
    ],
    logo: "/logos/light/ayat-color.png",
    image: "/images/hero-yaqeen.jpg",
    email: "info@diamondstarfzc.com",
    phone: "+966 12 670 4100",
    web: "diamondstargrp.com",
  },
  {
    id: "dsarabia",
    short: "Diamond Star Arabia",
    name: "Diamond Star Arabia Industrial Company",
    sector: "Recycling",
    location:
      "Correspondence: Building No. 2302, Unit 453, Ad-Dahiah District, P.O. Box 43104, Jeddah 21561, KSA · Operations: Jeddah Industrial City (Modon-1), Jeddah Scrap City, Jeddah Chamber of Commerce Warehouse City, Makkah City",
    intro:
      "A Saudi industrial company providing metal, paper and plastic recycling, scrap trading, industrial processing, transportation and logistics services.",
    services: [
      "Najma Al Masiya Factory: metal scrap trading, paper scrap recycling, plastic scrap recycling (LDPE, HDPE, PP granules)",
      "Diamond Express: land transport, cross-border trucking (KSA & GCC), 3PL, container terminal storage, customs clearance, ocean freight (FCL/LCL)",
      "Maintenance Workshop: planned/corrective vehicle & equipment maintenance",
      "Makkah Yard: metal and paper scrap trading",
      "Recycling Plant (Namma Al Enjaz): metal scrap recycling (pending lease transition)",
    ],
    logo: "/logos/light/dsarabia-color.png",
    logoClass: "scale-110",
    image: "/media/floor-paper-crane.jpg",
    email: "info@diamondstarfzc.com",
    phone: "+966 12 670 4100",
    web: "diamondstargrp.com",
  },
  {
    id: "greencity",
    short: "Green City",
    name: "Green City International Trading Company",
    sector: "Recycling",
    location:
      "Facility: Al Mahjar, Jeddah, KSA · Correspondence: Building No. 2302, Unit 453, Ad-Dahiah District, P.O. Box 43104, Jeddah 21561, KSA",
    intro:
      "A Jeddah-based recycling and trading company specialising in paper and cardboard recycling, scrap metal recovery and commercial plastic trading.",
    services: [
      "Recyclable-material sourcing, processing (baling and core shredding), and trading across paper/board grades (OCC, NCC, POC, SOP, SWL, BBC, poly cups, tissue), scrap metal, and plastics",
      "Collection and supplier transportation support for industrial waste channels and walk-in suppliers",
    ],
    logo: "/logos/light/greencity-color.png",
    image: "/media/floor-paper-bales.jpg",
    email: "info@diamondstarfzc.com",
    phone: "+966 12 670 4100",
    web: "diamondstargrp.com",
  },
  {
    id: "tadwir",
    short: "Tadwir Al Jazira",
    name: "Tadwir Al Jazira Company for Trading",
    sector: "Recycling",
    location: "Facility: Dammam Industrial City, Eastern Province, KSA",
    intro:
      "Based in Dammam, Tadwir Al Jazira specialises in industrial waste management, paper recycling, scrap metal and plastic trading, and recyclable material collection.",
    services: [
      "Commercial scrap and industrial waste stream management, heavy-duty baling, and core shredding",
      "Trading of paper/board grades (OCC, NCC, POC, SOP, SWL, BBC, poly cups, tissue), commercial plastics, and scrap metal, supported by a scheduled collection logistics fleet",
    ],
    logo: "/logos/light/tadwir-color.png",
    image: "/media/floor-plastic-sorting.jpg",
    email: "info@diamondstarfzc.com",
    phone: "+966 12 670 4100",
    web: "diamondstargrp.com",
  },
  {
    id: "aburehan",
    short: "Abu Raihan",
    name: "Abu Raihan Perfumes Factory",
    sector: "FMCG",
    location: "Facility: Modon 3, Jeddah, KSA",
    intro:
      "A Saudi perfume manufacturer and trading company with a heritage dating back to 1976, specialising in fragrance production and perfume products.",
    services: ["Perfume trading and manufacturing (heritage dating to 1976)"],
    logo: "/logos/light/aburehan-color.png",
    logoClass: "scale-125",
    image: "/media/fragrance-bench.jpg",
    email: "info@diamondstarfzc.com",
    phone: "+966 12 670 4100",
    web: "diamondstargrp.com",
  },
  {
    id: "namma",
    short: "Namma Al Enjaz",
    name: "Namma Al Enjaz Factory for Industry",
    sector: "Other",
    location: "Facility: Jeddah Warehouse City (Jeddah Chamber of Commerce Warehouse City), Jeddah, KSA",
    intro:
      "A developing Saudi industrial venture focused on metal recycling, aluminium and copper processing, manufacturing and material trading.",
    services: [
      "Planned industrial metal recycling facility structured for manufacturing, processing, and trading of aluminium and copper materials (currently idle pending operational setup and management authorisations)",
    ],
    logo: "/logos/light/namma-color.png",
    image: "/images/visual-factory.jpg",
    status: "Currently idle",
    email: "info@diamondstarfzc.com",
    phone: "+966 12 670 4100",
    web: "diamondstargrp.com",
  },
  {
    id: "niemat",
    short: "Niemat Al Tayibat",
    name: "Niemat Al Tayibat Food Processing Company",
    sector: "FMCG",
    location: "Facility: Modon 3, Jeddah, KSA",
    intro:
      "A Saudi food processing and trading company specialising in food manufacturing, product packaging, distribution and commercial food supply.",
    services: [
      "Food-products processing, manufacturing, packaging, distribution, and commercial trading serving commercial buyers, retail markets, and supply networks",
    ],
    logo: "/logos/light/niemat-color.png",
    logoClass: "scale-125",
    image: "/media/food-line.jpg",
    email: "info@diamondstarfzc.com",
    phone: "+966 12 670 4100",
    web: "diamondstargrp.com",
  },
  {
    id: "mdbc",
    short: "MDBC",
    name: "Al Manar Digital Business Company (MDBC)",
    sector: "Technology",
    location:
      "Operations: Saudi Arabia / UAE · Group correspondence: Building No. 2302, Unit 453, Ad-Dahiah District, P.O. Box 43104, Jeddah 21561, KSA",
    intro:
      "A Saudi technology company delivering IT products, business software, digital infrastructure, systems integration and developing fintech solutions.",
    services: [
      "Fintech Applications: billing, collections, reconciliation, settlement tracking, and management reporting software",
      "Bank & Platform Integrations: payment workflows, bank connectivity, cash visibility",
      "ERP & Custom Software: Odoo, financial dashboards, system integration, workflow automation",
      "Infrastructure & IT Support: computers, networks, Microsoft solutions, CCTV, annual maintenance",
    ],
    logo: "/logos/light/mdbc-color.png",
    image: "/images/visual-lab.jpg",
    email: "info@diamondstarfzc.com",
    phone: "+966 12 670 4100",
    web: "mdbc.co",
  },
  {
    id: "dswr",
    short: "DSWR",
    name: "Diamond Star for Waste Recycling (DSWR)",
    sector: "Other",
    location: "Group Base: Building No. 2302, Unit 453, Ad-Dahiah District, P.O. Box 43104, Jeddah 21561, KSA",
    intro:
      "A developing industrial recycling venture focused on waste recovery and resource processing, supporting the Group's long-term circular economy ambitions.",
    services: ["Planned recycling activities (currently idle, with proposed commencement on 1 January 2027)"],
    logo: "/logos/light/ds-color.png",
    logoClass: "scale-125",
    image: "/media/floor-pellet-extruder.jpg",
    status: "Idle · planned 1 Jan 2027",
    email: "info@diamondstarfzc.com",
    phone: "+966 12 670 4100",
    web: "diamondstargrp.com",
  },
  {
    id: "dstfzc",
    short: "Diamond Star Trading FZC",
    name: "Diamond Star Trading FZC",
    sector: "Trading",
    location: "Office: Building C1, Offices 602 and 616, P.O. Box 21187, Ajman Free Zone, Ajman, United Arab Emirates",
    intro:
      "A UAE-based international trading company supporting procurement, sales and the sourcing and trading of recyclable commodities across international markets.",
    services: [
      "International procurement, sales, and trading of recyclable commodities — including ferrous and non-ferrous metal scrap, plastic (processed granules / washed & crushed waste bundles), and waste paper",
    ],
    logo: "/logos/light/dstfzc-color.png",
    logoClass: "scale-125",
    image: "/images/visual-trucks.jpg",
    email: "info@diamondstarfzc.com",
    phone: "+971 6 743 7260",
    web: "diamondstargrp.com",
  },
];

export const companyFilters = ["All companies", "Recycling", "Trading", "Technology", "FMCG", "Other"] as const;

export const timeline = [
  { when: "Today", title: "A diversified business portfolio", text: "Recycling, industry, trading, logistics, technology, real estate and consumer products." },
  { when: "Growth", title: "Expanding operating capabilities", text: "Industrial processing, new locations and specialist businesses joining the portfolio." },
  { when: "1986", title: "Recycling business origins", text: "Roots in wastepaper trading and materials activity." },
];

export const values = [
  { title: "Integrity & accountability", text: "Clear ownership of decisions and commitments across the portfolio.", image: "/media/site/integrity.jpg" },
  { title: "Quality in execution", text: "Practical delivery standards for industrial and commercial work.", image: "/media/site/group-quality.jpg" },
  { title: "Responsible resource use", text: "Better recovery and use of materials through recycling operations.", image: "/media/site/resource-use.jpg" },
  { title: "Safety always", text: "Safe working practice as a daily operating requirement.", image: "/media/site/safety.jpg" },
  { title: "Customer partnership", text: "Connect each enquiry to the right specialist company or unit.", image: "/media/site/customer.jpg" },
  { title: "Innovation & capability", text: "Build skills, systems and capacity for what industry needs next.", image: "/media/site/innovation.jpg" },
];

export const impactPillars = [
  { title: "Resource recovery", text: "Recycling metal, paper and plastic through specialist Group companies.", image: "/media/site/resource-recovery.jpg" },
  { title: "Responsible operations", text: "Quality, environmental care and safe work across plant floors.", image: "/media/site/responsible-operations.jpg" },
  { title: "People & safety", text: "Training and consistent practice that protect people at work.", image: "/media/site/people-safety.jpg" },
  { title: "Capability development", text: "Growing specialist businesses that serve industrial customers.", image: "/media/site/capability-development.jpg" },
];
