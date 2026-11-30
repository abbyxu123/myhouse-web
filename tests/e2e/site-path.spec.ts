import { expect, test } from "@playwright/test";

test("completes the core company-to-project-to-contact path", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 675 });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /Creative technology for products/ }),
  ).toBeVisible();
  await expect(page.getByTestId("hero-poster")).toBeVisible();
  await expect(page.getByTestId("hero-video")).toBeAttached();
  await expect(
    page.getByRole("link", { name: "Capabilities / 能力" }).first(),
  ).toBeVisible();

  await page.getByRole("link", { name: /Selected Work/ }).click();
  await expect(page).toHaveURL(/\/#selected-work$/);

  await page.getByRole("link", { name: /nunu 幸运食物决策机/ }).click();
  await expect(page).toHaveURL(/\/projects\/nunu$/);
  await expect(page.getByRole("heading", { name: "nunu 幸运食物决策机" })).toBeVisible();

  await page.getByRole("link", { name: "Contact / 联系" }).first().click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByText("公开合作方式确认中。")).toBeVisible();
});

test("keeps the founder introduction public-safe", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 675 });
  await page.goto("/");

  await expect(page.getByText(/Alita|Abby|徐贝贝|徐圣琦/i)).toHaveCount(0);
  await page.getByRole("link", { name: /Company & practice/ }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(
    page.getByRole("heading", {
      name: "公司方向，与创始人的实践来自同一条路径",
    }),
  ).toBeVisible();
  await expect(page.getByText(/Alita|Abby|徐贝贝|徐圣琦/i)).toHaveCount(0);
});

test("exposes the NoonNoon website without replacing the case-study tab", async ({
  page,
}) => {
  await page.goto("/projects/noonnoon-hotel");

  const externalLink = page.getByRole("link", { name: /访问项目网站/ });
  await expect(externalLink).toHaveAttribute("href", "https://noonnoon.live");
  await expect(externalLink).toHaveAttribute("target", "_blank");
  await expect(externalLink).toHaveAttribute("rel", /noopener/);
  await expect(page).toHaveURL(/\/projects\/noonnoon-hotel$/);
});

test("works on the vertical touch-screen layout without horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 675, height: 1200 });
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /One integrated practice/ }),
  ).toBeVisible();
  await expect(page.getByTestId("hero-video")).toHaveCount(0);

  const menuButton = page.getByRole("button", { name: "打开导航" });
  await expect(menuButton).toBeVisible();
  await menuButton.click();

  const mobileNavigation = page.getByRole("navigation", { name: "移动端主导航" });
  await expect(mobileNavigation.getByRole("link", { name: "About / 公司" })).toBeVisible();
  await expect(mobileNavigation.getByRole("link", { name: "Contact / 联系" })).toBeVisible();
  await expect(mobileNavigation.getByRole("link", { name: /个人主页/ })).toHaveCount(0);

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test("honors reduced-motion preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.getByTestId("hero-poster")).toBeVisible();
  await expect(page.getByTestId("hero-video")).toHaveCount(0);
});
