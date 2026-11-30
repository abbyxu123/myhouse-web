import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HeroMedia } from "@/components/hero-media";

function mockMedia({
  reducedMotion = false,
  desktop = true,
}: {
  reducedMotion?: boolean;
  desktop?: boolean;
} = {}) {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion")
        ? reducedMotion
        : desktop,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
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
    mockMedia();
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
    mockMedia();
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
    mockMedia({ reducedMotion: true });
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
    mockMedia();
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

  it("keeps mobile poster-first and does not load the hero video", async () => {
    mockMedia({ desktop: false });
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
});
