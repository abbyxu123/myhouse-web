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
};

export type ContactRecord = PublicationState & {
  email: string | null;
  wechatQrCode: string | null;
  phone: null;
  note: string;
};
