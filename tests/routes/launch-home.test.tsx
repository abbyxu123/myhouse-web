import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";

describe("bilingual launch homepage", () => {
  it("introduces the company in English and Chinese", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: /Creative technology for products people can feel, use and remember/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("以创意与技术，构建可感知、可使用、可记住的产品体验。"),
    ).toBeInTheDocument();
  });

  it("presents four bilingual capability directions", () => {
    render(<HomePage />);

    for (const heading of [
      "Product Strategy",
      "AI Experiences",
      "Intelligent Hardware",
      "Visual & Brand Systems",
    ]) {
      expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    }

    expect(screen.getByText("产品策略")).toBeInTheDocument();
    expect(screen.getByText("AI 产品与软件体验")).toBeInTheDocument();
  });

  it("links the three launch projects", () => {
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

  it("connects the founder method to a public-safe contact path", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: "One practice across design, product and technology.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Contact Starlight Gravity/ }),
    ).toHaveAttribute("href", "/contact");

    expect(screen.queryByText(/Alita|Abby|徐贝贝|徐圣琦/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/)).not.toBeInTheDocument();
  });
});
