export type PublicationState = {
  id: string;
  verified: boolean;
  approvedForPublic: boolean;
  sourceVersion: number;
  lastReviewedAt: string | null;
};

export type SiteContent = PublicationState & {
  brandName: string;
  legalName: string;
  valueProposition: string;
  heroSummary: string;
  summary: string;
  founderIntegration: string;
};

export type Capability = PublicationState & {
  title: string;
  description: string;
};

export type ProjectRecord = PublicationState & {
  slug: "nunu" | "living-canvas" | "noonnoon-hotel";
  name: string;
  englishName?: string;
  eyebrow: string;
  summary: string;
  stageLabel: string;
  problem: string;
  solution: string;
  accent: "mint" | "violet" | "gold";
  externalUrl?: `https://${string}`;
};

export type FounderRecord = PublicationState & {
  publicName: string | null;
  title: string | null;
  summary: string | null;
  portraitSrc: `/media/${string}` | null;
  resumeUrl: `/media/${string}` | null;
  facts: readonly FounderFact[];
};

export type FounderFact = PublicationState & {
  category: "experience" | "education" | "honor" | "skill";
  title: string;
  detail: string;
  period?: string;
};

export type ProfilePageContent = PublicationState & {
  title: string;
  titleLines: readonly string[];
  summary: string;
  audienceNote: string;
  cvPendingNote: string;
};

export type ContactRecord = PublicationState & {
  email: string | null;
  wechatQrCode: string | null;
  phone: null;
  note: string;
};

export type BilingualCopy = {
  en: string;
  zh: string;
};

export type LaunchCapability = {
  id: "strategy" | "ai-experience" | "hardware" | "visual-brand";
  title: BilingualCopy;
  description: BilingualCopy;
};

export type LaunchContent = PublicationState & {
  brandName: BilingualCopy;
  hero: {
    eyebrow: string;
    title: BilingualCopy;
    summary: BilingualCopy;
    primaryAction: BilingualCopy;
    secondaryAction: BilingualCopy;
  };
  capabilities: readonly LaunchCapability[];
  projectIds: readonly ProjectRecord["id"][];
  founder: {
    eyebrow: string;
    title: BilingualCopy;
    summary: BilingualCopy;
  };
  contact: {
    eyebrow: string;
    title: BilingualCopy;
    summary: BilingualCopy;
    action: BilingualCopy;
  };
};
