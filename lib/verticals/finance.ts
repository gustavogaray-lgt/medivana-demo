// lib/verticals/finance.ts
import { VerticalConfig } from "./types";

export const financeConfig: VerticalConfig = {
  slug: "finance",
  name: "Finwise",
  categoryLabel: "Financial Services",
  tagline: "Handle account support, onboarding, and fraud triage instantly.",
  heroImage: "/verticals/finance.jpg",
  useCases: [
    {
      id: "fraud-triage",
      title: "Fraud Triage",
      description: "Identify suspicious activity and route to the right resolution path.",
      pills: [{ label: "Faster containment" }, { label: "Lower AHT" }, { label: "Higher trust" }],
      assistantHref: "/assistant/finwise",
      demoHref: "/vertical/finance?usecase=fraud-triage",
      runbook: {
        aeTalkTrack: [
          "Call out real-time risk questions + safe authentication steps.",
          "Point out automated next steps (freeze card, dispute, replacement).",
          "Tie to faster containment + better CX.",
        ],
        businessImpact: ["Reduce fraud losses", "Improve containment speed", "Lower handle time"],
        prompts: [
          { label: "Step 1", text: "I see a charge I don't recognize for $312.44. What is this?" },
          { label: "Step 2", text: "Yes, please freeze my card and start a dispute." },
          { label: "Step 3", text: "Can you overnight a replacement card?" },
        ],
      },
    },
  ],
};
