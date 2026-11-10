import type { FounderRecord, ProfilePageContent } from "@/content/types";

export const profilePageContent: ProfilePageContent = {
  id: "founder-profile-page",
  verified: true,
  approvedForPublic: true,
  sourceVersion: 1,
  lastReviewedAt: "2026-11-10",
  title: "创始人：在产品、创意与技术之间建立完整体验",
  titleLines: ["创始人：在产品、", "创意与技术之间", "建立完整体验"],
  summary:
    "以产品定义为核心，连接创意视觉、AI 软件、智能硬件与商业表达。",
  audienceNote:
    "这个页面同时用于职业机会与对外合作：先看能力与项目，再进入经核实的 CV 信息。",
  cvPendingNote:
    "教育、职业经历、荣誉、技能证据与 PDF 简历正在整理和公开确认中。",
};

export const founder: FounderRecord = {
  id: "founder",
  verified: false,
  approvedForPublic: false,
  sourceVersion: 1,
  lastReviewedAt: null,
  publicName: null,
  title: null,
  summary: null,
  portraitSrc: null,
  resumeUrl: null,
  facts: [],
};
