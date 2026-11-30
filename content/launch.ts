import type { LaunchContent } from "@/content/types";

export const launchContent = {
  id: "starlight-gravity-launch",
  verified: true,
  approvedForPublic: true,
  sourceVersion: 1,
  lastReviewedAt: "2026-12-01",
  brandName: {
    en: "Starlight Gravity",
    zh: "星光引力",
  },
  hero: {
    eyebrow: "CREATIVE TECHNOLOGY STUDIO",
    title: {
      en: "Creative technology for products people can feel, use and remember.",
      zh: "以创意与技术，构建可感知、可使用、可记住的产品体验。",
    },
    summary: {
      en: "From product strategy and AI experiences to intelligent hardware and visual systems.",
      zh: "从产品策略与 AI 体验，到智能硬件与视觉系统。",
    },
    primaryAction: {
      en: "Selected Work",
      zh: "代表项目",
    },
    secondaryAction: {
      en: "Start a Conversation",
      zh: "联系合作",
    },
  },
  capabilities: [
    {
      id: "strategy",
      title: { en: "Product Strategy", zh: "产品策略" },
      description: {
        en: "Define the opportunity, user value and path from concept to product.",
        zh: "从真实问题出发，定义机会、用户价值与产品落地路径。",
      },
    },
    {
      id: "ai-experience",
      title: { en: "AI Experiences", zh: "AI 产品与软件体验" },
      description: {
        en: "Turn AI capabilities into understandable, useful and coherent experiences.",
        zh: "把 AI 能力转化为可以理解、使用并持续感知的产品体验。",
      },
    },
    {
      id: "hardware",
      title: { en: "Intelligent Hardware", zh: "智能硬件" },
      description: {
        en: "Connect form, interface and content into complete physical products.",
        zh: "连接硬件形态、系统界面与内容服务，形成完整实体产品。",
      },
    },
    {
      id: "visual-brand",
      title: { en: "Visual & Brand Systems", zh: "创意视觉与品牌系统" },
      description: {
        en: "Build visual languages that make new technology clear and memorable.",
        zh: "建立能够解释新技术、形成辨识度并被记住的视觉语言。",
      },
    },
  ],
  projectIds: [
    "project-nunu",
    "project-living-canvas",
    "project-noonnoon-hotel",
  ],
  founder: {
    eyebrow: "FOUNDER-LED PRACTICE",
    title: {
      en: "One practice across design, product and technology.",
      zh: "让创意、产品与技术，形成同一套实践方法。",
    },
    summary: {
      en: "Starlight Gravity grows from a cross-disciplinary practice that connects original visual thinking with AI products, software experiences and intelligent hardware.",
      zh: "星光引力源自创始人的跨学科实践，把原创视觉思考与 AI 产品、软件体验和智能硬件连接起来。",
    },
  },
  contact: {
    eyebrow: "START A CONVERSATION",
    title: {
      en: "Bring a new product idea into focus.",
      zh: "让一个新的产品想法，逐渐清晰并走向真实。",
    },
    summary: {
      en: "For product strategy, AI experiences, intelligent hardware and creative technology collaborations.",
      zh: "面向产品策略、AI 体验、智能硬件与创意科技合作。",
    },
    action: {
      en: "Contact Starlight Gravity",
      zh: "联系星光引力",
    },
  },
} as const satisfies LaunchContent;
