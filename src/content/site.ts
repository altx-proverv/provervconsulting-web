export const site = {
  name: "ProVerv Consulting",
  url: "https://www.provervconsulting.com",
  email: "support@proverv.com",
  calendly: "https://calendly.com/hemal-proverv/audit",
  // Company page URL goes here; the footer link appears once it is set.
  linkedinCompany: "",
  linkedinFounder: "https://www.linkedin.com/in/hemalify",
  entity: "ProVerv Consulting OPC Private Limited",
  title: "ProVerv Consulting | AI-powered business operations consulting",
  tagline: "AI-powered business operations consulting for B2B service companies and the public sector",
  description:
    "We audit how your organization runs, find where cost and effort leak out, and design a leaner way to operate. Every engagement starts with a Business Operations Audit. Book a free discovery call.",
};

export const problems = [
  "The same data gets typed into three different systems.",
  "Approvals sit in inboxes for days.",
  "Every new hire brings a new tool, spreadsheet and workaround.",
  "Reports take a week to build and are stale when they land.",
  "Senior people spend hours on work that doesn't need them.",
  "Nobody can say what one process actually costs to run.",
];

export const drivers = [
  {
    name: "Manual and repeated work",
    text: "Tasks done by hand, again and again, that a cleaner process or the right tool would remove.",
  },
  {
    name: "Duplication",
    text: "The same work done twice, by different people or in different systems.",
  },
  {
    name: "Handoffs and waiting",
    text: "Work stalled between teams, approvals and queues, where nobody owns the gap.",
  },
  {
    name: "Tool and vendor sprawl",
    text: "Overlapping software, unused seats and contracts that renew without review.",
  },
  {
    name: "Capacity in the wrong place",
    text: "Skilled, expensive people absorbed by low-value coordination work.",
  },
  {
    name: "Rework and errors",
    text: "Time spent fixing what should have been right the first time.",
  },
];

export type Stage = {
  id: string;
  n: string;
  name: string;
  line: string;
  text: string;
  deliverable: string;
  items: string[];
  note?: string;
};

export const stages: Stage[] = [
  {
    id: "audit",
    n: "01",
    name: "Audit",
    line: "Find the improvement opportunities.",
    text: "Our first engagement with every client. We take one function or workflow and map it end to end: who does what, with which tools, at what cost, and where time and money leak out.",
    deliverable: "Operational Audit Report",
    items: [
      "Current operating structure and process map",
      "Cost drivers and avoidable spend",
      "Inefficiencies, duplication and manual effort",
      "Where AI and automation could help",
      "Prioritized improvement opportunities",
    ],
    note: "The Audit is always the first paid engagement.",
  },
  {
    id: "diagnose",
    n: "02",
    name: "Diagnose",
    line: "Find the root causes.",
    text: "We work out why the problems the Audit found exist, which business problems sit behind them, and what they cost you. Then we rank the opportunities so you know where to act first.",
    deliverable: "Diagnostic Assessment",
    items: [
      "Root-cause analysis",
      "The business problems behind each symptom",
      "Financial and operational impact",
      "A quantified business case, where your data supports one",
    ],
  },
  {
    id: "design",
    n: "03",
    name: "Design",
    line: "Design a solution that fits you.",
    text: "We design a solution for your organization, not a template: simpler processes, clear ownership, and the AI capabilities that fit your workflows and problems.",
    deliverable: "Solution Design Blueprint",
    items: [
      "Redesigned processes and workflows",
      "Where AI capabilities fit, and how",
      "Standard operating procedures",
      "Governance and performance measures",
      "A roadmap for your team to implement",
    ],
  },
  {
    id: "advise",
    n: "04",
    name: "Advise",
    line: "Stay with you as it runs.",
    text: "Once the solution is designed, we stay on as your advisor through an ongoing retainer: reviewing progress, answering the hard questions and adjusting the design as you learn.",
    deliverable: "Advisory retainer",
    items: [
      "Regular progress and performance reviews",
      "Executive recommendations",
      "Guidance while your team implements",
      "Design adjustments as results come in",
    ],
  },
];

export type Service = {
  id: string;
  name: string;
  statement: string;
  challenge: string;
  deliverables: string;
  problems: string[];
};

export const services: Service[] = [
  {
    id: "sales",
    name: "Sales Operations",
    statement: "We assess how leads become revenue and design sales workflows, CRM practices and reporting your team will keep using.",
    challenge: "Deals stall and forecasts are guesswork",
    deliverables: "Pipeline process map, CRM governance rules, sales reporting design",
    problems: [
      "Sellers spend hours on CRM updates instead of selling",
      "Forecasts change every week and nobody trusts them",
      "Deals slow down at the handoff from sales to delivery",
    ],
  },
  {
    id: "marketing",
    name: "Marketing Operations",
    statement: "We assess how campaigns and leads move through your marketing and design a leaner flow from first touch to sales handoff.",
    challenge: "Leads fall through the cracks",
    deliverables: "Lead flow map, routing and handoff rules, campaign workflow design",
    problems: [
      "Leads wait days before anyone follows up",
      "Campaign reports are rebuilt by hand every month",
      "Overlapping marketing tools that each do part of the job",
    ],
  },
  {
    id: "customer-success",
    name: "Customer Success Operations",
    statement: "We assess how clients are onboarded, served and renewed, and design consistent ways of working that protect retention.",
    challenge: "Onboarding new clients takes too long",
    deliverables: "Onboarding journey map, playbooks, account health signals",
    problems: [
      "Every client onboarding is rebuilt from scratch",
      "Renewals are noticed only when they're at risk",
      "Escalations bounce between teams without an owner",
    ],
  },
  {
    id: "delivery",
    name: "Service Delivery Operations",
    statement: "We assess how work moves from signed contract to delivered outcome and design delivery workflows that protect margin.",
    challenge: "Projects overrun and margins shrink",
    deliverables: "Delivery workflow map, intake and resourcing rules, delivery standards",
    problems: [
      "Scope creep that never reaches the invoice",
      "Skilled people idle on one project and overloaded on another",
      "Rework because requirements are captured differently every time",
    ],
  },
  {
    id: "finance",
    name: "Finance Operations",
    statement: "We assess billing, collections, reconciliation and expense processes and design finance workflows that close faster with less manual effort.",
    challenge: "Billing and collections are slow",
    deliverables: "Order-to-cash and expense process maps, approval rules, automation candidates",
    problems: [
      "Invoices go out late because work sign-off is unclear",
      "Month-end reconciliation done by hand across systems",
      "Collections follow-up that depends on one person",
    ],
  },
  {
    id: "procurement",
    name: "Procurement Operations",
    statement: "We assess how you buy, approve and renew, and design procurement workflows that give you control and visibility of spend.",
    challenge: "Software and vendor costs keep growing",
    deliverables: "Purchase-to-pay process map, approval matrix, vendor and renewal governance",
    problems: [
      "Duplicate tools and unused software seats",
      "Contracts that renew by default without review",
      "Slow approvals that push teams to buy around the process",
    ],
  },
  {
    id: "people",
    name: "HR & Recruitment Operations",
    statement: "We assess hiring, onboarding and workforce processes and design people operations that are repeatable and well owned.",
    challenge: "Hiring and onboarding are manual",
    deliverables: "Hire-to-onboard process map, stage definitions, onboarding checklists",
    problems: [
      "Candidates stall between interview rounds",
      "Onboarding rebuilt for every new joiner",
      "Workforce data spread across spreadsheets",
    ],
  },
  {
    id: "contracts",
    name: "Contract Lifecycle Operations",
    statement: "We assess how contracts are requested, approved, stored and renewed, and design contract workflows that keep obligations visible.",
    challenge: "Contracts and renewals slip",
    deliverables: "Request-to-renewal process map, approval paths, obligation and renewal tracking design",
    problems: [
      "Approvals stuck in long email chains",
      "Missed renewals and notice periods",
      "Obligations nobody tracks after signature",
    ],
  },
  {
    id: "reporting",
    name: "Executive Reporting & Decision Support",
    statement: "We assess how leadership information is produced and used, and design a reporting rhythm that supports faster decisions.",
    challenge: "Leadership waits on reports",
    deliverables: "Reporting inventory, decision metrics set, reporting cadence and ownership",
    problems: [
      "Reports that take days to build and arrive too late",
      "Different teams quoting different numbers for the same thing",
      "Decisions waiting on data nobody owns",
    ],
  },
  {
    id: "data",
    name: "Research & Data Operations",
    statement: "We assess how research and business data is collected, cleaned and used, and design data workflows you can trust.",
    challenge: "Our data is messy and hard to trust",
    deliverables: "Data flow map, data quality standards, enrichment workflow design",
    problems: [
      "Duplicate and outdated records across systems",
      "The same research repeated by different teams",
      "Data cleaned by hand before every report",
    ],
  },
];

export const aiStages = [
  {
    name: "In assessment",
    text: "AI reads process documents, tickets, emails and system exports in hours, so we can map how work really runs across far more evidence than interviews alone.",
  },
  {
    name: "In diagnosis",
    text: "AI finds patterns, duplication and outliers across thousands of records, so root causes are backed by your data rather than opinion.",
  },
  {
    name: "In solution design",
    text: "AI helps us test options and draft processes and SOPs, and we identify which AI capabilities fit your specific workflows and problems.",
  },
];

export const peopleDo = [
  "Decide what matters to your organization and what to change",
  "Test every finding with the people who do the work",
  "Design changes your team will actually adopt",
  "Stand behind every recommendation we make",
];

export const fitYes = [
  "B2B service companies: consultancies, agencies, IT and technology services, BPO and shared services, professional services, staffing, logistics and fleet services, and more",
  "Government institutions and public sector organizations",
  "From early-stage startups to established organizations",
  "Anywhere in the world, where we can work together in English",
];

export const fitNo = [
  "Companies that sell physical or packaged products, including product e-commerce",
  "Consumer-facing (B2C) businesses",
  "Software development or IT implementation projects",
];

export const reasons = [
  {
    name: "Operating experience",
    text: "Led by a founder with about 20 years running operations, including roles at Google and Amazon. We have done this work, not only studied it.",
  },
  {
    name: "A defined method",
    text: "Every engagement follows Audit, Diagnose, Design, Advise, with a written deliverable at each stage.",
  },
  {
    name: "Scoped before we start",
    text: "We agree the function, the questions and the deliverable before any fee. No open-ended programs.",
  },
  {
    name: "Honest numbers",
    text: "We size opportunities from your own data. Where the data doesn't support a figure, we don't give one.",
  },
];

export const auditOutline = [
  "Scope and baseline: what we reviewed and how it runs today",
  "Process map of the function, end to end",
  "Findings: where time, money and effort are lost",
  "Cost drivers, with evidence",
  "Opportunities ranked by impact and effort",
  "Recommended next steps",
];

// Case studies: replace any [bracketed] text with the real details before launch.
export type CaseStudy = {
  level: string;
  title: string;
  client: string;
  challenge: string;
  work: string;
  results: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    level: "Business operations",
    title: "Zero-to-one operations for startup launches",
    client: "Early-stage startups in healthcare, skincare and image consulting",
    challenge: "Founders needed to launch a minimum viable product and reach market fit without the operations to support it. [Add the specific starting point.]",
    work: "Set up operational governance, reporting dashboards and a customer onboarding process to support each launch. [Add how the work ran.]",
    results: [
      "MVP launched with operational governance, reporting dashboards and customer onboarding in place",
      "[Add a measurable result]",
    ],
  },
  {
    level: "One function: Procurement",
    title: "Procurement operations for a fleet technology company",
    client: "A hybrid software development company serving fleet management with IoT devices (CCTV, ADAS, DMS, GPS) for sensitive operations such as banking cash vans and transporters",
    challenge: "[Add the procurement problem: for example, approval delays, supplier sprawl or spend visibility.]",
    work: "Optimized procurement operations across purchasing, supplier and approval workflows. [Add what changed.]",
    results: ["[Add a measurable result]", "[Add a second result]"],
  },
  {
    level: "One problem: Service desk throughput",
    title: "Productivity improvement for an IT service desk BPO",
    client: "An IT service desk business process outsourcing provider",
    challenge: "Throughput was below the level the contract required, putting the provider at risk of service-level penalties. [Add detail.]",
    work: "[Add what was changed: for example, workflow, staffing model, routing or quality checks.]",
    results: [
      "Throughput increased from 87% to 98%",
      "About $200,000 a month in penalties avoided, around $2.4 million a year",
    ],
  },
];

export const faqs = [
  {
    q: "What happens on the free discovery call?",
    a: "It's a short video call. You tell us about one function or workflow and the problem you see. We ask how the work runs today. Before the call ends, we tell you honestly whether a Business Operations Audit makes sense and what it would cover. There's no obligation.",
  },
  {
    q: "How is pricing set?",
    a: "Pricing is engagement-based: we agree the scope first, then send a written proposal. The Business Operations Audit is the entry engagement, and ongoing advisory is available as a retainer. We don't publish prices because no two scopes are the same.",
  },
  {
    q: "What do we get from an Audit?",
    a: "A written Operational Audit Report covering how the function runs today, where cost and effort are lost, and the improvement opportunities we recommend, ranked by impact and effort. We walk your leadership through it.",
  },
  {
    q: "Do you implement the solution?",
    a: "No. Implementation is your team's responsibility. We audit, diagnose and design the solution, then advise you through an ongoing retainer while your team puts it in place.",
  },
  {
    q: "Can you guarantee savings?",
    a: "No one honestly can. Results depend on the function, where it starts, the scope we agree and how much of the plan you put into practice. We size opportunities from your own data and tell you when the evidence isn't strong enough to put a number on it.",
  },
  {
    q: "How do you handle our data?",
    a: "We sign a confidentiality agreement before you share anything sensitive. We only use tools you have agreed to, ask for the minimum data the analysis needs, and remove personal details wherever we can.",
  },
  {
    q: "Who do you work with?",
    a: "B2B service companies of every size, from startups to established firms, and government institutions and public sector organizations. We don't work with product companies or consumer businesses.",
  },
  {
    q: "Where is ProVerv based?",
    a: "ProVerv Consulting is registered in India and works with clients around the world, remotely and in English. When you book, Calendly shows available times in your own time zone.",
  },
];

// Photos: add files to public/team/ with these exact names (JPG, portrait, about 800x1000).
// Until a file exists, the site shows the person's initials.
export const founder = {
  name: "Hemal Dua",
  title: "Founder & CEO",
  photo: "hemal-dua-2026-12.jpg",
  initials: "HD",
};

export const team = [
  { name: "Sreeyoga", title: "Business Development Manager", photo: "sreeyoga.jpg", initials: "S" },
  { name: "Yyashwanth Rao", title: "Chief of Process Excellence", photo: "yyashwanth-rao.jpg", initials: "YR" },
  { name: "Kamya", title: "Product Manager", photo: "kamya.jpg", initials: "K" },
  { name: "Asmit Verma", title: "Technical Architect", photo: "asmit-verma.jpg", initials: "AV" },
];
