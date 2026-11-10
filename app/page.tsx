import Link from "next/link";

import { CapabilityGrid } from "@/components/capability-grid";
import { ContactCta } from "@/components/contact-cta";
import { FounderTeaser } from "@/components/founder-teaser";
import { HeroMedia } from "@/components/hero-media";
import { ProjectGrid } from "@/components/project-grid";
import { SectionHeading } from "@/components/section-heading";
import { media } from "@/content/media";
import { siteContent } from "@/content/site";

export default function HomePage() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <HeroMedia
          videoSrc={media.heroLoop.src}
          posterSrc={media.heroPoster.src}
        />
        <div className="hero-section__content">
          <span className="visually-hidden">{siteContent.legalName}</span>
          <h1>
            <span>以创意与技术，</span>
            <span>
              构建下一代
              <br className="hero-title__mobile-break" />
              产品体验
            </span>
          </h1>
          <p>{siteContent.heroSummary}</p>
          <div className="hero-section__actions">
            <Link className="button button--light" href="/about">
              了解我们
            </Link>
            <Link className="button button--ghost" href="/projects">
              查看项目
            </Link>
          </div>
        </div>
      </section>

      <section className="capabilities-section section-shell" id="capabilities">
        <SectionHeading
          eyebrow="ONE INTEGRATED SYSTEM"
          title="创意不是装饰，技术不止功能"
          description="从视觉与叙事开始，以 AI 软件和智能硬件完成体验，再用产品策略让每一部分指向同一个目标。"
        />
        <CapabilityGrid />
      </section>

      <section className="projects-section section-shell">
        <div className="projects-section__heading">
          <SectionHeading
            eyebrow="SELECTED PROJECTS"
            title={
              <>
                三个项目，三种
                <br />
                走向真实产品的路径
              </>
            }
          />
          <Link className="text-link" href="/projects">
            查看全部项目 <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <ProjectGrid />
      </section>

      <section className="method-section section-shell">
        <SectionHeading
          eyebrow="FROM IDEA TO EXPERIENCE"
          title="从模糊问题，到完整体验"
          description="不把策略、视觉、软件和硬件拆成彼此无关的交付物，而是围绕同一个产品定义协同推进。"
        />
        <ol className="method-steps">
          <li>
            <span>01</span>
            <h3>看清问题</h3>
            <p>理解用户、场景与真实限制。</p>
          </li>
          <li>
            <span>02</span>
            <h3>定义体验</h3>
            <p>建立产品逻辑、角色和视觉语言。</p>
          </li>
          <li>
            <span>03</span>
            <h3>连接软硬件</h3>
            <p>让 AI、界面、内容与设备协同。</p>
          </li>
          <li>
            <span>04</span>
            <h3>形成表达</h3>
            <p>把产品价值转化为可理解的品牌叙事。</p>
          </li>
        </ol>
      </section>

      <FounderTeaser />
      <ContactCta />
    </main>
  );
}
