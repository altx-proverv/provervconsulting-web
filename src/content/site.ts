export const site = {
  name: "ProVerv Consulting",
  url: "https://www.provervconsulting.com",
  email: "support@proverv.com",
  calendly: "https://calendly.com/hemal-proverv/audit",
  entity: "ProVerv Consulting OPC Private Limited",
  title: "ProVerv Consulting | AI-powered business operations consulting for US B2B service companies",
  description:
    "We audit how your service business runs, find where cost and effort leak out, and design a leaner way to operate. Book a free discovery call.",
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
    line: "See the work as it really runs.",
    text: "We take one function or workflow and map it end to end: who does what, with which tools, at what cost, and where time and money leak out. We look for manual work, duplication, idle capacity and the places automation or AI could help.",
    deliverable: "Operational Audit Report",
    items: [
      "Current operating structure and process map",
      "Cost drivers and avoidable spend",
      "Inefficiencies, duplication and manual effort",
      "Opportunities for automation and AI",
      "First cost-optimization recommendations",
    ],
    note: "The Audit is where every engagement starts, and our first paid step.",
  },
  {
    id: "diagnose",
    n: "02",
    name: "Diagnose",
    line: "Find the causes and size the impact.",
    text: "We dig into why the problems the Audit found exist, and what they cost you. Then we rank the opportunities by impact and effort, so you know where to act first.",
    deliverable: "Diagnostic Assessment",
    items: [
      "Root-cause analysis",
      "Financial and operational impact",
      "Opportunities ranked by impact and effort",
      "A quantified business case, where your data supports one",
    ],
  },
  {
    id: "design",
    n: "03",
    name: "Design",
    line: "Redesign how the work flows.",
    text: "We design a practical, leaner way to run the function: simpler processes, clear ownership, and automation only where it pays for itself.",
    deliverable: "Business Operations Optimization Blueprint",
    items: [
      "Redesigned processes and workflow",
      "Standard operating procedures",
      "Automation opportunity map",
      "Governance and performance measures",
      "Implementation roadmap",
    ],
  },
  {
    id: "advise",
    n: "04",
    name: "Advise",
    line: "Guide the change.",
    text: "We help your leadership evaluate and put the changes into practice, as a defined project or an ongoing advisory retainer. Your team stays in charge of the work.",
    deliverable: "Advisory support",
    items: [
      "Executive recommendations",
      "Implementation guidance",
      "Performance review framework",
      "Project-based or retainer advisory",
    ],
  },
];

export type Service = {
  id: string;
  name: string;
  scope: string;
  challenge: string;
  audit: string;
  diagnose: string;
  design: string;
  advise: string;
};

export const services: Service[] = [
  {
    id: "sales",
    name: "Sales Operations",
    scope: "Sales workflows, CRM processes, pipeline management and reporting.",
    challenge: "Deals stall and forecasts are guesswork",
    audit: "Map how a lead becomes a deal: CRM steps, handoffs and reporting effort.",
    diagnose: "Find where deals stall, where data is re-entered and where sellers lose selling time.",
    design: "A simpler pipeline, CRM rules people follow and a lighter reporting rhythm.",
    advise: "Guide the rollout and set the measures that show it's working.",
  },
  {
    id: "marketing",
    name: "Marketing Operations",
    scope: "Campaign operations, lead management and marketing workflows.",
    challenge: "Leads fall through the cracks",
    audit: "Trace a campaign and a lead from launch to the sales handoff.",
    diagnose: "Size the cost of manual list work, overlapping tools and lost leads.",
    design: "Clear lead routing, a campaign workflow and a leaner tool stack.",
    advise: "Support the change and the handoff agreement with sales.",
  },
  {
    id: "customer-success",
    name: "Customer Success Operations",
    scope: "Client onboarding, retention workflows and service coordination.",
    challenge: "Onboarding new clients takes too long",
    audit: "Map onboarding, renewals and escalations as they really happen.",
    diagnose: "Find the delays and repeat work that cost time and goodwill.",
    design: "Standard onboarding paths, playbooks and early-warning signals.",
    advise: "Help your team adopt them and track the effect on retention.",
  },
  {
    id: "delivery",
    name: "Service Delivery Operations",
    scope: "Project intake, resourcing, delivery workflows and utilization.",
    challenge: "Projects overrun and margins shrink",
    audit: "Follow the work from signed contract to delivered outcome.",
    diagnose: "Find where scope creep, idle capacity and rework erode margin.",
    design: "Intake rules, a resourcing rhythm and delivery standards.",
    advise: "Guide implementation and margin tracking by project.",
  },
  {
    id: "finance",
    name: "Finance Operations",
    scope: "Billing, accounts receivable, expense management and finance workflows.",
    challenge: "Billing and collections are slow",
    audit: "Map billing, collections and expense processes, and the effort they take.",
    diagnose: "Find the causes of late invoices, slow collections and manual reconciliation.",
    design: "Cleaner billing cycles, approval rules and candidates for automation.",
    advise: "Support the rollout with your finance team and advisers.",
  },
  {
    id: "procurement",
    name: "Procurement Operations",
    scope: "Purchasing workflows, supplier processes, governance and spend.",
    challenge: "Software and vendor costs keep growing",
    audit: "Review how software, services and suppliers are bought and renewed.",
    diagnose: "Find duplicate tools, unused seats and contracts renewed by default.",
    design: "Simple purchasing rules, an owner for every contract and a renewal calendar.",
    advise: "Guide vendor reviews and set renegotiation priorities.",
  },
  {
    id: "people",
    name: "HR & Recruitment Operations",
    scope: "Recruiting workflows, employee onboarding and workforce processes.",
    challenge: "Hiring and onboarding are manual",
    audit: "Map hiring and onboarding steps, the tools involved and the time spent.",
    diagnose: "Find where candidates stall and where onboarding is rebuilt every time.",
    design: "Repeatable hiring stages, onboarding checklists and clear ownership.",
    advise: "Support adoption across hiring managers.",
  },
  {
    id: "contracts",
    name: "Contract Lifecycle Operations",
    scope: "Contract workflows, approvals, renewals and obligation tracking.",
    challenge: "Contracts and renewals slip",
    audit: "Trace contracts from request to signature to renewal.",
    diagnose: "Find approval bottlenecks and missed renewals or obligations.",
    design: "Templates, approval paths and an obligation and renewal tracker.",
    advise: "Guide the rollout across legal, finance and sales.",
  },
  {
    id: "reporting",
    name: "Executive Reporting & Decision Support",
    scope: "Executive workflows, management reporting and decision support.",
    challenge: "Leadership waits on reports",
    audit: "Map how leadership reports are built and how decisions get made.",
    diagnose: "Find duplicated reporting effort and data that arrives too late to use.",
    design: "A short set of decision metrics, one reporting rhythm and clear owners.",
    advise: "Help leadership run the new cadence.",
  },
  {
    id: "data",
    name: "Research & Data Operations",
    scope: "Research workflows, data quality, enrichment and business intelligence.",
    challenge: "Our data is messy and hard to trust",
    audit: "Map how data is collected, cleaned, enriched and used.",
    diagnose: "Find quality gaps and research that gets repeated.",
    design: "Data standards, enrichment workflows and AI-assisted checks where they pay off.",
    advise: "Guide adoption and set clear data ownership.",
  },
];

export const aiDoes = [
  "Reads process documents, tickets and interview notes in hours, not weeks",
  "Analyzes exports from your CRM, billing or project tools",
  "Flags duplication, outliers and patterns across thousands of records",
  "Drafts first versions of process maps and SOPs",
];

export const peopleDo = [
  "Decide what matters to your business and what to change",
  "Test every finding with the people who do the work",
  "Design changes your team will actually adopt",
  "Stand behind every recommendation we make",
];

export const fitYes = [
  "Based in the United States, or anywhere else in the world",
  "Startups and small to mid-sized companies",
  "You sell services to other businesses: agencies, consultancies, professional and technical services, staffing, managed services and more",
  "Operating costs are rising, or workflows have outgrown the way you started",
];

export const fitNo = [
  "Companies that sell physical or packaged products",
  "Consumer-facing (B2C) businesses",
  "Software development or IT implementation projects",
];

export const reasons = [
  {
    name: "Operating experience",
    text: "Led by a founder with about 20 years running operations at global technology companies. We have done this work, not only studied it.",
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
    text: "We size savings from your own data. Where the data doesn't support a figure, we don't give one.",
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

export const faqs = [
  {
    q: "What happens on the free discovery call?",
    a: "It's a 30-minute video call. You tell us about one function or workflow and the problem you see. We ask how the work runs today. Before the call ends, we tell you honestly whether an Audit makes sense and what it would cover. There's no obligation.",
  },
  {
    q: "How much does an engagement cost?",
    a: "Fees depend on the function, its size and the scope we agree. After the discovery call we send a written proposal with a fixed fee for the Audit. We don't publish prices because no two scopes are the same.",
  },
  {
    q: "What do we get from an Audit?",
    a: "A written Operational Audit Report covering how the function runs today, where cost and effort are lost, and the opportunities we recommend, ranked by impact and effort. We walk your leadership through it.",
  },
  {
    q: "Will you run the work for us?",
    a: "No. We audit, diagnose, design and advise. Your team keeps running the business and owns the changes, with our guidance if you want it.",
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
    q: "Do you only work with tech companies?",
    a: "No. We work with any startup or small to mid-sized company that sells services to other businesses. Most of our clients are in the United States, and we welcome companies from other countries too.",
  },
  {
    q: "Where is ProVerv based?",
    a: "ProVerv Consulting is registered in India and works with clients remotely, mainly in the United States. Discovery calls run Tuesday to Thursday, 11:00 AM to 2:00 PM Eastern; if that doesn't suit your time zone, email us and we'll find a time.",
  },
];

export const costRanges = [
  "Under $10k a month",
  "$10k to $50k a month",
  "$50k to $150k a month",
  "Over $150k a month",
  "Not sure",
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
