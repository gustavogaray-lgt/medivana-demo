// lib/verticals/insurance.ts
import { VerticalConfig } from "./types";

export const insuranceConfig: VerticalConfig = {
  slug: "retail",
  name: "Shoply",
  categoryLabel: "Retail & eCommerce",
  tagline: "Reduce support load with order tracking and returns automation.",
  heroImage: "/verticals/retail.jpg",
  useCases: [
    {
      id: "returns",
      title: "Returns",
      description: "Start a return, generate label, and confirm refund timeline.",
      pills: [{ label: "Lower WISMO" }, { label: "Fewer tickets" }, { label: "Faster refunds" }],
      assistantHref: "/assistant/shoply",
      demoHref: "/vertical/retail?usecase=returns",
      runbook: {
        aeTalkTrack: [
          "Show self-serve returns with policy checks and instant label generation.",
          "Highlight outcomes: lower ticket volume + faster resolution.",
        ],
        businessImpact: ["Reduce return tickets", "Speed up refunds", "Improve satisfaction"],
        prompts: [
          { label: "Step 1", text: "I want to return part of my order. Can you help me start a return?" },
          { label: "Step 2", text: "Order EN-4740. I want to return the Cotton Swaddle." },
          { label: "Step 3", text: "Can you email me the return label and tell me when the refund will process?" },
        ],
      },
    },
  ],
};
