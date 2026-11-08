import { describe, expect, it } from "vitest";

import { capabilities, siteContent } from "@/content/site";

describe("company positioning", () => {
  it("presents creative visual, AI software, and intelligent hardware as one system", () => {
    expect(siteContent.summary).toContain("创意视觉");
    expect(siteContent.summary).toContain("AI 软件");
    expect(siteContent.summary).toContain("智能硬件");
  });

  it("keeps the founder story inside the company narrative", () => {
    expect(siteContent.founderIntegration).toContain("创始人");
    expect(siteContent.founderIntegration).toContain("公司");
  });

  it("defines the three connected capability pillars", () => {
    expect(capabilities.map((item) => item.id)).toEqual(
      expect.arrayContaining([
        "creative-visual",
        "ai-software",
        "intelligent-hardware",
      ]),
    );
  });
});
