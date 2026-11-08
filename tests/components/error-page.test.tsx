import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import ErrorPage from "@/app/error";

describe("error page", () => {
  it("lets the visitor retry the failed route", () => {
    const retry = vi.fn();
    render(<ErrorPage error={new Error("render failed")} retry={retry} />);

    fireEvent.click(screen.getByRole("button", { name: "重新加载" }));
    expect(retry).toHaveBeenCalledOnce();
  });
});
