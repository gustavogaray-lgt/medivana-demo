// lib/verticals/types.ts

export type UseCasePill = {
  label: string;
};

export type UseCasePromptStep = {
  /** Short label shown in the UI (optional) */
  label?: string;
  /** The exact thing the AE should paste/say */
  text: string;
  /** Optional helper note shown under the prompt */
  note?: string;
};

export type UseCaseRunbook = {
  /** What the AE should say while running this flow */
  aeTalkTrack: string[];
  /** Business impact bullets */
  businessImpact: string[];
  /** Step-by-step prompts to run the demo */
  prompts: UseCasePromptStep[];
  /** Optional: quick “demo path” steps (for the right panel list) */
  demoPath?: { title: string; description?: string }[];
  /** Optional: 45–75s demo video per use case */
  video?: {
    title?: string;
    url: string; // YouTube/Vimeo/hosted mp4
    durationLabel?: string; // e.g., "1:02"
  };
};

export type VerticalUseCase = {
  id: string; // e.g. "appointment-booking"
  title: string; // e.g. "Appointment Booking"
  description: string; // 1–2 lines
  pills?: UseCasePill[];
  runbook: UseCaseRunbook;

  /**
   * Optional: where "Open Demo" should go for this use case.
   * Could be /vertical/healthcare?usecase=appointment-booking or a deep link.
   */
  demoHref?: string;

  /**
   * Optional: where "Open Assistant" should go (chat assistant / console embed).
   */
  assistantHref?: string;
};

export type VerticalConfig = {
  slug: string; // "healthcare"
  name: string; // "Medivana"
  categoryLabel: string; // "Healthcare"
  tagline?: string;

  /**
   * The image used on the hub cards (/public/verticals/*.jpg)
   */
  heroImage: string;

  /**
   * Optional: logo asset path (/public/verticals/*.png) if you want separate logo.
   */
  logo?: string;

  useCases: VerticalUseCase[];
};

export type VerticalIndexItem = {
  slug: string;
  name: string;
  categoryLabel: string;
  tagline?: string;
  heroImage: string;
};

