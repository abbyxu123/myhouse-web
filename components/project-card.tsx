import Image from "next/image";
import Link from "next/link";

import type { MediaItem } from "@/content/media";
import type { ProjectRecord } from "@/content/types";

export function ProjectCard({
  project,
  visual,
  index,
}: Readonly<{
  project: ProjectRecord;
  visual: MediaItem;
  index: number;
}>) {
  return (
    <Link
      className={`project-card project-card--${project.accent}`}
      href={`/projects/${project.slug}`}
    >
      <div className="project-card__visual">
        <span className="project-card__number">0{index + 1}</span>
        <Image
          src={visual.src}
          width={720}
          height={560}
          alt={visual.alt}
        />
      </div>
      <div className="project-card__copy">
        <span>{project.eyebrow}</span>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <strong>
          查看项目
          <span aria-hidden="true">↗</span>
        </strong>
      </div>
    </Link>
  );
}
