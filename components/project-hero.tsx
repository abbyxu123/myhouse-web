import Image from "next/image";
import Link from "next/link";

import type { MediaItem } from "@/content/media";
import type { ProjectRecord } from "@/content/types";

export function ProjectHero({
  project,
  visual,
}: Readonly<{
  project: ProjectRecord;
  visual: MediaItem;
}>) {
  return (
    <section className={`project-hero project-hero--${project.accent}`}>
      <div className="project-hero__copy">
        <Link className="back-link" href="/projects">
          <span aria-hidden="true">←</span> 返回项目
        </Link>
        <span className="eyebrow">{project.eyebrow}</span>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
        {project.externalUrl ? (
          <a
            className="button button--ghost project-hero__external"
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            访问项目网站 <span aria-hidden="true">↗</span>
          </a>
        ) : null}
        <div className="project-hero__meta">
          <span>当前阶段</span>
          <strong>{project.stageLabel}</strong>
        </div>
      </div>
      <div className="project-hero__visual">
        <span className="project-hero__orbit" aria-hidden="true" />
        <Image
          src={visual.src}
          width={900}
          height={700}
          alt={visual.alt}
          priority
        />
      </div>
    </section>
  );
}
