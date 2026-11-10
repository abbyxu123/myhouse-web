import { describe, expect, it } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

describe("public route metadata", () => {
  it("includes every public page and project in the sitemap", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://www.techtechtown.top",
      "https://www.techtechtown.top/capabilities",
      "https://www.techtechtown.top/projects",
      "https://www.techtechtown.top/projects/nunu",
      "https://www.techtechtown.top/projects/living-canvas",
      "https://www.techtechtown.top/projects/noonnoon-hotel",
      "https://www.techtechtown.top/about",
      "https://www.techtechtown.top/profile",
      "https://www.techtechtown.top/contact",
    ]);
  });

  it("allows public crawling and points to the canonical sitemap", () => {
    expect(robots()).toMatchObject({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://www.techtechtown.top/sitemap.xml",
    });
  });
});
