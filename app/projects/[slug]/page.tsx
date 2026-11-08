import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactCta } from "@/components/contact-cta";
import { MediaGallery } from "@/components/media-gallery";
import { ProjectHero } from "@/components/project-hero";
import { ProjectStory } from "@/components/project-story";
import { media } from "@/content/media";
import {
  getProjectBySlug,
  getPublishedProjects,
} from "@/content/projects";

const projectMedia = {
  nunu: [media.nunuDevice, media.nunuAgents],
  "living-canvas": [media.livingCanvasFrame, media.livingCanvasSystem],
  "noonnoon-hotel": [media.noonnoonHotel, media.noonnoonKey],
} as const;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return {
    title: `${project.name}｜星光引力`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const gallery = projectMedia[project.slug];

  return (
    <main className="project-page">
      <ProjectHero project={project} visual={gallery[0]} />
      <ProjectStory project={project} />
      <MediaGallery items={gallery} />
      <ContactCta />
    </main>
  );
}
