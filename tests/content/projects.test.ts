import { describe, expect, it } from "vitest";

import {
  getProjectBySlug,
  getPublishedProjects,
} from "@/content/projects";

describe("project content", () => {
  it("uses unique slugs for the published projects", () => {
    const slugs = getPublishedProjects().map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("finds a published project by slug", () => {
    expect(getProjectBySlug("living-canvas")?.name).toBe("画间");
    expect(getProjectBySlug("unknown")).toBeUndefined();
  });

  it("publishes the external website only for NoonNoon HOTEL", () => {
    const projectsWithExternalSites = getPublishedProjects().filter(
      (project) => project.externalUrl,
    );

    expect(projectsWithExternalSites).toEqual([
      expect.objectContaining({
        slug: "noonnoon-hotel",
        externalUrl: "https://noonnoon.live",
      }),
    ]);
  });
});
