import { describe, expect, it } from "vitest";

import { getPublicEntries } from "@/lib/public-content";

describe("public content filtering", () => {
  it("returns only verified entries approved for public display", () => {
    const entries = [
      {
        id: "safe",
        verified: true,
        approvedForPublic: true,
        sourceVersion: 1,
        lastReviewedAt: "2026-11-06",
      },
      {
        id: "draft",
        verified: false,
        approvedForPublic: true,
        sourceVersion: 1,
        lastReviewedAt: null,
      },
      {
        id: "private",
        verified: true,
        approvedForPublic: false,
        sourceVersion: 1,
        lastReviewedAt: "2026-11-06",
      },
    ];

    expect(getPublicEntries(entries).map((entry) => entry.id)).toEqual(["safe"]);
  });
});
