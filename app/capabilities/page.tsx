import Image from "next/image";
import type { Metadata } from "next";

import { CapabilityGrid } from "@/components/capability-grid";
import { ContactCta } from "@/components/contact-cta";
import { SectionHeading } from "@/components/section-heading";
import { media } from "@/content/media";

export const metadata: Metadata = {
  title: "能力｜星光引力",
  description: "星光引力将创意视觉、AI 软件体验与智能硬件整合为一套产品能力。",
};

export default function CapabilitiesPage() {
  return (
    <main className="inner-page capabilities-page">
      <header className="capabilities-hero section-shell">
        <div>
          <span className="eyebrow">CAPABILITIES</span>
          <h1>从创意视觉，到 AI 软硬件体验</h1>
          <p>
            我们关注的不只是一个界面、一张视觉或一件设备，而是它们如何共同形成清楚、完整、可以被使用的产品体验。
          </p>
        </div>
        <div className="capabilities-hero__visual" aria-hidden="true">
          <span />
          <Image src={media.aiChip.src} width={700} height={520} alt="" priority />
          <Image
            className="capabilities-hero__ribbon"
            src={media.dataRibbon.src}
            width={1000}
            height={333}
            alt=""
            priority
          />
        </div>
      </header>

      <section className="section-shell capabilities-detail">
        <SectionHeading
          eyebrow="ONE SYSTEM"
          title="同一个产品定义，贯穿每一种能力"
          description="视觉、AI 软件、智能硬件与商业表达不是四个孤立模块，而是在项目不同阶段围绕同一目标协同工作。"
        />
        <CapabilityGrid />
      </section>

      <section className="capability-principles section-shell">
        <article>
          <span>01</span>
          <h2>让复杂能力变得可理解</h2>
          <p>技术价值只有进入清楚的产品流程和视觉语言，才会成为用户真正感知到的体验。</p>
        </article>
        <article>
          <span>02</span>
          <h2>让概念尽早接受真实限制</h2>
          <p>从原型、交互与设备形态开始验证，减少只停留在效果图和概念描述里的方案。</p>
        </article>
        <article>
          <span>03</span>
          <h2>让产品自带传播语言</h2>
          <p>品牌叙事不是开发完成后的包装，而是在定义产品时同步形成的表达系统。</p>
        </article>
      </section>

      <ContactCta />
    </main>
  );
}
