import { describe, expect, it } from "vitest";

import { launchContent } from "@/content/launch";

describe("public launch content", () => {
  it("provides bilingual positioning and four capability directions", () => {
    expect(launchContent.hero.title.en).toBeTruthy();
    expect(launchContent.hero.title.zh).toBeTruthy();
    expect(launchContent.capabilities).toHaveLength(4);

    for (const capability of launchContent.capabilities) {
      expect(capability.title.en).toBeTruthy();
      expect(capability.title.zh).toBeTruthy();
    }
  });

  it("selects only the three published launch projects", () => {
    expect(launchContent.projectIds).toEqual([
      "project-nunu",
      "project-living-canvas",
      "project-noonnoon-hotel",
    ]);
  });

  it("contains no unapproved identity, contact, or customer claims", () => {
    const serialized = JSON.stringify(launchContent);

    expect(serialized).not.toMatch(/Alita|Abby|徐贝贝|徐圣琦/i);
    expect(serialized).not.toMatch(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/);
    expect(serialized).not.toMatch(/(?:\+?86[-\s]?)?1[3-9]\d{9}/);
    expect(serialized).not.toMatch(/Gucci|Adidas|Nissan|Toyota|Macy/i);
  });
});
