// app/vertical/[slug]/page.tsx
import { notFound } from "next/navigation";
import VerticalClient from "@/components/verticals/VerticalClient";

type UseCaseRunbook = {
  id: string;
  title: string;
  blurb: string;
  aeAgenda?: string[];
  demoPrompts?: { step: string; prompt: string }[];
  whatAeShouldSay?: string[];
  businessImpact?: string[];
  video?: { title: string; url: string; duration?: string };
};

type VerticalDemo = {
  slug: string;
  name: string; // category label
  company: string;
  tagline: string;
  description: string;
  heroImage?: string;
  assistants: { chat: string; email: string; voice: string };
  video: { title: string; url: string };
  useCases: UseCaseRunbook[];
};

const DEMOS: Record<string, VerticalDemo> = {
  healthcare: {
    slug: "healthcare",
    name: "Healthcare",
    company: "Medivana",
    tagline: "Empowering health, everywhere.",
    description:
      "Showcase appointment booking, insurance verification, and care escalation with a realistic patient support assistant.",
    heroImage: "/verticals/healthcare.jpg",
    assistants: {
      chat: "https://example.com/medivana/chat",
      email: "https://example.com/medivana/email",
      voice: "https://example.com/medivana/voice",
    },
    video: {
      title: "2-min Discovery Walkthrough",
      url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    },
    useCases: [
      {
        id: "appointment-booking",
        title: "Appointment Booking",
        blurb: "Book, reschedule, and confirm visits.",
        businessImpact: ["Fewer no-shows", "Lower call volume", "Faster booking"],
        demoPrompts: [
          { step: "Step 1", prompt: "Hi, I need to book an appointment for next week." },
          { step: "Step 2", prompt: "My name is Leo Martinez. My DOB is 03/12/1988." },
          { step: "Step 3", prompt: "Prefer mornings. Any openings Tuesday or Wednesday?" },
        ],
        whatAeShouldSay: [
          "Notice how it gathers only what’s needed to schedule.",
          "Call out the slot suggestions + confirmation flow.",
        ],
      },
      {
        id: "insurance-verification",
        title: "Insurance Verification",
        blurb: "Validate coverage and copays instantly.",
        businessImpact: ["Reduced denials", "Faster check-in", "Cleaner claims"],
      },
      {
        id: "care-escalation",
        title: "Care Escalation",
        blurb: "Identify urgent symptoms and escalate safely.",
        businessImpact: ["Faster triage", "Higher patient satisfaction"],
      },
      { id: "billing-questions", title: "Billing Questions", blurb: "Answer invoices and payment plan questions." },
      { id: "prescription-refill", title: "Prescription Refill", blurb: "Refill requests and eligibility checks." },
    ],
  },

  finance: {
    slug: "finance",
    name: "Financial Services",
    company: "Finwise",
    tagline: "Fast, compliant customer support.",
    description: "Show account support, onboarding, and fraud intake with policy-aware responses.",
    heroImage: "/verticals/finance.jpg",
    assistants: {
      chat: "https://example.com/finwise/chat",
      email: "https://example.com/finwise/email",
      voice: "https://example.com/finwise/voice",
    },
    video: { title: "2-min Discovery Walkthrough", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    useCases: [
      { id: "account-onboarding", title: "Account Onboarding", blurb: "Collect KYC details and next steps." },
      { id: "card-disputes", title: "Card Disputes", blurb: "Dispute intake with evidence prompts." },
      { id: "fraud-intake", title: "Fraud Intake", blurb: "Triage suspicious activity and lock guidance." },
    ],
  },

  retail: {
    slug: "retail",
    name: "Retail & eCommerce",
    company: "Shoply",
    tagline: "Support automation that converts.",
    description: "Handle order tracking, returns, and shipping issues across chat/email/voice.",
    heroImage: "/verticals/retail.jpg",
    assistants: {
      chat: "https://example.com/shoply/chat",
      email: "https://example.com/shoply/email",
      voice: "https://example.com/shoply/voice",
    },
    video: { title: "2-min Discovery Walkthrough", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    useCases: [
      { id: "order-status", title: "Order Status", blurb: "WISMO automation with tracking links." },
      { id: "returns-exchanges", title: "Returns & Exchanges", blurb: "Policy checks, labels, exceptions." },
      { id: "shipping-issues", title: "Shipping Issues", blurb: "Delays, lost packages, refunds and replacements." },
    ],
  },

  insurance: {
    slug: "insurance",
    name: "Insurance",
    company: "ClaimZen",
    tagline: "Claims support, streamlined.",
    description: "Demonstrate claim intake, policy Q&A, and agent escalation with industry-specific workflows.",
    heroImage: "/verticals/insurance.jpg",
    assistants: {
      chat: "https://example.com/claimzen/chat",
      email: "https://example.com/claimzen/email",
      voice: "https://example.com/claimzen/voice",
    },
    video: { title: "2-min Discovery Walkthrough", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    useCases: [
      { id: "claim-filing", title: "Claim Filing", blurb: "Collect details and start a claim in minutes." },
      { id: "policy-questions", title: "Policy Questions", blurb: "Coverage, deductibles, exclusions, riders." },
      { id: "agent-escalation", title: "Agent Escalation", blurb: "Route complex cases to licensed agents." },
    ],
  },
};

export default async function VerticalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = DEMOS[slug];

  if (!data) return notFound();

  return <VerticalClient data={data} />;
}
