import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HeroMedia } from "@/components/hero-media";

function mockReducedMotion(matches: boolean) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }),
  );
}

describe("hero media", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the layered key art without requiring a video", () => {
    mockReducedMotion(false);
    render(<HeroMedia />);

    expect(screen.getByTestId("hero-key-art")).toBeInTheDocument();
    expect(screen.queryByTestId("hero-video")).not.toBeInTheDocument();
  });

  it("renders a muted looping video when motion is allowed", async () => {
    mockReducedMotion(false);
    render(<HeroMedia videoSrc="/media/brand/hero-loop.mp4" />);

    await waitFor(() => {
      expect(screen.getByTestId("hero-video")).toBeInTheDocument();
    });

    const video = screen.getByTestId("hero-video") as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video.playsInline).toBe(true);
  });

  it("keeps the static key art when reduced motion is requested", async () => {
    mockReducedMotion(true);
    render(<HeroMedia videoSrc="/media/brand/hero-loop.mp4" />);

    await waitFor(() => {
      expect(screen.queryByTestId("hero-video")).not.toBeInTheDocument();
    });
    expect(screen.getByTestId("hero-key-art")).toBeInTheDocument();
  });
});
