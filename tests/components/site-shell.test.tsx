import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

describe("site shell", () => {
  it("exposes the primary destinations as links", () => {
    render(<SiteHeader />);

    for (const [name, href] of [
      ["Capabilities / 能力", "/#capabilities"],
      ["Work / 项目", "/#selected-work"],
      ["About / 公司", "/about"],
      ["Contact / 联系", "/contact"],
    ]) {
      const links = screen.getAllByRole("link", { name });
      expect(links.length).toBeGreaterThan(0);
      expect(links[0]).toHaveAttribute("href", href);
    }

    expect(screen.queryByRole("link", { name: /个人主页/ })).not.toBeInTheDocument();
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
    expect(screen.getByRole("link", { name: "Work / 项目" })).toHaveAttribute(
      "href",
      "/projects",
    );
    expect(screen.queryByRole("link", { name: /个人主页/ })).not.toBeInTheDocument();
  });
});
