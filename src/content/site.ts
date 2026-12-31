export const site = {
  name: "ProVerv Consulting",
  url: "https://www.provervconsulting.com",
  email: "support@proverv.com",
  calendly: "https://calendly.com/hemal-proverv/audit",
  // Company page URL goes here; the footer link appears once it is set.
  linkedinCompany: "",
  linkedinFounder: "https://www.linkedin.com/in/hemaldua",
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

export const sectors = [
  "Professional services and consulting",
  "IT and technology services",
  "Business process outsourcing (BPO) and shared services",
  "Marketing, creative and digital agencies",
  "Logistics, mobility and fleet services",
  "Government and public sector institutions",
];

export const outOfScope = [
  "Product manufacturing, retail and e-commerce",
  "Consumer (B2C) businesses",
  "Software development and IT implementation",
  "Staff augmentation and managed services",
];

export const reasons = [
  {
    name: "Advisory-only alignment",
    text: "We do not sell staffing, managed services or software, so our recommendations focus solely on making your operation leaner.",
  },
  {
    name: "Focused where it matters",
    text: "Each engagement targets the function or workflow with the greatest impact, and every solution is designed around your organization.",
  },
  {
    name: "Commercial discipline",
    text: "A free discovery call and a scoped Audit come first. You decide whether to continue to Diagnose, Design and Advise.",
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

// Case studies follow the ProVerv case study template: Snapshot, Context, Challenge,
// Approach, Impact, What the client owns now. ProVerv does not publish client quotes.
// Client names are withheld; publication approved by the clients without their names.
export type CaseStudy = {
  id: string;
  metric?: { from: number; to: number; unit: string; label: string; decimals?: number };
  stat?: { value: string; label: string };
  level: string;
  title: string;
  headline: string;
  snapshot: { label: string; value: string }[];
  context: string;
  challenge: string;
  baseline: { metric: string; value: string; how: string }[];
  approach: { stage: string; text: string }[];
  impact: { metric: string; before: string; after: string; change: string; period: string; status: string }[];
  impactNote?: string;
  owns: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "service-desk",
    metric: { from: 86.7, to: 98, unit: "%", label: "Throughput, within 60 days", decimals: 1 },
    level: "One problem",
    title: "Service desk throughput raised from 86.7% to 98% in 60 days",
    headline:
      "A 24x7 IT service desk for a US bank, losing money to penalties on its monthly billing, moved back within its global delivery framework.",
    snapshot: [
      { label: "Client type", value: "BPO running 24x7 IT service desk operations for a US-based bank" },
      { label: "Scale", value: "300+ agents across shifts; calls, chats, email, ticketing and incident management" },
      { label: "Function", value: "Service Delivery Operations" },
      { label: "Engagement level", value: "One problem" },
      { label: "Stages delivered", value: "Audit, Diagnose, Design" },
      { label: "Duration", value: "60 days to result" },
    ],
    context:
      "An India-based BPO delivering round-the-clock IT service desk support to a US bank, with more than 300 agents handling about 6,000 calls alongside chats, email, ticketing and incident management.",
    challenge:
      "Throughput stood at 86.7% against a global delivery framework of 97% to 98.5%, and the shortfall brought penalties that cut directly into monthly billing. There were no SOPs, handling times were high, shrinkage was high, cross-skilling was under-used, and knowledge gaps, work avoidance and discipline issues went unchecked.",
    baseline: [
      { metric: "Throughput", value: "86.7%", how: "Against a 97% to 98.5% global delivery framework" },
      { metric: "Contract penalties", value: "Applied to monthly billing", how: "Client billing" },
      { metric: "Standard operating procedures", value: "None", how: "Audit" },
      { metric: "Average handling time and shrinkage", value: "High", how: "Queue and workforce reports" },
    ],
    approach: [
      { stage: "Audit", text: "Reviewed queue, staffing and performance data across every channel and found the gaps behind the shortfall." },
      { stage: "Diagnose", text: "Traced the throughput loss to how agent availability was set on the queues and how performance was reviewed, ranked and rewarded." },
      { stage: "Design", text: "Reset agent availability on the queues, rebuilt the performance review and stack-ranking logic around capacity and shift planning, and introduced a performance-based incentive plan." },
      { stage: "Where AI helped", text: "Found reporting gaps, automated the reports, and built the performance management and stack-ranking logic." },
      { stage: "Client team's role", text: "The client's team rolled out every change." },
    ],
    impact: [
      { metric: "Throughput", before: "86.7%", after: "98%", change: "+11.3 points", period: "60 days", status: "Verified" },
      { metric: "Delivery framework (97% to 98.5%)", before: "Below", after: "Within", change: "Back within framework", period: "60 days", status: "Verified" },
    ],
    impactNote: "Handle time, SLA compliance, response and call quality, and incident management reporting also improved.",
    owns: "The client's team runs the queue availability rules, the performance review and stack-ranking model, the incentive plan and the automated reports.",
  },
  {
    id: "procurement",
    stat: { value: "₹2 crore", label: "Losses identified in procurement" },
    level: "One function",
    title: "₹2 crore in hidden losses found in a fleet IoT company's procurement",
    headline:
      "A seven-month engagement rebuilt procurement for a ₹67 crore fleet technology company, from sourcing and approvals to returns and reporting.",
    snapshot: [
      { label: "Client type", value: "Hybrid software company in fleet management IoT; ₹67 crore turnover, 500+ people" },
      { label: "Scale", value: "About ₹50 lakh a month of IoT device procurement" },
      { label: "Function", value: "Procurement Operations" },
      { label: "Engagement level", value: "One function" },
      { label: "Stages delivered", value: "Audit, Diagnose, Design, Advise (advisory retainer)" },
      { label: "Duration", value: "7 months" },
    ],
    context:
      "The company supplies and supports fleet IoT devices, including CCTV, ADAS, DMS and GPS, for sensitive operations such as banking cash vans and transporters, buying about ₹50 lakh of devices a month.",
    challenge:
      "Procurement had no spend visibility, slow approvals, no timely reconciliation and no reverse logistics. Weak contracts and a near-monopoly supplier left warranties unclaimed, while weak device testing, no inventory planning and a broken ERP caused returns, delayed deployments and customer escalations.",
    baseline: [
      { metric: "Spend visibility", value: "None", how: "Audit" },
      { metric: "Reverse logistics and warranty claims", value: "Not in place", how: "Audit" },
      { metric: "Sourcing", value: "Single dominant supplier, weak contracts, no RFx process", how: "Audit" },
      { metric: "Inventory planning and minimum order quantities", value: "None", how: "Audit" },
      { metric: "ERP and reconciliation", value: "Broken; stock and accounts not tallying", how: "Audit" },
    ],
    approach: [
      { stage: "Audit", text: "Mapped the value stream from sourcing to deployment and returns, and found the blockers, repeated steps, overlaps and communication gaps." },
      { stage: "Diagnose", text: "Quantified ₹2 crore in losses from missing reverse logistics and unclaimed supplier warranties." },
      { stage: "Design", text: "Wrote SOPs, an RFx process and an operating workflow with named owners, specified an automated ERP and a real-time management dashboard, and recommended a new procurement hire." },
      { stage: "Advise", text: "Stayed on a seven-month advisory retainer while the internal systems were rebuilt." },
      { stage: "Client team's role", text: "The client's team, with ProVerv advising, built the automated ERP, ran the RFx process and launched the dashboard." },
    ],
    impact: [
      { metric: "Losses identified", before: "Not visible", after: "₹2 crore", change: "Reverse logistics and warranty claims put in place", period: "7 months", status: "Verified" },
      { metric: "Spend visibility", before: "None", after: "Real-time management dashboard", change: "In place", period: "7 months", status: "Verified" },
      { metric: "Sourcing", before: "No RFx process", after: "Structured RFx process", change: "In place", period: "7 months", status: "Verified" },
      { metric: "Process ownership", before: "Unassigned", after: "Owners named in the SOPs", change: "In place", period: "7 months", status: "Verified" },
    ],
    owns: "The client's team runs procurement on the new SOPs, RFx process, automated ERP and dashboard, with a named owner for each step.",
  },
  {
    id: "startups",
    stat: { value: "45 days", label: "From idea to soft launch" },
    level: "Whole operation",
    title: "Service startups taken from idea to soft launch in 45 days",
    headline:
      "Founders in consulting, marketing, real estate and events launched in 45 days, each with a 90-day go-to-market roadmap.",
    snapshot: [
      { label: "Client type", value: "Early-stage service startups: image consulting, digital marketing, skincare consulting, real estate consulting, event management" },
      { label: "Function", value: "Business launch and go-to-market" },
      { label: "Engagement level", value: "Whole operation" },
      { label: "Stages delivered", value: "Phase 1: soft launch. Phase 2: go-to-market roadmap" },
      { label: "Model", value: "Done-with-you consulting with coaching and on-demand mentoring" },
      { label: "Duration", value: "45-day launch, then a 90-day roadmap" },
    ],
    context: "First-time founders setting up service businesses, each starting from an idea and nothing else.",
    challenge:
      "None of the founders had an offer, an operating setup or a launch plan, and they needed to reach the market quickly without building the wrong things first.",
    baseline: [
      { metric: "Business in place", value: "Idea only", how: "Founder intake" },
      { metric: "Offer, operations and launch plan", value: "None", how: "Founder intake" },
    ],
    approach: [
      { stage: "Phase 1: launch", text: "Ran each founder through the altX 45-day plan: Clarity, Market, Offer, Operating, AI Execution and Soft Launch." },
      { stage: "Phase 2: go to market", text: "Built a 90-day go-to-market roadmap for each business." },
      { stage: "Support", text: "Combined consulting with coaching and on-demand mentoring, then handed over." },
      { stage: "Client team's role", text: "Each founder built and launched their own business." },
    ],
    impact: [
      { metric: "Launch", before: "Idea only", after: "Soft launched", change: "45 days", period: "Phase 1", status: "Verified" },
      { metric: "Go-to-market plan", before: "None", after: "90-day roadmap", change: "Delivered", period: "Phase 2", status: "Verified" },
      { metric: "Launch scope delivered", before: "n/a", after: "100%", change: "Every startup", period: "Phases 1 and 2", status: "Verified" },
    ],
    impactNote: "Client revenue after launch was outside the scope of the engagement.",
    owns: "Each founder runs their business on their own launch plan and 90-day go-to-market roadmap.",
  },
];

export const faqs = [
  {
    q: "What happens on the free discovery call?",
    a: "It's a 30-minute video call. You tell us about one function or workflow and the problem you see, and we ask how the work runs today. Before the call ends, we tell you honestly whether an Audit makes sense and what it would cover. There's no obligation.",
  },
  {
    q: "Where do we start?",
    a: "With the one function or workflow that costs you the most, whether that is billing, procurement, onboarding or delivery. If you already know where the pain is, we start there. If you don't, the Audit pinpoints it with evidence. Focusing on one area means faster findings and a decision you can act on.",
  },
  {
    q: "What do we get from an Audit?",
    a: "A written Operational Audit Report covering how the function runs today, where time, cost and effort are lost, and the opportunities we recommend, ranked by impact and effort. Where your data supports it, opportunities are sized, so you know what is worth fixing first. We walk your leadership through it.",
  },
  {
    q: "How much does an engagement cost?",
    a: "Fees depend on the function, its size and the scope we agree. After the discovery call we send a written proposal with a fixed fee for the Audit. We don't publish prices because no two scopes are the same.",
  },
  {
    q: "What am I committing to?",
    a: "If you proceed after the free discovery call, the first commitment is the scoped Audit. We agree the scope, fee and deliverable in writing before any work begins, so there are no open-ended programs or surprise invoices. Diagnose, Design and Advise are separate decisions, taken only when the Audit findings justify them.",
  },
  {
    q: "What will you need from our team?",
    a: "Very little of their time. We use your existing data, documents and system exports where possible, with AI speeding up the review, plus short, scheduled sessions with the people who run the workflow. Day-to-day operations continue without disruption.",
  },
  {
    q: "Will you run the work for us?",
    a: "No. We audit, diagnose, design and advise. Your team keeps running the business and owns the changes, and that is by design: changes your people own are the ones that last, and you never become dependent on an outside firm. If you want our guidance while you implement, we stay on as advisors, reviewing progress and adjusting the design as results come in.",
  },
  {
    q: "Can you guarantee savings?",
    a: "No one honestly can. Results depend on the function, where it starts, the scope we agree and how much of the plan you put into practice. We size opportunities from your own data and tell you when the evidence isn't strong enough to put a number on it.",
  },
  {
    q: "How do you handle our data?",
    a: "We sign a confidentiality agreement before you share anything sensitive. We only use tools you have agreed to, ask for the minimum data the analysis needs, and remove personal details wherever we can. Your information is never shared outside the engagement.",
  },
  {
    q: "Do you only work with tech companies?",
    a: "No. We work with B2B service companies and public sector organizations across sectors, including professional services, IT services, shared services and BPO, agencies and logistics.",
  },
  {
    q: "Where is ProVerv based?",
    a: "ProVerv Consulting is registered in India and works remotely with clients worldwide. Available discovery call times are shown in your local time zone when you schedule.",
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

// The ten consulting areas as defined in the final company deck (slides 6–9).
// Used by the Business Operations Ecosystem graphic and, later, the functions explorer.
// High-level capabilities only: the internal microservice taxonomy stays out of the website.
export type Capability = {
  id: string;
  num: string;
  name: string;
  summary: string;
  assesses: string;
  audits: string;
  delivers: string;
  landing?: { href: string; label: string };
};

export const capabilities: Capability[] = [
  {
    id: "sales",
    num: "01",
    name: "Sales Operations",
    summary: "CRM workflow, pipeline administration, forecasting, and reporting efficiency.",
    assesses: "Manual CRM entry, forecast inaccuracy, quote-to-close handoffs.",
    audits: "CRM hygiene, pipeline stages, sales-to-delivery handoffs.",
    delivers: "Standardized CRM governance, lean SOPs & pipeline scorecard.",
  },
  {
    id: "procurement",
    num: "02",
    name: "Procurement Operations",
    summary: "Purchasing process, sourcing workflow, supplier coordination, and spend visibility.",
    assesses: "Maverick spend, fragmented vendor/SaaS renewals, slow approvals, low cost visibility.",
    audits: "Requisition workflows, vendor onboarding, recurring spend & renewal calendars.",
    delivers: "Tiered approval matrix, vendor intake SOPs & spend-visibility governance.",
    landing: { href: "/procurement-audit", label: "See the 14-day Procurement Spend & Savings Audit" },
  },
  {
    id: "customer-success",
    num: "03",
    name: "Customer Success Operations",
    summary: "Onboarding, renewal workflows, account health, and service coordination.",
    assesses: "Delayed client kickoff, reactive renewals, fragmented handoffs.",
    audits: "Post-sale onboarding steps, account health & escalation paths.",
    delivers: "Standardized onboarding playbooks, health indicators & KPI cadence.",
  },
  {
    id: "finance",
    num: "04",
    name: "Finance Operations",
    summary: "Billing, collections workflow, reconciliation preparation, and expense processes.",
    assesses: "Delayed invoicing, manual time-to-bill reconciliation, slow collections & messy expenses.",
    audits: "Invoicing triggers, AR follow-up, pre-close prep & expense approvals.",
    delivers: "Billing-trigger SOPs, collections escalation workflows & cash-cycle visibility.",
  },
  {
    id: "people",
    num: "05",
    name: "HR & Recruitment Operations",
    summary: "Hiring workflows, ATS processes, scheduling, and employee onboarding.",
    assesses: "Slow interview scheduling, underutilized ATS, inconsistent scoring & fragmented onboarding.",
    audits: "Requisition-to-offer workflows, ATS stages & Day-1 onboarding checklists.",
    delivers: "Streamlined ATS workflows, scorecard SOPs & unified onboarding blueprints.",
  },
  {
    id: "reporting",
    num: "06",
    name: "Executive Reporting & Decision Support",
    summary: "Executive reporting, meeting workflows, and cross-functional action tracking.",
    assesses: "Manual leadership reporting, unproductive recurring meetings & dropped action items.",
    audits: "Weekly/monthly reporting prep, meeting cadences & decision-tracking logs.",
    delivers: "Executive brief templates, meeting-to-action SOPs & operating-rhythm blueprint.",
  },
  {
    id: "delivery",
    num: "07",
    name: "Service Delivery Operations",
    summary: "Project intake, resourcing, delivery workflows, and utilization.",
    assesses: "Scope creep, idle capacity, rework & shrinking project margins.",
    audits: "Project intake, resourcing, delivery workflows & utilization.",
    delivers: "Intake rules, resourcing rhythm, delivery standards & margin tracking.",
  },
  {
    id: "marketing",
    num: "08",
    name: "Marketing Operations",
    summary: "Campaign processes, lead handoffs, segmentation, and performance reporting.",
    assesses: "Slow MQL-to-sales handoffs, campaign QA gaps, manual reporting.",
    audits: "Campaign checklists, CRM sync, lead routing & attribution effort.",
    delivers: "Lead-routing architecture, funnel specs & marketing-to-sales SLA.",
  },
  {
    id: "contracts",
    num: "09",
    name: "Contract Lifecycle Operations",
    summary: "Approvals, repositories, obligations, renewals, and contract workflows.",
    assesses: "Scattered agreements, slow redline loops, missed renewals & untracked obligations.",
    audits: "Request-to-signature workflow, repository structure & obligation handoffs.",
    delivers: "Centralized contract taxonomy, approval workflows & renewal alert playbook.",
  },
  {
    id: "data",
    num: "10",
    name: "Research & Data Operations",
    summary: "Research workflows, verification, enrichment, and internal data quality.",
    assesses: "Duplicate CRM records, stale account data, inconsistent research & manual prep.",
    audits: "Data intake sources, deduplication rules, enrichment & hygiene ownership.",
    delivers: "Data-hygiene SOPs, validation rules & ongoing data-quality scorecard.",
  },
];

// ===== Final company deck content (authoritative) =====

// Slide 2: the operational drag
export const drags = [
  { id: "manual", name: "Manual Effort", text: "Skilled teams spending billable or high-value hours on repetitive administrative steps." },
  { id: "fragmentation", name: "System Fragmentation", text: "Disconnected CRM, billing, project, and reporting tools requiring constant copy-paste reconciliation." },
  { id: "duplication", name: "Duplicated Work", text: "Overlapping reviews, redundant approvals, and repeated data entry across departments." },
  { id: "handoff", name: "Handoff Friction", text: "Delays and errors when client work or internal data moves between sales, delivery, finance, and support." },
  { id: "visibility", name: "Poor Spend Visibility", text: "Limited clarity into baseline operational costs, vendor overlap, and true workflow bottlenecks." },
];

// Slide 3: two pillars
export const pillars = [
  {
    id: "human",
    label: "Pillar 01",
    name: "Human Consulting Judgment",
    text: "We evaluate context, organizational nuance, governance, and real-world team constraints before recommending a single change.",
  },
  {
    id: "ai",
    label: "Pillar 02",
    name: "AI-Assisted Operational Analysis",
    text: "We use AI tools responsibly to map workflows faster, surface hidden patterns, and pinpoint practical automation and simplification opportunities.",
  },
];

// Slide 10: four opportunity assessment lenses
export const lenses = [
  { id: "time", num: "01", name: "Time & Effort Leakage", text: "Identifying manual steps and coordination overhead that consume skilled team capacity." },
  { id: "handoffs", num: "02", name: "Workflow & Handoff Bottlenecks", text: "Pinpointing delays, rework, and unclear ownership between sales, delivery, finance, and support." },
  { id: "duplication", num: "03", name: "Process & Tool Duplication", text: "Uncovering redundant workflows, overlapping software tools, and fragmented data paths." },
  { id: "governance", num: "04", name: "Governance & Spend Controls", text: "Establishing clearer approval thresholds, baseline tracking, and operational accountability." },
];

// Slides 4–5: methodology and deliverables
export const journey = [
  {
    id: "audit",
    num: "01",
    tag: "Initial paid engagement",
    name: "Audit",
    text: "Review in-scope workflows, baseline spending, cost drivers, handoffs, manual effort, duplication, and automation opportunities.",
    deliverable: "Operational Audit Report",
    deliverableText: "Documented findings and prioritized cost-optimization opportunities. Scoped to one function or workflow, with minimal disruption to daily operations.",
  },
  {
    id: "diagnose",
    num: "02",
    tag: "Root-cause assessment",
    name: "Diagnose",
    text: "Deeper impact analysis, operational data validation, cost baselining, opportunity sizing, and prioritization across key bottlenecks.",
    deliverable: "Diagnostic Assessment & Business Case",
    deliverableText: "Structured assessment and business case where operational data permits. Opportunities are sized only where the evidence supports it.",
  },
  {
    id: "design",
    num: "03",
    tag: "Operational blueprinting",
    name: "Design",
    text: "Redesign processes, governance, SOPs, operating workflows, measurement frameworks, and practical AI enablement.",
    deliverable: "Practical Optimization Blueprint",
    deliverableText: "Redesigned workflows, SOPs, governance, and phased internal implementation roadmap built for your team to own and maintain independently.",
  },
  {
    id: "advise",
    num: "04",
    tag: "Executive guidance",
    name: "Advise",
    text: "Ongoing advisory through a retainer: progress reviews and guidance while your team implements. ProVerv does not execute or manage client operations.",
    deliverable: "Advisory Review Frameworks",
    deliverableText: "Executive decision-support cadence, governance checklists, and KPI progress-review frameworks. Advisory oversight only, never outsourced execution.",
  },
];

// Slide 15: how engagements move forward
export const progression = [
  { num: "01", name: "Free Discovery Call", text: "Confirm fit and the priority function or workflow." },
  { num: "02", name: "Operational Audit", text: "Map the function, baseline costs and opportunities." },
  { num: "03", name: "Diagnosis", text: "Root causes, impact and opportunity sizing." },
  { num: "04", name: "Design & Advise", text: "Solution blueprint, then an ongoing advisory retainer." },
];
