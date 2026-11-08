import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import HomePage from "@/app/page";

describe("home page", () => {
  it("renders the company name and primary project link", () => {
    render(<HomePage />);

    expect(screen.getByText("星光引力")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "查看项目" })).toHaveAttribute(
      "href",
      "/projects",
    );
  });
});
