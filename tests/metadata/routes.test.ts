import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

describe("public route metadata", () => {
  it("includes every public page and project in the sitemap", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://techtechtown.top",
      "https://techtechtown.top/capabilities",
      "https://techtechtown.top/projects",
      "https://techtechtown.top/projects/nunu",
      "https://techtechtown.top/projects/living-canvas",
      "https://techtechtown.top/projects/noonnoon-hotel",
      "https://techtechtown.top/about",
      "https://techtechtown.top/contact",
    ]);
  });

  it("allows public crawling and points to the canonical sitemap", () => {
    expect(robots()).toMatchObject({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://techtechtown.top/sitemap.xml",
    });
  });
});
