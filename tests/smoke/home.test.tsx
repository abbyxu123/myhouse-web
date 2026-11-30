import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";

describe("home page", () => {
  it("renders the company identity and launch actions", () => {
    render(<HomePage />);

    expect(screen.getByText("上海星光引力数字科技有限公司")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Selected Work/ })).toHaveAttribute(
      "href",
      "#selected-work",
    );
    expect(
      screen.getByRole("link", { name: /Start a Conversation/ }),
    ).toHaveAttribute("href", "#contact");
    expect(screen.getByTestId("hero-poster")).toBeInTheDocument();
  });

  it("explains the integrated creative and technology practice", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /One integrated practice/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Product Strategy" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "AI Experiences" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Intelligent Hardware" })).toBeInTheDocument();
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
      screen.getByRole("heading", {
        name: "One practice across design, product and technology.",
      }),
    ).toBeInTheDocument();
  });
});
