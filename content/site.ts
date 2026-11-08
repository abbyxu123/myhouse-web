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
  summary: "从洞察与产品策划，到软硬件体验与品牌表达。",
};

export const capabilities: readonly Capability[] = [
  {
    id: "product-definition",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    title: "产品定义",
    description: "从使用场景、用户需求与品牌方向出发，梳理产品机会与体验路径。",
  },
  {
    id: "ai-experience",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    title: "AI 应用体验",
    description: "把 AI 能力转化为用户能够理解、使用和持续感知的产品交互。",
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
    id: "original-ip",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    title: "原创 IP",
    description: "以角色、世界观与内容机制构建可延展的年轻化品牌资产。",
  },
  {
    id: "commercialization",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    title: "品牌与商业化",
    description: "让产品定位、视觉表达与对外传播形成同一套可落地的系统。",
  },
];
