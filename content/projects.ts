import type { ProjectRecord } from "@/content/types";
import { getPublicEntries } from "@/lib/public-content";

export const projects: readonly ProjectRecord[] = [
  {
    id: "project-nunu",
    slug: "nunu",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    name: "nunu 幸运食物决策机",
    eyebrow: "AI × 决策 × 智能硬件",
    summary: "围绕日常“吃什么”问题构思的 AI 决策硬件项目。",
    stageLabel: "概念与原型",
    problem: "面对偏好、位置、健康与时间等多重条件，日常饮食选择经常变得重复而低效。",
    solution: "用自然语言入口、角色协作和可感知的硬件形态，组织从需求表达到账面选择的过程。",
    accent: "mint",
  },
  {
    id: "project-living-canvas",
    slug: "living-canvas",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    name: "画间",
    englishName: "Living Canvas",
    eyebrow: "内容 × 系统 × 家庭终端",
    summary: "探索画框、内容系统与智能硬件结合的家庭内容入口。",
    stageLabel: "原型验证与系统探索",
    problem: "家庭屏幕和数字内容往往停留在一次性展示，缺少与空间、关系和日常节奏的长期连接。",
    solution: "以画框形态连接终端、内容与轻交互，让数字画面成为持续更新的家庭内容界面。",
    accent: "violet",
  },
  {
    id: "project-noonnoon-hotel",
    slug: "noonnoon-hotel",
    verified: true,
    approvedForPublic: true,
    sourceVersion: 1,
    lastReviewedAt: "2026-11-06",
    name: "心象大酒店",
    englishName: "NoonNoon HOTEL",
    eyebrow: "AI × 内容 × 原创 IP",
    summary: "面向个人理解、内容体验与 IP 世界延展的数字项目。",
    stageLabel: "持续设计中",
    problem: "个人表达、理解与长期内容容易散落在不同工具和一次性对话中。",
    solution: "通过酒店世界、房间与角色关系，把理解、创作和内容入口组织成可持续扩展的体验。",
    accent: "gold",
    externalUrl: "https://noonnoon.live",
  },
];

export function getPublishedProjects(): ProjectRecord[] {
  return getPublicEntries(projects);
}

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return getPublishedProjects().find((project) => project.slug === slug);
}
