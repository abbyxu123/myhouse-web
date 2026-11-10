import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";

describe("home page", () => {
  it("renders the company name and primary project link", () => {
    render(<HomePage />);

    expect(screen.getByText("上海星光引力数字科技有限公司")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "了解我们" })).toHaveAttribute(
      "href",
      "/about",
    );
    expect(screen.getByRole("link", { name: "查看项目" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(screen.getByTestId("hero-poster")).toBeInTheDocument();
  });

  it("explains the integrated creative and technology capability", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: "创意不是装饰，技术不止功能" }),
    ).toBeInTheDocument();
    expect(screen.getByText("创意视觉", { selector: "h3" })).toBeInTheDocument();
    expect(
      screen.getByText("AI 软件与产品体验", { selector: "h3" }),
    ).toBeInTheDocument();
    expect(screen.getByText("智能硬件", { selector: "h3" })).toBeInTheDocument();
  });

  it("links to all three featured projects", () => {
    render(<HomePage />);

    expect(screen.getByRole("link", { name: /nunu 幸运食物决策机/ })).toHaveAttribute(
      "href",
      "/projects/nunu",
    );
    expect(screen.getByRole("link", { name: /画间/ })).toHaveAttribute(
      "href",
      "/projects/living-canvas",
    );
    expect(screen.getByRole("link", { name: /心象大酒店/ })).toHaveAttribute(
      "href",
      "/projects/noonnoon-hotel",
    );
  });

  it("integrates the founder story with the company method", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: "一个人的跨界实践，成为一家公司的能力结构" }),
    ).toBeInTheDocument();
  });
});
