import type { ProjectRecord } from "@/content/types";

export function ProjectStory({ project }: Readonly<{ project: ProjectRecord }>) {
  return (
    <section className="project-story section-shell">
      <article>
        <span className="story-index">01 / PROBLEM</span>
        <h2>它从什么问题开始</h2>
        <p>{project.problem}</p>
      </article>
      <article>
        <span className="story-index">02 / DIRECTION</span>
        <h2>产品方向</h2>
        <p>{project.solution}</p>
      </article>
      <article className="project-story__status">
        <span className="story-index">03 / STATUS</span>
        <h2>当前阶段</h2>
        <strong>{project.stageLabel}</strong>
        <p>
          当前页面用于呈现项目方向与体验结构。具体角色、实施范围和成果将在完成公开核实后补充。
        </p>
      </article>
    </section>
  );
}
