"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

type Dict = typeof en;

const en = {
  nav: {
    home: "Home",
    group: "The Group",
    companies: "Our Companies",
    sectors: "Our Sectors",
    impact: "Impact",
    contact: "Contact",
  },
  chrome: {
    search: "Search",
    menu: "Menu",
    ask: "Ask Yousef",
    results: "Results:",
    recently: "Recently searched:",
    noMatch: "No matching pages.",
    typeSearch: "Type to search companies, sectors and pages.",
    searchPh: "SEARCH",
    typeHere: "TYPE HERE",
    askHello: "Hala, how can we be of assistance?",
    page: "Page",
    company: "Company",
    sector: "Sector",
    english: "English",
    arabic: "العربية",
    connect: "Connect with us",
    sectorsTitle: "Sectors",
    footerBlurb: "Specialist business across industry, resources and technology.",
    privacy: "Privacy Policy | Terms & Conditions",
    copyright: "Copyright © {year} All rights reserved",
    presence: "Saudi Arabia · UAE",
  },
  stats: {
    industries: "Industries",
    companies: "Companies",
    units: "Operating units",
    presence: "Operating and trading presence",
  },
  filters: {
    all: "All companies",
    recycling: "Recycling",
    trading: "Trading",
    technology: "Technology",
    fmcg: "FMCG",
    other: "Other",
  },
  home: {
    eyebrow: "Industry / Resources / Technology",
    h1a: "Built for",
    h1b: "industry",
    h1c: "Connected for",
    h1d: "opportunity",
    lead:
      "Diamond Star Group brings together specialist businesses across recycling, engineering, materials trading, logistics, technology, real estate and consumer markets. We connect customers with practical capabilities, dependable supply and solutions built around real business needs.",
    ctaGroup: "Explore the Group",
    ctaSectors: "Our sectors",
    whoEyebrow: "Who we are",
    whoTitleA: "Diverse",
    whoTitleB: "Group",
    whoTitleC: "Connected",
    whoTitleD: "approach",
    whoP1:
      "From recovering valuable materials to supporting complex industrial requirements and enabling better-connected businesses, Diamond Star Group brings specialist companies together under one shared direction.",
    whoP2:
      "With roots in construction and recycling, the Group has developed a broader portfolio serving industrial customers, businesses and consumer markets. Our companies operate across complementary fields, combining sector knowledge with the flexibility to respond to different requirements.",
    whoCta: "Discover the Group",
    whatEyebrow: "What we do",
    whatTitleA: "Six areas of",
    whatTitleB: "capability",
    whatTitleC: "One connected",
    whatTitleD: "Group",
    whatLead: "Explore the sectors in which our companies work, and find the capabilities relevant to your business.",
    advEyebrow: "The Group advantage",
    advTitleA: "Specialist",
    advTitleB: "experience",
    advTitleC: "Practical",
    advTitleD: "solutions",
    exp1t: "A multi-sector perspective",
    exp1p:
      "A portfolio spanning industrial materials, engineering, technology and consumer markets gives customers access to a broad range of specialist business capabilities.",
    exp2t: "Connected operating capabilities",
    exp2p:
      "Our businesses bring together materials, processing, trading, transport and support functions to address requirements across the value chain.",
    exp3t: "A foundation built over time",
    exp3p:
      "The Group’s history includes construction and civil engineering roots dating to 1975 and recycling origins dating to 1986.",
    exp4t: "Quality, safety and responsibility",
    exp4p:
      "Relevant Group companies maintain certified management systems covering quality, environmental management and occupational health and safety, within their stated certification scopes.",
    journeyEyebrow: "Our journey",
    journeyTitleA: "Built on",
    journeyTitleB: "experience",
    journeyTitleC: "Moving with",
    journeyTitleD: "industry",
    journeyLead:
      "From our early work in construction and recycling to a diversified portfolio of specialist businesses, our journey reflects a continuing commitment to developing capability and creating lasting value.",
    journeyCta: "Our history",
    growthEyebrow: "Responsible growth",
    growthTitleA: "Making better use of",
    growthTitleB: "resources",
    growthLead:
      "We believe valuable materials should remain in productive use wherever practical. Through recycling, responsible operations and ongoing capability development, our businesses contribute to more resource-conscious industry.",
    growthCta: "Our approach to impact",
    talkEyebrow: "Start a conversation",
    talkTitleA: "Tell us what your business",
    talkTitleB: "needs",
    talkLead:
      "Whether your requirement relates to materials, recycling, engineering, trading or technology, we’ll help direct your enquiry to the right company within the Group.",
    talkCta: "Connect with us",
    talkCompanies: "View our companies",
    clientsEyebrow: "Our clients",
    clientsTitleA: "Trusted by teams and businesses like",
    clientsTitleB: "yours",
  },
  sectorsUi: {
    recycling: {
      name: "Recycling & Circular Economy",
      text: "Metal, paper and plastic recovery with industrial waste management across the Group’s recycling businesses.",
      cta: "Enquire about recycling",
      homeText:
        "Metal, paper and plastic recovery, recycling and trading that help return valuable materials to productive use.",
      homeCta: "Explore recycling",
      points: ["Metal scrap recovery", "Waste paper", "Plastic waste", "Industrial waste management", "Secure document destruction"],
    },
    engineering: {
      name: "Manufacturing, Engineering & Contracting",
      text: "Fabrication, cabling, processing and industrial support through specialist operating units.",
      cta: "Discuss an industrial requirement",
      homeText:
        "Industrial processing, aluminium fabrication, electrical cabling, contracting, dismantling and elevator-related activities.",
      homeCta: "Explore industrial capabilities",
      points: ["Aluminium fabrication", "Electrical cabling", "Industrial processing", "Elevator equipment", "Maintenance support"],
    },
    trading: {
      name: "Trading, Logistics & Supply Chain",
      text: "Materials trading and transport services linking local and international markets.",
      cta: "Make a trading enquiry",
      homeText:
        "Materials sourcing and trading, transportation, logistics and operational support connecting suppliers, customers and markets.",
      homeCta: "Explore trading & logistics",
      points: ["Ferrous and non-ferrous trading", "Paper and plastic trading", "Local and international sourcing", "Diamond Express logistics"],
    },
    technology: {
      name: "Technology & Digital Solutions",
      text: "IT products and managed support through Al Manar Digital Business Company (MDBC).",
      cta: "Discuss a technology project",
      homeText: "IT products and support, business software, systems integration and developing fintech capabilities through MDBC.",
      homeCta: "Explore digital solutions",
      points: ["IT products trading", "IT support services", "Business applications", "Infrastructure and networking"],
    },
    realestate: {
      name: "Real Estate & Development",
      text: "Real estate activity through the AYAT Development & Real Estate division of Al Yaqeen.",
      cta: "Real estate enquiries",
      homeText: "Property and development activities through the Group’s real estate division.",
      homeCta: "Explore real estate",
      points: ["Property and development enquiries", "Scope confirmed with the operating team"],
    },
    consumer: {
      name: "Consumer Products & Food",
      text: "Fragrance manufacturing and food-related activity through Abu Raihan and Niemat Al Tayibat.",
      cta: "Enquire about our products",
      homeText: "Fragrance manufacturing and trading, alongside food processing and commercial food-product activities.",
      homeCta: "Explore consumer businesses",
      points: ["Perfume manufacturing", "Food products", "Packaging", "Commercial food-product trading"],
    },
  },
  group: {
    eyebrow: "One Group",
    titleA: "One",
    titleB: "Group",
    titleC: "specialist",
    titleD: "businesses",
    titleE: "Shared ambition.",
    body: "Diamond Star Group brings together specialist companies across recycling, industry, trading, technology, real estate and consumer products, with operating and trading presence in Saudi Arabia and the UAE.",
    diffA: "Different",
    diffB: "capabilities",
    diffC: "A common",
    diffD: "direction",
    history: "A history of building and adapting",
    leadership: "Leadership",
    md: "Managing Director",
    leaderBody:
      "Diamond Star Group is led by its Managing Director, Mr. Basharat Ali Tanwar. From roots in wastepaper trading in 1986, the Group has grown into a portfolio of companies across recycling, industry, trading, technology, real estate and consumer products.",
    meet: "Meet our businesses",
    progressA: "Progress with",
    progressB: "purpose",
    vision: "Our vision",
    visionBody:
      "To be a leading Saudi business group recognised for dependable industrial capabilities and a connected portfolio of specialist companies.",
    mission: "Our mission",
    missionBody:
      "To deliver materials, engineering, trading, technology and consumer capabilities through the right company for each customer requirement.",
    principles: "Principles behind the way we work",
    tlToday: "Today",
    tlTodayTitle: "A diversified business portfolio",
    tlTodayText: "Recycling, industry, trading, logistics, technology, real estate and consumer products.",
    tlGrowth: "Growth",
    tlGrowthTitle: "Expanding operating capabilities",
    tlGrowthText: "Industrial processing, new locations and specialist businesses joining the portfolio.",
    tl1986: "1986",
    tl1986Title: "Recycling business origins",
    tl1986Text: "Roots in wastepaper trading and materials activity.",
  },
  values: {
    integrity: { title: "Integrity & accountability", text: "Clear ownership of decisions and commitments across the portfolio." },
    quality: { title: "Quality in execution", text: "Practical delivery standards for industrial and commercial work." },
    resource: { title: "Responsible resource use", text: "Better recovery and use of materials through recycling operations." },
    safety: { title: "Safety always", text: "Safe working practice as a daily operating requirement." },
    customer: { title: "Customer partnership", text: "Connect each enquiry to the right specialist company or unit." },
    innovation: { title: "Innovation & capability", text: "Build skills, systems and capacity for what industry needs next." },
  },
  companiesPage: {
    eyebrow: "A diversified Group",
    titleA: "Specialist",
    titleB: "companies",
    titleC: "One connected",
    titleD: "Group",
    lead: "Browse the portfolio by company. Each business keeps its own specialisation while remaining part of Diamond Star Group.",
    exploreA: "Explore our",
    exploreB: "portfolio",
    location: "Location",
    services: "Services",
    status: "Status",
    contact: "Contact",
  },
  sectorsPage: {
    eyebrow: "Our business portfolio",
    titleA: "Capabilities across connected",
    titleB: "industries",
    body: "Material recovery, industrial services, trading, technology, real estate and consumer products — each sector links to the companies that deliver it.",
    theSectors: "The sectors",
    findA: "Find the capability you",
    findB: "need",
    findLead: "Six connected areas of work. Open a sector to see what the Group offers, then enquire with the right team.",
    sectorLabel: "Sector",
    touchEyebrow: "Get in touch",
    touchA: "Ready to talk about your",
    touchB: "requirement",
    touchLead: "Share your materials, industrial or technology need and we will connect you with the right Diamond Star company.",
    touchCta: "Contact the Group",
  },
  impactPage: {
    eyebrow: "Responsible business",
    titleA: "Progress that puts",
    titleB: "resources",
    titleC: "to better use.",
    body: "Industrial progress, careful resource use and long-term value sit together in how Diamond Star Group operates.",
    approachA: "Our approach: impact begins with how business is",
    approachB: "done",
    approachLead: "Impact shows up in the materials recovered, the way plants are run, and the people who do the work.",
    pillars: {
      recovery: { title: "Resource recovery", text: "Recycling metal, paper and plastic through specialist Group companies." },
      operations: { title: "Responsible operations", text: "Quality, environmental care and safe work across plant floors." },
      people: { title: "People & safety", text: "Training and consistent practice that protect people at work." },
      capability: { title: "Capability development", text: "Growing specialist businesses that serve industrial customers." },
    },
  },
  contactPage: {
    eyebrow: "Contact Diamond Star Group",
    titleA: "Let’s discuss your next",
    titleB: "requirement",
    body: "Tell us what your business needs. We will help connect your enquiry with the relevant company or specialist team within Diamond Star Group.",
    helpA: "How can we",
    helpB: "help",
    thanks: "Thank you. Your enquiry has been recorded on this page for now. Use the email below if you need a direct reply today.",
    name: "Your name *",
    company: "Company name *",
    email: "Business email *",
    phone: "Phone",
    interest: "Area of interest *",
    select: "Select one from the list",
    message: "How can we help? *",
    send: "Send enquiry",
    reset: "Clear",
    direct: "Direct contacts",
  },
};

const ar: Dict = {
  nav: {
    home: "الرئيسية",
    group: "المجموعة",
    companies: "شركاتنا",
    sectors: "قطاعاتنا",
    impact: "الأثر",
    contact: "تواصل معنا",
  },
  chrome: {
    search: "بحث",
    menu: "القائمة",
    ask: "اسأل يوسف",
    results: "النتائج:",
    recently: "عمليات البحث الأخيرة:",
    noMatch: "لا توجد صفحات مطابقة.",
    typeSearch: "اكتب للبحث في الشركات والقطاعات والصفحات.",
    searchPh: "بحث",
    typeHere: "اكتب هنا",
    askHello: "هلا، كيف نقدر نخدمك؟",
    page: "صفحة",
    company: "شركة",
    sector: "قطاع",
    english: "English",
    arabic: "العربية",
    connect: "تواصل معنا",
    sectorsTitle: "القطاعات",
    footerBlurb: "أعمال متخصصة عبر الصناعة والموارد والتقنية.",
    privacy: "سياسة الخصوصية | الشروط والأحكام",
    copyright: "حقوق النشر © {year} جميع الحقوق محفوظة",
    presence: "المملكة العربية السعودية · الإمارات",
  },
  stats: {
    industries: "قطاعات",
    companies: "شركات",
    units: "وحدات تشغيل",
    presence: "حضور تشغيلي وتجاري",
  },
  filters: {
    all: "كل الشركات",
    recycling: "إعادة التدوير",
    trading: "التجارة",
    technology: "التقنية",
    fmcg: "السلع الاستهلاكية",
    other: "أخرى",
  },
  home: {
    eyebrow: "صناعة / موارد / تقنية",
    h1a: "بُنيت من أجل",
    h1b: "الصناعة",
    h1c: "مترابطة من أجل",
    h1d: "الفرصة",
    lead:
      "تجمع مجموعة دايموند ستار أعمالًا متخصصة في إعادة التدوير والهندسة وتجارة المواد والخدمات اللوجستية والتقنية والعقارات والأسواق الاستهلاكية. نربط العملاء بقدرات عملية وتوريد موثوق وحلول مبنية على احتياجات العمل الحقيقية.",
    ctaGroup: "استكشف المجموعة",
    ctaSectors: "قطاعاتنا",
    whoEyebrow: "من نحن",
    whoTitleA: "مجموعة",
    whoTitleB: "متنوعة",
    whoTitleC: "ونهج",
    whoTitleD: "مترابط",
    whoP1:
      "من استعادة المواد ذات القيمة إلى دعم المتطلبات الصناعية المعقدة وتمكين أعمال أكثر ترابطًا، تجمع مجموعة دايموند ستار شركات متخصصة تحت توجه مشترك واحد.",
    whoP2:
      "بجذور في البناء وإعادة التدوير، طوّرت المجموعة محفظة أوسع تخدم العملاء الصناعيين والأعمال والأسواق الاستهلاكية. تعمل شركاتنا في مجالات متكاملة تجمع معرفة القطاع مع مرونة الاستجابة لمتطلبات مختلفة.",
    whoCta: "اكتشف المجموعة",
    whatEyebrow: "ماذا نفعل",
    whatTitleA: "ستة مجالات",
    whatTitleB: "للقدرة",
    whatTitleC: "مجموعة",
    whatTitleD: "مترابطة",
    whatLead: "استكشف القطاعات التي تعمل فيها شركاتنا، واعثر على القدرات المناسبة لعملك.",
    advEyebrow: "ميزة المجموعة",
    advTitleA: "خبرة",
    advTitleB: "متخصصة",
    advTitleC: "وحلول",
    advTitleD: "عملية",
    exp1t: "منظور متعدد القطاعات",
    exp1p: "محفظة تمتد عبر المواد الصناعية والهندسة والتقنية والأسواق الاستهلاكية تمنح العملاء وصولًا إلى مجموعة واسعة من القدرات المتخصصة.",
    exp2t: "قدرات تشغيل مترابطة",
    exp2p: "تجمع أعمالنا المواد والمعالجة والتجارة والنقل ووظائف الدعم لتلبية المتطلبات عبر سلسلة القيمة.",
    exp3t: "أساس بُني عبر الزمن",
    exp3p: "يشمل تاريخ المجموعة جذورًا في البناء والهندسة المدنية منذ 1975 وأصول إعادة التدوير منذ 1986.",
    exp4t: "الجودة والسلامة والمسؤولية",
    exp4p:
      "تحافظ شركات المجموعة ذات الصلة على أنظمة إدارة معتمدة تغطي الجودة والإدارة البيئية والصحة والسلامة المهنية ضمن نطاقات الاعتماد المعلنة.",
    journeyEyebrow: "رحلتنا",
    journeyTitleA: "بُنيت على",
    journeyTitleB: "الخبرة",
    journeyTitleC: "وتتحرك مع",
    journeyTitleD: "الصناعة",
    journeyLead:
      "من أعمالنا المبكرة في البناء وإعادة التدوير إلى محفظة متنوعة من الأعمال المتخصصة، تعكس رحلتنا التزامًا مستمرًا بتطوير القدرة وخلق قيمة مستدامة.",
    journeyCta: "تاريخنا",
    growthEyebrow: "نمو مسؤول",
    growthTitleA: "استخدام أفضل لـ",
    growthTitleB: "الموارد",
    growthLead:
      "نؤمن بأن المواد ذات القيمة يجب أن تبقى في الاستخدام المنتج حيثما أمكن. عبر إعادة التدوير والتشغيل المسؤول وتطوير القدرات، تسهم أعمالنا في صناعة أكثر وعيًا بالموارد.",
    growthCta: "نهجنا في الأثر",
    talkEyebrow: "ابدأ محادثة",
    talkTitleA: "أخبرنا بما يحتاجه",
    talkTitleB: "عملك",
    talkLead:
      "سواء كان طلبك يتعلق بالمواد أو إعادة التدوير أو الهندسة أو التجارة أو التقنية، سنوجّه استفسارك إلى الشركة المناسبة داخل المجموعة.",
    talkCta: "تواصل معنا",
    talkCompanies: "عرض شركاتنا",
    clientsEyebrow: "عملاؤنا",
    clientsTitleA: "موثوقون لدى فرق وأعمال مثل",
    clientsTitleB: "عملكم",
  },
  sectorsUi: {
    recycling: {
      name: "إعادة التدوير والاقتصاد الدائري",
      text: "استعادة المعادن والورق والبلاستيك مع إدارة النفايات الصناعية عبر أعمال إعادة التدوير في المجموعة.",
      cta: "استفسر عن إعادة التدوير",
      homeText: "استعادة وتدوير وتجارة المعادن والورق والبلاستيك لإعادة المواد ذات القيمة إلى الاستخدام المنتج.",
      homeCta: "استكشف إعادة التدوير",
      points: ["استعادة خردة المعادن", "ورق النفايات", "نفايات البلاستيك", "إدارة النفايات الصناعية", "إتلاف المستندات الآمن"],
    },
    engineering: {
      name: "التصنيع والهندسة والمقاولات",
      text: "التصنيع والكابلات والمعالجة والدعم الصناعي عبر وحدات تشغيل متخصصة.",
      cta: "ناقش متطلبًا صناعيًا",
      homeText: "المعالجة الصناعية وتصنيع الألمنيوم والكابلات الكهربائية والمقاولات والتفكيك وأعمال المصاعد.",
      homeCta: "استكشف القدرات الصناعية",
      points: ["تصنيع الألمنيوم", "الكابلات الكهربائية", "المعالجة الصناعية", "معدات المصاعد", "دعم الصيانة"],
    },
    trading: {
      name: "التجارة والخدمات اللوجستية وسلسلة الإمداد",
      text: "تجارة المواد وخدمات النقل التي تربط الأسواق المحلية والدولية.",
      cta: "قدّم استفسارًا تجاريًا",
      homeText: "توريد وتجارة المواد والنقل واللوجستيات والدعم التشغيلي لربط الموردين والعملاء والأسواق.",
      homeCta: "استكشف التجارة واللوجستيات",
      points: ["تجارة الحديد وغير الحديد", "تجارة الورق والبلاستيك", "توريد محلي ودولي", "لوجستيات دايموند إكسبريس"],
    },
    technology: {
      name: "التقنية والحلول الرقمية",
      text: "منتجات تقنية المعلومات والدعم المُدار عبر شركة المنار للأعمال الرقمية (MDBC).",
      cta: "ناقش مشروعًا تقنيًا",
      homeText: "منتجات ودعم تقنية المعلومات وبرمجيات الأعمال وتكامل الأنظمة وتطوير قدرات التقنية المالية عبر MDBC.",
      homeCta: "استكشف الحلول الرقمية",
      points: ["تجارة منتجات تقنية المعلومات", "خدمات دعم تقنية المعلومات", "تطبيقات الأعمال", "البنية التحتية والشبكات"],
    },
    realestate: {
      name: "العقارات والتطوير",
      text: "نشاط عقاري عبر قسم AYAT للتطوير والعقارات التابع لليقين.",
      cta: "استفسارات عقارية",
      homeText: "أنشطة العقارات والتطوير عبر قسم العقارات في المجموعة.",
      homeCta: "استكشف العقارات",
      points: ["استفسارات العقارات والتطوير", "يُؤكَّد النطاق مع فريق التشغيل"],
    },
    consumer: {
      name: "المنتجات الاستهلاكية والغذاء",
      text: "تصنيع العطور والنشاط الغذائي عبر أبو ريحان ونعمات الطيبات.",
      cta: "استفسر عن منتجاتنا",
      homeText: "تصنيع وتجارة العطور إلى جانب تصنيع الأغذية وأنشطة المنتجات الغذائية التجارية.",
      homeCta: "استكشف الأعمال الاستهلاكية",
      points: ["تصنيع العطور", "المنتجات الغذائية", "التعبئة والتغليف", "تجارة المنتجات الغذائية التجارية"],
    },
  },
  group: {
    eyebrow: "مجموعة واحدة",
    titleA: "مجموعة",
    titleB: "واحدة",
    titleC: "وأعمال",
    titleD: "متخصصة",
    titleE: "وطموح مشترك.",
    body: "تجمع مجموعة دايموند ستار شركات متخصصة في إعادة التدوير والصناعة والتجارة والتقنية والعقارات والمنتجات الاستهلاكية، مع حضور تشغيلي وتجاري في المملكة العربية السعودية والإمارات.",
    diffA: "قدرات",
    diffB: "مختلفة",
    diffC: "واتجاه",
    diffD: "مشترك",
    history: "تاريخ من البناء والتكيّف",
    leadership: "القيادة",
    md: "العضو المنتدب",
    leaderBody:
      "تقود مجموعة دايموند ستار السيد بشارات علي تنور كعضو منتدب. من جذور تجارة ورق النفايات في 1986، نمت المجموعة إلى محفظة شركات في إعادة التدوير والصناعة والتجارة والتقنية والعقارات والمنتجات الاستهلاكية.",
    meet: "تعرّف على أعمالنا",
    progressA: "تقدّم ذو",
    progressB: "غاية",
    vision: "رؤيتنا",
    visionBody: "أن نكون مجموعة أعمال سعودية رائدة تُعرف بقدرات صناعية موثوقة ومحفظة مترابطة من الشركات المتخصصة.",
    mission: "رسالتنا",
    missionBody: "تقديم قدرات المواد والهندسة والتجارة والتقنية والاستهلاك عبر الشركة المناسبة لكل متطلب للعميل.",
    principles: "المبادئ التي نعمل بها",
    tlToday: "اليوم",
    tlTodayTitle: "محفظة أعمال متنوعة",
    tlTodayText: "إعادة التدوير والصناعة والتجارة واللوجستيات والتقنية والعقارات والمنتجات الاستهلاكية.",
    tlGrowth: "النمو",
    tlGrowthTitle: "توسيع القدرات التشغيلية",
    tlGrowthText: "معالجة صناعية ومواقع جديدة وأعمال متخصصة تنضم إلى المحفظة.",
    tl1986: "1986",
    tl1986Title: "بدايات أعمال إعادة التدوير",
    tl1986Text: "جذور في تجارة ورق النفايات ونشاط المواد.",
  },
  values: {
    integrity: { title: "النزاهة والمساءلة", text: "ملكية واضحة للقرارات والالتزامات عبر المحفظة." },
    quality: { title: "الجودة في التنفيذ", text: "معايير تسليم عملية للعمل الصناعي والتجاري." },
    resource: { title: "استخدام مسؤول للموارد", text: "استعادة واستخدام أفضل للمواد عبر عمليات إعادة التدوير." },
    safety: { title: "السلامة دائمًا", text: "ممارسات عمل آمنة كمتطلب تشغيلي يومي." },
    customer: { title: "شراكة العميل", text: "ربط كل استفسار بالشركة أو الوحدة المتخصصة المناسبة." },
    innovation: { title: "الابتكار والقدرة", text: "بناء المهارات والأنظمة والطاقة لما تحتاجه الصناعة لاحقًا." },
  },
  companiesPage: {
    eyebrow: "مجموعة متنوعة",
    titleA: "شركات",
    titleB: "متخصصة",
    titleC: "مجموعة",
    titleD: "مترابطة",
    lead: "تصفّح المحفظة حسب الشركة. يحتفظ كل عمل بتخصصه مع بقائه جزءًا من مجموعة دايموند ستار.",
    exploreA: "استكشف",
    exploreB: "محفظتنا",
    location: "الموقع",
    services: "الخدمات",
    status: "الحالة",
    contact: "التواصل",
  },
  sectorsPage: {
    eyebrow: "محفظة أعمالنا",
    titleA: "قدرات عبر صناعات",
    titleB: "مترابطة",
    body: "استعادة المواد والخدمات الصناعية والتجارة والتقنية والعقارات والمنتجات الاستهلاكية — كل قطاع يرتبط بالشركات التي تقدّمه.",
    theSectors: "القطاعات",
    findA: "اعثر على القدرة التي",
    findB: "تحتاجها",
    findLead: "ستة مجالات عمل مترابطة. افتح قطاعًا لترى ما تقدّمه المجموعة، ثم تواصل مع الفريق المناسب.",
    sectorLabel: "قطاع",
    touchEyebrow: "تواصل",
    touchA: "جاهز للحديث عن",
    touchB: "متطلبك",
    touchLead: "شارك حاجتك في المواد أو الصناعة أو التقنية وسنربطك بشركة دايموند ستار المناسبة.",
    touchCta: "تواصل مع المجموعة",
  },
  impactPage: {
    eyebrow: "أعمال مسؤولة",
    titleA: "تقدّم يضع",
    titleB: "الموارد",
    titleC: "في استخدام أفضل.",
    body: "يجتمع التقدّم الصناعي والاستخدام الحريص للموارد والقيمة طويلة الأمد في أسلوب عمل مجموعة دايموند ستار.",
    approachA: "نهجنا: يبدأ الأثر من كيفية",
    approachB: "إنجاز العمل",
    approachLead: "يظهر الأثر في المواد المستعادة وطريقة تشغيل المصانع والأشخاص الذين يؤدون العمل.",
    pillars: {
      recovery: { title: "استعادة الموارد", text: "إعادة تدوير المعادن والورق والبلاستيك عبر شركات متخصصة في المجموعة." },
      operations: { title: "تشغيل مسؤول", text: "الجودة والرعاية البيئية والعمل الآمن عبر أرضيات المصانع." },
      people: { title: "الناس والسلامة", text: "تدريب وممارسة ثابتة تحمي العاملين." },
      capability: { title: "تطوير القدرات", text: "تنمية أعمال متخصصة تخدم العملاء الصناعيين." },
    },
  },
  contactPage: {
    eyebrow: "تواصل مع مجموعة دايموند ستار",
    titleA: "لنناقش",
    titleB: "متطلبك التالي",
    body: "أخبرنا بما يحتاجه عملك. سنساعد في ربط استفسارك بالشركة أو الفريق المتخصص المناسب داخل مجموعة دايموند ستار.",
    helpA: "كيف يمكننا",
    helpB: "المساعدة",
    thanks: "شكرًا لك. تم تسجيل استفسارك في هذه الصفحة حاليًا. استخدم البريد أدناه إذا احتجت ردًا مباشرًا اليوم.",
    name: "الاسم *",
    company: "اسم الشركة *",
    email: "البريد الإلكتروني للعمل *",
    phone: "الهاتف",
    interest: "مجال الاهتمام *",
    select: "اختر من القائمة",
    message: "كيف نقدر نساعد؟ *",
    send: "إرسال الاستفسار",
    reset: "مسح",
    direct: "تواصل مباشر",
  },
};

const companyAr: Record<string, { short: string; name: string; intro: string; status?: string }> = {
  ayat: {
    short: "اليقين",
    name: "شركة اليقين للتجارة المتقدمة (AYAT)",
    intro:
      "اليقين شركة سعودية صناعية ومقاولات متخصصة في إعادة تدوير المعادن والكابلات الكهربائية وتصنيع الألمنيوم وحلول المصاعد وتطوير العقارات.",
  },
  dsarabia: {
    short: "دايموند ستار العربية",
    name: "شركة دايموند ستار العربية الصناعية",
    intro: "شركة صناعية سعودية تقدّم إعادة تدوير المعادن والورق والبلاستيك وتجارة الخردة والمعالجة الصناعية والنقل والخدمات اللوجستية.",
  },
  greencity: {
    short: "جرين سيتي",
    name: "شركة المدينة الخضراء الدولية للتجارة",
    intro: "شركة إعادة تدوير وتجارة في جدة متخصصة في إعادة تدوير الورق والكرتون واستعادة خردة المعادن وتجارة البلاستيك التجارية.",
  },
  tadwir: {
    short: "تدوير الجزيرة",
    name: "شركة تدوير الجزيرة للتجارة",
    intro: "في الدمام، تتخصص تدوير الجزيرة في إدارة النفايات الصناعية وإعادة تدوير الورق وتجارة خردة المعادن والبلاستيك وجمع المواد القابلة لإعادة التدوير.",
  },
  aburehan: {
    short: "أبو ريحان",
    name: "مصنع أبو ريحان للعطور",
    intro: "شركة سعودية لتصنيع وتجارة العطور بتاريخ يمتد إلى 1976، متخصصة في إنتاج العطور ومنتجاتها.",
  },
  namma: {
    short: "نماء الإنجاز",
    name: "مصنع نماء الإنجاز للصناعة",
    intro: "مشروع صناعي سعودي قيد التطوير يركّز على إعادة تدوير المعادن ومعالجة الألمنيوم والنحاس والتصنيع وتجارة المواد.",
    status: "متوقف حاليًا",
  },
  niemat: {
    short: "نعمات الطيبات",
    name: "شركة نعمات الطيبات لتصنيع الأغذية",
    intro: "شركة سعودية لتصنيع وتجارة الأغذية متخصصة في التصنيع والتعبئة والتوزيع والتوريد التجاري للغذاء.",
  },
  mdbc: {
    short: "MDBC",
    name: "شركة المنار للأعمال الرقمية (MDBC)",
    intro: "شركة تقنية سعودية تقدّم منتجات تقنية المعلومات وبرمجيات الأعمال والبنية الرقمية وتكامل الأنظمة وتطوير حلول التقنية المالية.",
  },
  dswr: {
    short: "DSWR",
    name: "دايموند ستار لإعادة تدوير النفايات (DSWR)",
    intro: "مشروع صناعي قيد التطوير لإعادة تدوير النفايات ومعالجة الموارد، يدعم طموحات المجموعة طويلة الأمد في الاقتصاد الدائري.",
    status: "متوقف · مخطط 1 يناير 2027",
  },
  dstfzc: {
    short: "دايموند ستار للتجارة FZC",
    name: "دايموند ستار للتجارة FZC",
    intro: "شركة تجارة دولية في الإمارات تدعم المشتريات والمبيعات وتوريد وتجارة السلع القابلة لإعادة التدوير عبر الأسواق الدولية.",
  },
};

type Ctx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
  companyCopy: (id: string, fallback: { short: string; name: string; intro: string; status?: string }) => {
    short: string;
    name: string;
    intro: string;
    status?: string;
  };
};

const LangContext = createContext<Ctx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("ds-lang");
    if (saved === "ar" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.classList.toggle("lang-ar", lang === "ar");
    window.localStorage.setItem("ds-lang", lang);
  }, [lang]);

  const value = useMemo<Ctx>(() => {
    const t = lang === "ar" ? ar : en;
    return {
      lang,
      setLang: setLangState,
      t,
      companyCopy(id, fallback) {
        if (lang !== "ar") return fallback;
        const hit = companyAr[id];
        return hit ? { ...fallback, ...hit } : fallback;
      },
    };
  }, [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang requires LangProvider");
  return ctx;
}

function selfCheck() {
  if (en.nav.home === ar.nav.home) throw new Error("i18n EN/AR nav identical");
  if (!ar.home.h1b.includes("الصناعة")) throw new Error("i18n missing Arabic home headline");
  if (!companyAr.ayat.short) throw new Error("i18n missing company Arabic");
}
selfCheck();
