import type { Metadata } from "next";

import { CapabilityGrid } from "@/components/capability-grid";
import { ProfileContact } from "@/components/profile-contact";
import { ProfileHero } from "@/components/profile-hero";
import { ProfileTimeline } from "@/components/profile-timeline";
import { ProjectGrid } from "@/components/project-grid";
import { SectionHeading } from "@/components/section-heading";
import { founder } from "@/content/founder";
import { getPublicEntries } from "@/lib/public-content";

export const metadata: Metadata = {
  title: "创始人个人主页",
  description:
    "用于职业机会与对外合作的创始人能力、项目与 CV 履历页。",
};

export default function ProfilePage() {
  const publicFacts = getPublicEntries(founder.facts);

  return (
    <main className="inner-page profile-page">
      <ProfileHero />

      <section className="profile-capabilities section-shell">
        <SectionHeading
          eyebrow="CORE CAPABILITIES"
          title="从视觉和产品定义，走到 AI 软硬件"
          description="对于应聘方，这里呈现能力结构；对于合作方，这里是可以共同完成的工作范围。"
        />
        <CapabilityGrid />
      </section>

      <section className="profile-projects section-shell">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="用项目说明方法"
          description="项目只呈现已核实的方向与当前阶段。"
        />
        <ProjectGrid />
      </section>

      <ProfileTimeline facts={publicFacts} />
      <ProfileContact />
    </main>
  );
}
