import { media } from "@/content/media";
import { getPublishedProjects } from "@/content/projects";

import { ProjectCard } from "./project-card";

const projectVisuals = {
  nunu: media.nunuDevice,
  "living-canvas": media.livingCanvasFrame,
  "noonnoon-hotel": media.noonnoonHotel,
} as const;

export function ProjectGrid() {
  return (
    <div className="project-grid">
      {getPublishedProjects().map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          visual={projectVisuals[project.slug]}
          index={index}
        />
      ))}
    </div>
  );
}
