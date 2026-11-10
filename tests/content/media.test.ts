import { describe, expect, it } from "vitest";

import { media } from "@/content/media";

describe("media registry", () => {
  it("uses public media paths and records a source for every asset", () => {
    for (const item of Object.values(media)) {
      expect(item.src).toMatch(/^\/media\//);
      expect(item.source.length).toBeGreaterThan(0);
    }
  });

  it("contains no private contact or profile media", () => {
    expect(Object.keys(media)).not.toContain("founderPortrait");
    expect(Object.keys(media)).not.toContain("wechatQrCode");
  });

  it("registers the approved looping hero and its static fallback", () => {
    expect(media.heroLoop).toMatchObject({
      src: "/media/brand/hero-loop.m4v",
      decorative: true,
      approvedForPublic: true,
    });
    expect(media.heroPoster).toMatchObject({
      src: "/media/brand/hero-poster.jpg",
      decorative: true,
      approvedForPublic: true,
    });
  });
});
