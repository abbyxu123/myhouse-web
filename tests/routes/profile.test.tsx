import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ProfilePage from "@/app/profile/page";

describe("founder profile route", () => {
  it("supports both applications and public work presentation", () => {
    render(<ProfilePage />);

    expect(
      screen.getByRole("heading", {
        name: /创始人.*产品.*创意.*技术/,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "创意视觉" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "AI 软件与产品体验" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "智能硬件" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "产品策略与商业表达" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "CV 履历" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /nunu 幸运食物决策机/ })).toHaveAttribute(
      "href",
      "/projects/nunu",
    );
  });

  it("does not expose unresolved identity, CV, or contact details", () => {
    render(<ProfilePage />);

    expect(screen.queryByText("徐贝贝")).not.toBeInTheDocument();
    expect(screen.queryByText("徐圣琦")).not.toBeInTheDocument();
    expect(screen.queryByText("Alita Xu")).not.toBeInTheDocument();
    expect(screen.queryByText(/@gmail\.com/)).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /下载.*PDF 简历/ })).not.toBeInTheDocument();
    expect(screen.getByText("公开合作方式确认中。")).toBeInTheDocument();
  });
});
