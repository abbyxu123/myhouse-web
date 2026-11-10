import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ProjectDetailPage, {
  generateStaticParams,
} from "@/app/projects/[slug]/page";
import ProjectsPage from "@/app/projects/page";

describe("project routes", () => {
  it("lists the three public projects", () => {
    render(<ProjectsPage />);

    expect(screen.getByRole("link", { name: /nunu 幸运食物决策机/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /画间/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /心象大酒店/ })).toBeInTheDocument();
  });

  it("prebuilds all public project slugs", () => {
    expect(generateStaticParams()).toEqual([
      { slug: "nunu" },
      { slug: "living-canvas" },
      { slug: "noonnoon-hotel" },
    ]);
  });

  it("renders the project problem, direction, and stage", async () => {
    const page = await ProjectDetailPage({
      params: Promise.resolve({ slug: "nunu" }),
    });
    render(page);

    expect(
      screen.getByRole("heading", { name: "nunu 幸运食物决策机" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "它从什么问题开始" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "产品方向" })).toBeInTheDocument();
    expect(screen.getAllByText("概念与原型")).toHaveLength(2);
  });

  it("links the NoonNoon case study to its external project website", async () => {
    const page = await ProjectDetailPage({
      params: Promise.resolve({ slug: "noonnoon-hotel" }),
    });
    render(page);

    const externalLink = screen.getByRole("link", { name: /访问项目网站/ });
    expect(externalLink).toHaveAttribute("href", "https://noonnoon.live");
    expect(externalLink).toHaveAttribute("target", "_blank");
    expect(externalLink).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });
});
