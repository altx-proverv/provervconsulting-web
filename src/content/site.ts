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
// Approach, Impact, What the client owns now, optional quote.
// Replace any [bracketed] text with the real details before launch. Report verified results only.
export type CaseStudy = {
  id: string;
  metric?: { from: number; to: number; unit: string; label: string };
  level: string;
  title: string;
  headline: string;
  snapshot: { label: string; value: string }[];
  context: string;
  challenge: string;
  baseline: { metric: string; value: string; how: string }[];
  approach: { stage: string; text: string }[];
  impact: { metric: string; before: string; after: string; change: string; period: string; status: string }[];
  owns: string;
  quote?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "service-desk",
    metric: { from: 87, to: 98, unit: "%", label: "Service desk throughput" },
    level: "One problem",
    title: "Throughput restored for an IT service desk BPO",
    headline: "Throughput rose from 87% to 98%, removing about $200,000 a month in contract penalties.",
    snapshot: [
      { label: "Client type", value: "IT service desk BPO [size band, delivery model]" },
      { label: "Function", value: "Service Delivery Operations" },
      { label: "Engagement level", value: "One problem" },
      { label: "Stages delivered", value: "[Audit / Diagnose / Design / Advise]" },
      { label: "Duration", value: "[Weeks or months]" },
      { label: "ProVerv team", value: "[Who worked on it]" },
    ],
    context: "An IT service desk BPO delivering support under contracted service levels. [Add scale: seats, ticket volume, number of client contracts.]",
    challenge:
      "Throughput stood at 87%, below the level the contract required. The shortfall exposed the provider to penalties of about $200,000 a month. [Add the root cause in the client's words.]",
    baseline: [
      { metric: "Throughput", value: "87%", how: "[Source and period]" },
      { metric: "Penalty exposure", value: "About $200,000 a month", how: "[Contract SLA terms]" },
    ],
    approach: [
      { stage: "Audit", text: "[What was mapped: ticket flow, routing, shift patterns, quality checks]" },
      { stage: "Diagnose", text: "[Root causes found and how they were prioritised]" },
      { stage: "Design", text: "[What changed]" },
      { stage: "Advise", text: "[How the client team was supported through rollout]" },
      { stage: "Client team's role", text: "[Who implemented]" },
    ],
    impact: [
      { metric: "Throughput", before: "87%", after: "98%", change: "+11 points", period: "[Period]", status: "[Verified]" },
      { metric: "Penalties avoided", before: "About $200,000 a month", after: "$0 [confirm]", change: "About $2.4 million a year, annualised", period: "[Period]", status: "[Verified]" },
    ],
    owns: "[The process or scorecard the client team runs today.]",
  },
  {
    id: "procurement",
    level: "One function",
    title: "Procurement operations for a fleet technology company",
    headline: "Purchasing, supplier and approval workflows optimized for an IoT fleet solutions provider. [Add the headline result.]",
    snapshot: [
      { label: "Client type", value: "Hybrid software development company serving fleet management [size band]" },
      { label: "Function", value: "Procurement Operations" },
      { label: "Engagement level", value: "One function" },
      { label: "Stages delivered", value: "[Audit / Diagnose / Design / Advise]" },
      { label: "Duration", value: "[Weeks or months]" },
      { label: "ProVerv team", value: "[Who worked on it]" },
    ],
    context:
      "The company builds and supports IoT fleet solutions, including CCTV, ADAS, DMS and GPS, for sensitive operations such as banking cash vans and transporters. [Add scale: device volume, supplier count, monthly spend.]",
    challenge: "[The procurement problem and what it cost: for example, slow approvals delaying deployments, supplier sprawl, or poor spend visibility.]",
    baseline: [
      { metric: "[e.g. Purchase approval cycle time]", value: "[Value]", how: "[Source and period]" },
      { metric: "[e.g. Active suppliers per category]", value: "[Value]", how: "[Source and period]" },
      { metric: "[e.g. Spend under contract]", value: "[Value]", how: "[Source and period]" },
    ],
    approach: [
      { stage: "Audit", text: "[Requisition-to-payment workflow, vendor onboarding, recurring spend]" },
      { stage: "Diagnose", text: "[Root causes and priorities]" },
      { stage: "Design", text: "[For example: approval matrix, vendor intake SOP, spend-visibility governance]" },
      { stage: "Advise", text: "[Support during rollout]" },
      { stage: "Client team's role", text: "[Who implemented]" },
    ],
    impact: [
      { metric: "[Metric]", before: "[Value]", after: "[Value]", change: "[Change]", period: "[Period]", status: "[Verified]" },
      { metric: "[Cost or time metric]", before: "[Value]", after: "[Value]", change: "[Change]", period: "[Period]", status: "[Verified]" },
    ],
    owns: "[The procurement process and controls the client team runs today.]",
  },
  {
    id: "startups",
    level: "Whole operation",
    title: "Zero-to-one operations for startup launches",
    headline: "MVPs launched with governance, reporting dashboards and customer onboarding in place. [Add the headline result.]",
    snapshot: [
      { label: "Client type", value: "Early-stage startups in healthcare, skincare and image consulting [how many]" },
      { label: "Function", value: "Operations setup across functions" },
      { label: "Engagement level", value: "Whole operation" },
      { label: "Stages delivered", value: "[Audit / Diagnose / Design / Advise]" },
      { label: "Duration", value: "[Weeks or months, per launch]" },
      { label: "ProVerv team", value: "[Who worked on it]" },
    ],
    context: "Founders preparing to launch a minimum viable product and reach market fit. [Add the stage, team size and launch timeline.]",
    challenge:
      "The founders had no operations to support a launch. [Add what was missing at the start, such as no onboarding process, no reporting, or unclear ownership, and what that risked.]",
    baseline: [
      { metric: "[e.g. Time from sign-up to onboarded customer]", value: "[Value or no process]", how: "[Source]" },
      { metric: "[e.g. Reporting in place]", value: "[None / manual]", how: "[Source]" },
    ],
    approach: [
      { stage: "Audit", text: "[What existed and what was missing]" },
      { stage: "Design", text: "Operational governance, reporting dashboards and a customer onboarding process for each launch" },
      { stage: "Advise", text: "[How the founders were supported through launch]" },
      { stage: "Client team's role", text: "[Who ran it]" },
    ],
    impact: [
      { metric: "MVP launched", before: "Not launched", after: "Launched with governance, dashboards and onboarding in place", change: "n/a", period: "[Launch date]", status: "Verified" },
      { metric: "[e.g. Onboarding time or first-customer count]", before: "[Value]", after: "[Value]", change: "[Change]", period: "[Period]", status: "[Verified]" },
    ],
    owns: "[The governance and reporting rhythm the founders run today.]",
  },
];

export const faqs = [
  {
    q: "Where do we start?",
    a: "With the one function or workflow that costs you the most, whether that is billing, procurement, onboarding or delivery. If you already know where the pain is, we start there. If you don't, the Audit pinpoints it with evidence. Focusing on one area means faster findings and a decision you can act on.",
  },
  {
    q: "What do we walk away with?",
    a: "An Operational Audit Report your leadership can act on. It maps how the work runs today, shows where time, money and effort are lost, and ranks the improvement opportunities by impact and effort. Where your data supports it, opportunities are sized, so you know what is worth fixing first.",
  },
  {
    q: "What are we committing to?",
    a: "Only the Audit. Scope, deliverable and fee are agreed in a written proposal before any work begins, so there are no open-ended programs or surprise invoices. Diagnose, Design and Advise are optional. You move forward only when the Audit findings justify it.",
  },
  {
    q: "How much of our team's time does it take?",
    a: "Very little. Most of the analysis runs on your existing data, documents and system exports, with AI speeding up the review. We hold short, scheduled sessions with the people who run the work, so day-to-day operations continue without disruption.",
  },
  {
    q: "Is our data protected?",
    a: "Yes. We sign a mutual NDA before you share anything. We request only the data the analysis needs, use only tools you approve, and remove personal details wherever possible. Your information is never shared outside the engagement.",
  },
  {
    q: "Who implements the changes?",
    a: "Your team does, and that is by design. Changes your people own are the ones that last, and you never become dependent on an outside firm. We design the solution with your team and stay on as advisors on retainer, reviewing progress and adjusting the design as results come in.",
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
