import Link from "next/link";

import { HeroMedia } from "@/components/hero-media";
import { LaunchCapabilities } from "@/components/launch-capabilities";
import { LaunchContact } from "@/components/launch-contact";
import { LaunchFounder } from "@/components/launch-founder";
import { ProjectGrid } from "@/components/project-grid";
import { launchContent } from "@/content/launch";
import { media } from "@/content/media";
import { siteContent } from "@/content/site";

export default function HomePage() {
  return (
    <main className="home-page launch-page">
      <section className="hero-section launch-hero">
        <HeroMedia
          videoSrc={media.heroLoop.src}
          posterSrc={media.heroPoster.src}
        />
        <div className="hero-section__content launch-hero__content">
          <span className="visually-hidden">{siteContent.legalName}</span>
          <p className="eyebrow launch-hero__eyebrow">
            {launchContent.hero.eyebrow}
          </p>
          <h1>{launchContent.hero.title.en}</h1>
          <p className="launch-hero__title-zh" lang="zh-CN">
            {launchContent.hero.title.zh}
          </p>
          <div className="launch-hero__summary">
            <p>{launchContent.hero.summary.en}</p>
            <p lang="zh-CN">{launchContent.hero.summary.zh}</p>
          </div>
          <div className="hero-section__actions">
            <Link className="button button--light" href="#selected-work">
              {launchContent.hero.primaryAction.en}
              <span lang="zh-CN">{launchContent.hero.primaryAction.zh}</span>
            </Link>
            <Link className="button button--ghost" href="#contact">
              {launchContent.hero.secondaryAction.en}
              <span lang="zh-CN">{launchContent.hero.secondaryAction.zh}</span>
            </Link>
          </div>
        </div>
        <div className="launch-hero__rail" aria-hidden="true">
          <span>SHANGHAI</span>
          <span>GLOBAL COLLABORATION</span>
          <span>CREATIVE × TECHNOLOGY</span>
        </div>
      </section>

      <LaunchCapabilities />

      <section
        className="projects-section launch-projects section-shell"
        id="selected-work"
      >
        <div className="projects-section__heading">
          <div className="launch-section-heading">
            <p className="eyebrow">SELECTED WORK / 代表项目</p>
            <h2>
              Ideas become products
              <br />
              through different paths.
            </h2>
            <p lang="zh-CN">让创意通过不同路径，成为可以体验的真实产品。</p>
          </div>
          <Link className="text-link" href="/projects">
            All projects / 全部项目 <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <ProjectGrid />
      </section>

      <LaunchFounder />
      <LaunchContact />
    </main>
  );
}
