import type { MetadataRoute } from "next";

import { siteConfig } from "@/content/config";
import { getPublishedProjects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes = getPublishedProjects().map(
    (project) => `${siteConfig.origin}/projects/${project.slug}`,
  );

  return [
    siteConfig.origin,
    `${siteConfig.origin}/capabilities`,
    `${siteConfig.origin}/projects`,
    ...projectRoutes,
    `${siteConfig.origin}/about`,
    `${siteConfig.origin}/profile`,
    `${siteConfig.origin}/contact`,
  ].map((url) => ({ url }));
}
