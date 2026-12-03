import { brand, companies, sectors, stats, timeline } from "./data";

export type YousefAnswer = { text: string; href: string; label: string };

const MISS: YousefAnswer = {
  text: "I only answer from Diamond Star Group’s published portfolio. Try a company name, a sector, contact details, or ask where we operate.",
  href: "/companies",
  label: "Our Companies",
};

const STOP = new Set(
  "a an the is are was were be do does did what who where when how about of and or to for in on with me you tell please can i we our your this that from it its not no yes al hi hello hey thanks thank".split(
    " ",
  ),
);

type Row = YousefAnswer & { aliases: string[]; words: Set<string> };

function clip(text: string, max = 420) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max);
  const stop = slice.lastIndexOf(". ");
  return stop > 80 ? slice.slice(0, stop + 1) : `${slice.trimEnd()}…`;
}

function tokens(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .split(" ")
    .filter((word) => word.length > 2 && !STOP.has(word));
}

function row(text: string, href: string, label: string, aliases: string[], hay = ""): Row {
  const spoken = clip(text);
  const names = aliases.map((alias) => alias.toLowerCase().trim()).filter((alias) => alias.length > 2);
  return {
    text: spoken,
    href,
    label,
    aliases: names,
    words: new Set(tokens(`${label} ${names.join(" ")} ${hay} ${spoken}`)),
  };
}

const EXTRA: Record<string, string[]> = {
  ayat: ["Al Yaqeen", "Yaqeen", "AYAT", "aluminium", "elevator", "cabling", "AYCC", "real estate"],
  dsarabia: ["Diamond Star Arabia", "Najma", "Diamond Express", "logistics", "trucking"],
  greencity: ["Green City", "paper recycling", "cardboard", "OCC"],
  tadwir: ["Tadwir", "Tadwir Al Jazira", "Dammam", "Eastern Province"],
  aburehan: ["Abu Raihan", "perfume", "fragrance", "perfumes"],
  namma: ["Namma", "Namma Al Enjaz", "idle factory"],
  niemat: ["Niemat", "Niemat Al Tayibat", "food", "food processing"],
  mdbc: ["MDBC", "Al Manar", "Odoo", "fintech", "ERP", "IT support", "software"],
  dswr: ["DSWR", "waste recycling", "Diamond Star for Waste Recycling", "2027"],
  dstfzc: ["FZC", "Trading FZC", "Ajman", "UAE trading", "Diamond Star Trading"],
};

const rows: Row[] = [
  row(
    `Diamond Star Group is a diversified portfolio with ${stats[0].value} industries, ${stats[1].value} companies and operating and trading presence in Saudi Arabia and the UAE. Contact: ${brand.email} · ${brand.phone}.`,
    "/group",
    "The Group",
    ["diamond star", "diamond star group", "the group", "who are you", "about the group", "portfolio", "overview"],
    "specialist companies recycling engineering trading technology real estate consumer",
  ),
  row(
    `Group enquiries: ${brand.email} · ${brand.phone}. For UAE trading, Diamond Star Trading FZC is in Ajman Free Zone on +971 6 743 7260.`,
    "/contact",
    "Contact",
    ["contact", "email", "phone", "call", "reach you", "get in touch", "enquiry", "inquiry", "speak to"],
    "info@diamondstarfzc.com jeddah ajman",
  ),
  row(
    "Browse the six capability areas: recycling, manufacturing and contracting, trading and logistics, technology, real estate, and consumer products and food.",
    "/sectors",
    "Our Sectors",
    ["sectors", "capabilities", "what do you do", "services", "industries", "business lines"],
    sectors.map((item) => `${item.name} ${item.text}`).join(" "),
  ),
  row(
    "The portfolio companies page lists every business with services, locations and contact details.",
    "/companies",
    "Our Companies",
    ["companies", "subsidiaries", "businesses", "partners", "portfolio companies", "list of companies"],
    companies.map((item) => item.name).join(" "),
  ),
  row(
    "Impact covers resource recovery, responsible operations, people and safety, and capability development across the Group’s industrial work.",
    "/impact",
    "Impact",
    ["impact", "sustainability", "environment", "csr", "esg", "responsible", "circular"],
    "recycling recovery safety resources",
  ),
  row(
    timeline.map((item) => `${item.when}: ${item.title} — ${item.text}`).join(" "),
    "/group",
    "Our history",
    ["history", "founded", "since when", "1975", "1986", "origins", "journey", "timeline", "how long"],
    "construction recycling wastepaper",
  ),
  row(
    "Investors and partners can review the published Group overview, company cards and sector capabilities on this website, then email info@diamondstarfzc.com for a directed introduction. We do not publish unverified financial figures here.",
    "/group",
    "Investor overview",
    ["investor", "investors", "investment", "partner", "partnership", "due diligence", "financials", "revenue", "valuation", "shareholding"],
    "portfolio companies saudi uae",
  ),
  row(
    "Leadership: Diamond Star Group is led by Managing Director Mr. Basharat Ali Tanwar. From recycling roots in 1986, the Group grew into specialist companies across industry, trading, technology, real estate and consumer products.",
    "/group",
    "Leadership",
    ["ceo", "managing director", "leadership", "basharat", "tanwar", "owner", "founder"],
    "mr basharat ali tanwar",
  ),
  row(
    "Operating and trading presence: Saudi Arabia (Jeddah, Makkah, Eastern Province / Dammam) and the UAE (Ajman Free Zone for Diamond Star Trading FZC).",
    "/companies",
    "Locations",
    ["location", "locations", "jeddah", "dammam", "makkah", "ajman", "saudi", "ksa", "uae", "where are you", "offices", "facilities"],
    "jeddah industrial scrap city warehouse city modon",
  ),
  row(
    "For metal, paper or plastic recycling, start with Al Yaqeen, Diamond Star Arabia, Green City or Tadwir Al Jazira depending on material and location. Send quantity, material grade and site through Contact.",
    "/sectors#recycling",
    "Recycling",
    ["recycle", "recycling", "scrap", "metal scrap", "waste paper", "plastic waste", "baling"],
    "circular economy recovery",
  ),
  row(
    "Diamond Express (under Diamond Star Arabia) handles land transport, cross-border trucking in KSA and the GCC, 3PL, container terminal storage, customs clearance and ocean freight (FCL/LCL).",
    "/companies",
    "Diamond Express",
    ["diamond express", "trucking", "3pl", "customs", "freight", "container"],
    "logistics transport",
  ),
  row(
    "Paper and cardboard grades traded across Green City and Tadwir include OCC, NCC, POC, SOP, SWL, BBC, poly cups and tissue, plus plastics and scrap metal where listed on each company card.",
    "/companies",
    "Paper grades",
    ["occ", "ncc", "waste paper", "cardboard", "sop", "poly cups", "tissue"],
    "green city tadwir",
  ),
  row(
    "Idle or developing assets today: Namma Al Enjaz (idle pending setup) and DSWR (idle, proposed start 1 January 2027). Live operating companies are listed on Our Companies.",
    "/companies",
    "Idle / pipeline",
    ["idle", "pipeline", "planned", "coming soon", "not operating", "under development"],
    "namma dswr 2027",
  ),
  row(
    "Group values on this site: integrity and accountability, quality in execution, responsible resource use, safety always, customer partnership, and innovation and capability.",
    "/group",
    "Values",
    ["values", "culture", "principles", "ethics", "how you work"],
    "integrity quality safety",
  ),
  row(
    "Website: diamondstargrp.com for Group companies; MDBC also lists mdbc.co. UAE trading desk: Diamond Star Trading FZC, Ajman Free Zone.",
    "/contact",
    "Websites",
    ["website", "websites", "domain", "mdbc.co", "diamondstargrp"],
    "online presence",
  ),
  row(
    "To buy or sell recyclable commodities internationally, contact Diamond Star Trading FZC in Ajman Free Zone (+971 6 743 7260) or the relevant Saudi recycling company for local volumes.",
    "/companies",
    "Buy / sell materials",
    ["buy scrap", "sell scrap", "purchase", "supplier", "buyer", "commodity", "export", "import"],
    "ferrous non ferrous plastic paper",
  ),
  row(
    "For ERP, Odoo, IT support, networks or fintech billing tools, contact MDBC (Al Manar Digital Business Company). Details are on Our Companies.",
    "/companies",
    "MDBC / IT projects",
    ["need odoo", "need erp", "it support", "billing software", "payment integration"],
    "mdbc al manar technology",
  ),
  row(
    "Manufacturing, engineering and contracting cover aluminium fabrication, electrical cabling, industrial processing and elevator-related work, mainly through Al Yaqeen operating units.",
    "/sectors#engineering",
    "Engineering",
    ["engineering", "fabrication", "aluminium", "aluminum", "cabling", "contracting", "elevator", "construction"],
    "aycc specialist packages",
  ),
  row(
    "Trading and logistics include materials trading plus Diamond Express transport, cross-border trucking, 3PL and related supply-chain support.",
    "/sectors#trading",
    "Trading & logistics",
    ["trading", "logistics", "transport", "shipping", "freight", "supply chain", "truck"],
    "diamond express fcl lcl",
  ),
  row(
    "Technology and digital work sits with MDBC (Al Manar Digital Business Company): IT products, support, ERP/Odoo, integrations and developing fintech tools.",
    "/sectors#technology",
    "Technology",
    ["technology", "digital", "software", "it", "erp", "odoo", "fintech", "systems"],
    "mdbc al manar",
  ),
  row(
    "Real estate and development enquiries go through AYAT Development & Real Estate under Al Yaqeen. Scope is confirmed with the operating team.",
    "/sectors#realestate",
    "Real estate",
    ["real estate", "property", "development", "ayat real estate"],
    "residential commercial",
  ),
  row(
    "Consumer products cover Abu Raihan perfume manufacturing and Niemat Al Tayibat food processing and trading.",
    "/sectors#consumer",
    "Consumer products",
    ["consumer", "fmcg", "perfume", "fragrance", "food products"],
    "abu raihan niemat",
  ),
  ...sectors.map((item) =>
    row(
      `${item.name}: ${item.text} Key points: ${item.points.join("; ")}.`,
      `/sectors#${item.id}`,
      item.name,
      [item.name, item.id, item.cta],
      item.points.join(" "),
    ),
  ),
  ...companies.map((item) =>
    row(
      `${item.name}: ${item.intro}${item.status ? ` Status: ${item.status}.` : ""} Location: ${item.location}. Services include ${item.services.slice(0, 3).join("; ")}. Contact ${item.email} · ${item.phone}.`,
      "/companies",
      item.short,
      [item.name, item.short, item.id, ...(EXTRA[item.id] ?? [])],
      `${item.sector} ${item.services.join(" ")} ${item.web}`,
    ),
  ),
];

export function answerQuestion(query: string): YousefAnswer {
  const q = query.toLowerCase().trim();
  if (!q) return MISS;

  if (/^(hi|hello|hey|hola|hala|salam|assalam)\b/.test(q)) {
    return {
      text: "Hala. Ask me about a company, sector, location, contact details, or what the Group does. I answer from the published Diamond Star portfolio only.",
      href: "/companies",
      label: "Browse companies",
    };
  }

  const words = tokens(query);
  const ranked = rows
    .map((item) => {
      let aliasLen = 0;
      for (const alias of item.aliases) if (q.includes(alias)) aliasLen = Math.max(aliasLen, alias.length);
      let s = aliasLen ? aliasLen + 8 : 0;
      for (const word of words) if (item.words.has(word)) s += item.label.toLowerCase().includes(word) ? 5 : 2;
      return { item, s, aliasLen };
    })
    .sort((a, b) => b.s - a.s || b.aliasLen - a.aliasLen);

  const best = ranked[0];
  const next = ranked[1];
  if (!best || best.s < 6) return MISS;
  if (next && best.aliasLen === 0 && next.aliasLen === 0 && best.s - next.s < 2) return MISS;
  return { text: best.item.text, href: best.item.href, label: best.item.label };
}

function selfCheck() {
  const dswr = answerQuestion("What is DSWR?");
  if (!/2027/i.test(dswr.text) || !/idle/i.test(dswr.text)) throw new Error("Yousef missed DSWR");
  const ayat = answerQuestion("Tell me about Al Yaqeen");
  if (!/Jeddah/i.test(ayat.text) && !/Yaqeen/i.test(ayat.text)) throw new Error("Yousef missed Al Yaqeen");
  const contact = answerQuestion("What is your email?");
  if (!/info@diamondstarfzc.com/i.test(contact.text)) throw new Error("Yousef missed contact");
  const miss = answerQuestion("What is the weather on Mars?");
  if (!/published portfolio/i.test(miss.text)) throw new Error("Yousef invented an answer");
}

selfCheck();
