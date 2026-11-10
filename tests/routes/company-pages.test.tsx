import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import AboutPage from "@/app/about/page";
import CapabilitiesPage from "@/app/capabilities/page";
import ContactPage from "@/app/contact/page";
import { FounderTeaser } from "@/components/founder-teaser";

describe("company pages", () => {
  it("describes creative, AI software, and hardware as one capability system", () => {
    render(<CapabilitiesPage />);

    expect(
      screen.getByRole("heading", { name: "从创意视觉，到 AI 软硬件体验" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "创意视觉" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "AI 软件与产品体验" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "智能硬件" })).toBeInTheDocument();
  });

  it("keeps the founder inside the company story without unresolved names", () => {
    render(<AboutPage />);

    expect(
      screen.getByRole("heading", { name: "公司方向，与创始人的实践来自同一条路径" }),
    ).toBeInTheDocument();
    expect(screen.queryByText("Alita Xu")).not.toBeInTheDocument();
    expect(screen.queryByText("徐贝贝")).not.toBeInTheDocument();
    expect(screen.queryByText("徐圣琦")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /查看个人主页/ })).toHaveAttribute(
      "href",
      "/profile",
    );
  });

  it("links the founder summary to a shareable personal profile", () => {
    render(<FounderTeaser />);

    expect(screen.getByRole("link", { name: /查看个人主页/ })).toHaveAttribute(
      "href",
      "/profile",
    );
    expect(screen.queryByText("徐贝贝")).not.toBeInTheDocument();
    expect(screen.queryByText("徐圣琦")).not.toBeInTheDocument();
  });

  it("does not expose a phone number or unapproved contact detail", () => {
    render(<ContactPage />);

    expect(screen.queryByRole("link", { name: /电话/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /邮箱/ })).not.toBeInTheDocument();
    expect(screen.getByText("公开合作方式确认中。")).toBeInTheDocument();
  });
});
