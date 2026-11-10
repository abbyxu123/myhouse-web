import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

describe("site shell", () => {
  it("exposes the primary destinations as links", () => {
    render(<SiteHeader />);

    for (const name of [
      "首页",
      "能力",
      "项目",
      "公司与创始人",
      "个人主页",
      "联系合作",
    ]) {
      expect(screen.getAllByRole("link", { name }).length).toBeGreaterThan(0);
    }
  });

  it("opens and closes the mobile navigation", () => {
    render(<SiteHeader />);

    const button = screen.getByRole("button", { name: "打开导航" });
    expect(button).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(button).toHaveAccessibleName("关闭导航");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "false");
  });

  it("renders the legal company name in the footer", () => {
    render(<SiteFooter />);

    expect(
      screen.getByText("上海星光引力数字科技有限公司"),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "个人主页" })).toHaveAttribute(
      "href",
      "/profile",
    );
  });
});
