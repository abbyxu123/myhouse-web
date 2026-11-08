import { expect, test } from "@playwright/test";

test("completes the core company-to-project-to-contact path", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 675 });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /以创意与技术/ }),
  ).toBeVisible();

  await page.getByRole("link", { name: "查看项目", exact: true }).first().click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(
    page.getByRole("heading", { name: /让创意、软件与硬件/ }),
  ).toBeVisible();

  await page.getByRole("link", { name: /nunu 幸运食物决策机/ }).click();
  await expect(page).toHaveURL(/\/projects\/nunu$/);
  await expect(page.getByRole("heading", { name: "nunu 幸运食物决策机" })).toBeVisible();

  await page.getByRole("link", { name: "联系合作" }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByText("公开合作方式确认中。")).toBeVisible();
});

test("works on the vertical touch-screen layout without horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 675, height: 1200 });
  await page.goto("/");

  const finalHeadingLineLength = await page
    .locator(".capabilities-section .section-heading h2")
    .evaluate((heading) => {
      const textNode = heading.firstChild;
      if (!textNode) return 0;

      const lineCharacters = new Map<number, number>();
      for (let index = 0; index < (textNode.textContent?.length ?? 0); index += 1) {
        const range = document.createRange();
        range.setStart(textNode, index);
        range.setEnd(textNode, index + 1);
        const lineTop = Math.round(range.getBoundingClientRect().top);
        lineCharacters.set(lineTop, (lineCharacters.get(lineTop) ?? 0) + 1);
      }

      return [...lineCharacters.values()].at(-1) ?? 0;
    });
  expect(finalHeadingLineLength).toBeGreaterThan(1);

  const menuButton = page.getByRole("button", { name: "打开导航" });
  await expect(menuButton).toBeVisible();
  await menuButton.click();

  const mobileNavigation = page.getByRole("navigation", { name: "移动端主导航" });
  await expect(mobileNavigation.getByRole("link", { name: "公司与创始人" })).toBeVisible();
  await mobileNavigation.getByRole("link", { name: "公司与创始人" }).click();
  await expect(page).toHaveURL(/\/about$/);

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test("honors reduced-motion preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const iterationCount = await page
    .locator(".hero-key-art__ufo")
    .evaluate((element) => getComputedStyle(element).animationIterationCount);
  expect(iterationCount).toBe("1");
});
