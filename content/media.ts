export type MediaItem = {
  src: `/media/${string}`;
  source: string;
  alt: string;
  decorative: boolean;
  approvedForPublic: true;
};

const uiPackSource =
  "User-supplied Starlight_Gravity_Web_UI_Modules_COMPLETE_v2 asset pack";

export const media = {
  heroLoop: {
    src: "/media/brand/hero-loop.m4v",
    source: "User-supplied /Users/beibeixv/Desktop/视频.mp4",
    alt: "",
    decorative: true,
    approvedForPublic: true,
  },
  heroPoster: {
    src: "/media/brand/hero-poster.jpg",
    source: "Poster derived from the user-supplied hero loop",
    alt: "",
    decorative: true,
    approvedForPublic: true,
  },
  brandStar: {
    src: "/media/brand/star.svg",
    source: uiPackSource,
    alt: "",
    decorative: true,
    approvedForPublic: true,
  },
  brandUfo: {
    src: "/media/brand/ufo.webp",
    source: uiPackSource,
    alt: "",
    decorative: true,
    approvedForPublic: true,
  },
  brandJellyfish: {
    src: "/media/brand/jellyfish.webp",
    source: uiPackSource,
    alt: "",
    decorative: true,
    approvedForPublic: true,
  },
  displayPedestal: {
    src: "/media/brand/display-pedestal.webp",
    source: uiPackSource,
    alt: "",
    decorative: true,
    approvedForPublic: true,
  },
  aiChip: {
    src: "/media/brand/ai-chip.webp",
    source: uiPackSource,
    alt: "玻璃质感的智能芯片模块",
    decorative: false,
    approvedForPublic: true,
  },
  dataRibbon: {
    src: "/media/environment/data-ribbon.webp",
    source: uiPackSource,
    alt: "",
    decorative: true,
    approvedForPublic: true,
  },
  nunuDevice: {
    src: "/media/projects/nunu/robot-cat.webp",
    source: uiPackSource,
    alt: "nunu 猫形智能硬件概念视觉",
    decorative: false,
    approvedForPublic: true,
  },
  nunuAgents: {
    src: "/media/projects/nunu/agent-ring.webp",
    source: uiPackSource,
    alt: "nunu 多角色协作概念视觉",
    decorative: false,
    approvedForPublic: true,
  },
  livingCanvasFrame: {
    src: "/media/projects/living-canvas/finished-frame.webp",
    source: uiPackSource,
    alt: "Living Canvas 画框概念视觉",
    decorative: false,
    approvedForPublic: true,
  },
  livingCanvasSystem: {
    src: "/media/projects/living-canvas/system-stack.webp",
    source: uiPackSource,
    alt: "Living Canvas 系统结构概念视觉",
    decorative: false,
    approvedForPublic: true,
  },
  noonnoonHotel: {
    src: "/media/projects/noonnoon-hotel/hotel-building.webp",
    source: uiPackSource,
    alt: "心象大酒店世界入口概念视觉",
    decorative: false,
    approvedForPublic: true,
  },
  noonnoonKey: {
    src: "/media/projects/noonnoon-hotel/hotel-key.webp",
    source: uiPackSource,
    alt: "心象大酒店钥匙概念视觉",
    decorative: false,
    approvedForPublic: true,
  },
} as const satisfies Record<string, MediaItem>;
