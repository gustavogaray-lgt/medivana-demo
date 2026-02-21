// lib/verticals.ts

export type UseCase = {
  id: string;
  title: string;
  description: string;
  outcomes: string[];
};

export type Vertical = {
  slug: string;
  name: string;
  category: string;
  tagline?: string; // optional now (you can keep it empty)
  image: string; // background card image
  markImage?: string; // optional small logo mark (transparent png)
  talkTrack: string;
  demoPath: { title: string; detail?: string }[];
  useCases: UseCase[];
};

export const verticals: Vertical[] = [
  {
    slug: "healthcare",
    name: "Medivana",
    category: "Healthcare",
    image: "/verticals/healthcare.jpg",
    // Optional: drop a transparent mark in public/logos/medivana-mark.png
    // markImage: "/logos/medivana-mark.png",
    talkTrack:
      "Medivana helps healthcare teams automate intake and patient coordination with fast, accurate triage—reducing call volume and improving patient satisfaction. In this demo, we’ll show how patients self-serve scheduling, verify eligibility, and escalate clinical questions with full context.",
    demoPath: [
      { title: "Open Demo", detail: "Start at the patient intake screen" },
      { title: "Show Appointment Booking", detail: "Reschedule + reminders + intake steps" },
      { title: "Insurance Verification", detail: "Eligibility + coverage + prior auth" },
      { title: "Care Escalation", detail: "Route clinical questions with context" },
      { title: "Wrap Up", detail: "Highlight ROI: fewer no-shows + lower call volume" },
    ],
    useCases: [
      {
        id: "01",
        title: "Appointment Booking",
        description: "Automate scheduling, rescheduling, reminders, and intake steps.",
        outcomes: ["Fewer no-shows", "Lower call volume", "Faster booking"],
      },
      {
        id: "02",
        title: "Insurance Verification",
        description: "Check eligibility, coverage details, and prior authorization needs.",
        outcomes: ["Reduced denials", "Faster check-in", "Cleaner claims"],
      },
      {
        id: "03",
        title: "Care Escalation",
        description: "Route clinical questions to the right team with context and urgency.",
        outcomes: ["Faster triage", "Higher patient satisfaction"],
      },
    ],
  },
  {
    slug: "finance",
    name: "Finwise",
    category: "Financial Services",
    image: "/verticals/finance.jpg",
    // markImage: "/logos/finwise-mark.png",
    talkTrack:
      "Finwise modernizes account servicing with instant support, guided onboarding, and fraud triage. We’ll show a secure workflow that resolves common requests quickly while escalating high-risk cases with the right context and audit trail.",
    demoPath: [
      { title: "Open Demo", detail: "Start at account support hub" },
      { title: "Onboarding Assist", detail: "KYC checklist + guided steps" },
      { title: "Card Dispute", detail: "Gather facts + submit dispute" },
      { title: "Fraud Triage", detail: "Risk signals + escalation workflow" },
      { title: "Wrap Up", detail: "Speed + security + compliance story" },
    ],
    useCases: [
      {
        id: "01",
        title: "Account Onboarding",
        description: "Guide KYC collection, verification steps, and handoffs.",
        outcomes: ["Faster onboarding", "Less drop-off", "Cleaner KYC"],
      },
      {
        id: "02",
        title: "Card Disputes",
        description: "Collect details, categorize dispute, and route to resolution.",
        outcomes: ["Lower handle time", "Fewer follow-ups", "Better CX"],
      },
      {
        id: "03",
        title: "Fraud Intake",
        description: "Detect risk signals, gather context, and escalate properly.",
        outcomes: ["Faster containment", "Reduced losses", "Audit-ready"],
      },
    ],
  },
  {
    slug: "retail",
    name: "Shoply",
    category: "Retail & eCommerce",
    image: "/verticals/retail.jpg",
    // markImage: "/logos/shoply-mark.png",
    talkTrack:
      "Shoply automates order status, returns, and shipping exceptions so support teams focus on high-impact issues. We’ll show self-serve tracking, instant RMAs, and proactive resolution flows that reduce tickets and improve CSAT.",
    demoPath: [
      { title: "Open Demo", detail: "Start at order lookup" },
      { title: "Order Status", detail: "Tracking + delivery updates" },
      { title: "Returns & Exchanges", detail: "Instant RMA + label flow" },
      { title: "Shipping Issues", detail: "Exception handling + proactive messaging" },
      { title: "Wrap Up", detail: "Ticket deflection + faster resolution" },
    ],
    useCases: [
      {
        id: "01",
        title: "Order Status",
        description: "Instant tracking, delivery ETAs, and proactive updates.",
        outcomes: ["Ticket deflection", "Lower WISMO", "Higher CSAT"],
      },
      {
        id: "02",
        title: "Returns & Exchanges",
        description: "Automate RMAs, label creation, and exchange workflows.",
        outcomes: ["Faster returns", "Lower support load", "Better retention"],
      },
      {
        id: "03",
        title: "Shipping Issues",
        description: "Handle exceptions, address changes, and lost packages.",
        outcomes: ["Fewer escalations", "Faster recovery", "Lower churn"],
      },
    ],
  },
  {
    slug: "insurance",
    name: "ClaimZen",
    category: "Insurance",
    image: "/verticals/insurance.jpg",
    // markImage: "/logos/claimzen-mark.png",
    talkTrack:
      "ClaimZen streamlines claim intake and policy servicing with guided workflows and smart escalation. We’ll show how claims are filed cleanly, policy questions are resolved instantly, and complex cases route with complete context.",
    demoPath: [
      { title: "Open Demo", detail: "Start at claims intake" },
      { title: "Claim Filing", detail: "Collect details + validate completeness" },
      { title: "Policy Questions", detail: "Coverage Q&A + next steps" },
      { title: "Agent Escalation", detail: "Complex routing with context" },
      { title: "Wrap Up", detail: "Cycle time reduction + better accuracy" },
    ],
    useCases: [
      {
        id: "01",
        title: "Claim Filing",
        description: "Gather details, validate completeness, and kick off processing.",
        outcomes: ["Cleaner FNOL", "Faster cycle time", "Fewer callbacks"],
      },
      {
        id: "02",
        title: "Policy Questions",
        description: "Instant answers with coverage details and guided next steps.",
        outcomes: ["Lower call volume", "Better self-serve", "Higher NPS"],
      },
      {
        id: "03",
        title: "Agent Escalation",
        description: "Route complex cases with full customer context and history.",
        outcomes: ["Fewer handoffs", "Faster resolution", "Better QA"],
      },
    ],
  },
];

export function getVertical(slug: string) {
  return verticals.find((v) => v.slug === slug);
}
