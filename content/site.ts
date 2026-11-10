import type { Capability, SiteContent } from "@/content/types";

export const siteContent: SiteContent = {
  id: "starlight-gravity-site",
  verified: true,
  approvedForPublic: true,
  sourceVersion: 1,
  lastReviewedAt: "2026-11-06",
  brandName: "星光引力",
  legalName: "上海星光引力数字科技有限公司",
  valueProposition: "以创意与技术，构建下一代产品体验",
  heroSummary: "从洞察与产品策划，到软硬件实现与品牌传播",
  summary:
    "把创意视觉、AI 软件体验与智能硬件整合为一套从产品定义到对外表达的能力。",
  founderIntegration:
    "创始人的跨学科创意与产品实践，形成公司的方法、审美与技术方向。",
};

export const capabilities: readonly Capability[] = [
  {
    id: "creative-visual",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    title: "创意视觉",
    description: "把品牌气质、原创 IP 与产品界面组织成能够被感知和记住的视觉体验。",
  },
  {
    id: "ai-software",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    title: "AI 软件与产品体验",
    description: "把 AI 能力转化为用户能够理解、使用并持续感知的软件交互与产品流程。",
  },
  {
    id: "intelligent-hardware",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    title: "智能硬件",
    description: "连接硬件形态、系统界面与内容服务，探索完整的产品体验。",
  },
  {
    id: "product-strategy",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    title: "产品策略与商业表达",
    description: "从用户洞察和产品定义出发，让技术、形态、品牌与传播保持同一方向。",
  },
];
