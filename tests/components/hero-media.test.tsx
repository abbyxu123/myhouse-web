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

function mockSaveData(saveData: boolean) {
  Object.defineProperty(window.navigator, "connection", {
    configurable: true,
    value: {
      saveData,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    },
  });
}

describe("hero media", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    Object.defineProperty(window.navigator, "connection", {
      configurable: true,
      value: undefined,
    });
  });

  it("always renders the approved static poster", () => {
    mockReducedMotion(false);
    mockSaveData(false);
    render(
      <HeroMedia
        videoSrc="/media/brand/hero-loop.m4v"
        posterSrc="/media/brand/hero-poster.jpg"
      />,
    );

    expect(screen.getByTestId("hero-poster")).toBeInTheDocument();
  });

  it("renders a muted looping video when motion is allowed", async () => {
    mockReducedMotion(false);
    mockSaveData(false);
    render(
      <HeroMedia
        videoSrc="/media/brand/hero-loop.m4v"
        posterSrc="/media/brand/hero-poster.jpg"
      />,
    );

    await waitFor(() => {
      expect(screen.getByTestId("hero-video")).toBeInTheDocument();
    });

    const video = screen.getByTestId("hero-video") as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video.playsInline).toBe(true);
    expect(video.autoplay).toBe(true);
    expect(video).toHaveAttribute("poster", "/media/brand/hero-poster.jpg");
  });

  it("keeps the static poster when reduced motion is requested", async () => {
    mockReducedMotion(true);
    mockSaveData(false);
    render(
      <HeroMedia
        videoSrc="/media/brand/hero-loop.m4v"
        posterSrc="/media/brand/hero-poster.jpg"
      />,
    );

    await waitFor(() => {
      expect(screen.queryByTestId("hero-video")).not.toBeInTheDocument();
    });
    expect(screen.getByTestId("hero-poster")).toBeInTheDocument();
  });

  it("does not load the video when Save-Data is enabled", async () => {
    mockReducedMotion(false);
    mockSaveData(true);
    render(
      <HeroMedia
        videoSrc="/media/brand/hero-loop.m4v"
        posterSrc="/media/brand/hero-poster.jpg"
      />,
    );

    await waitFor(() => {
      expect(screen.queryByTestId("hero-video")).not.toBeInTheDocument();
    });
    expect(screen.getByTestId("hero-poster")).toBeInTheDocument();
  });
});
