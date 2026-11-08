import type { Metadata } from "next";

import { ProjectGrid } from "@/components/project-grid";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "项目｜星光引力",
  description: "探索星光引力在 AI 软件、智能硬件与原创 IP 方向的项目。",
};

export default function ProjectsPage() {
  return (
    <main className="inner-page projects-page">
      <header className="page-intro section-shell">
        <SectionHeading
          eyebrow="SELECTED PROJECTS"
          title="让创意、软件与硬件，在项目里真正相遇"
          description="这里呈现的是项目方向、产品逻辑与当前阶段。概念视觉用于解释体验，真实实施范围与成果只在核实后公开。"
        />
      </header>
      <section className="section-shell projects-page__grid" aria-label="项目列表">
        <ProjectGrid />
      </section>
    </main>
  );
}
