import { expect, test } from "@playwright/test";

const APP_BASE_PATH = "/hoofprints-of-great-horses";
const CATEGORY_PATH = `${APP_BASE_PATH}/sunday-silence`;

test.describe("WorkViewer desktop", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({
      width: 1920,
      height: 1080,
    });

    await page.goto(CATEGORY_PATH);
  });

  test("shows the viewer after the entry delay", async ({ page }) => {
    const backButton = page.getByRole("link", {
      name: "Back to categories",
    });

    await expect(backButton).toBeVisible({
      timeout: 3000,
    });

    await expect(backButton).toHaveAttribute("href", new RegExp(`^${APP_BASE_PATH}/?$`));

    await expect(
      page.getByRole("button", {
        name: "FUJI KISEKI",
        exact: true,
      }),
    ).toBeVisible();
  });

  test("keeps the mobile menu toggle hidden", async ({ page }) => {
    await page.waitForTimeout(1100);

    await expect(
      page.getByRole("button", {
        name: "Open work menu",
      }),
    ).toBeHidden();
  });

  test("rotates the work orbit when scrolling", async ({ page }) => {
    const firstWork = page.getByRole("button", {
      name: "FUJI KISEKI",
      exact: true,
    });

    await expect(firstWork).toBeVisible({
      timeout: 3000,
    });

    const beforeTransform = await firstWork.evaluate(
      (element) => element.parentElement?.style.transform ?? "",
    );

    await page.mouse.wheel(0, 700);

    await page.waitForTimeout(200);

    const afterTransform = await firstWork.evaluate(
      (element) => element.parentElement?.style.transform ?? "",
    );

    expect(afterTransform).not.toBe(beforeTransform);
  });
});

test.describe("WorkViewer mobile", () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({
      width: 390,
      height: 844,
    });

    await page.goto(CATEGORY_PATH);
  });

  test("opens and closes the work menu", async ({ page }) => {
    const openButton = page.getByRole("button", {
      name: "Open work menu",
    });

    await expect(openButton).toBeVisible({
      timeout: 3000,
    });

    await openButton.click();

    const closeButton = page.getByRole("button", {
      name: "Close work menu",
    });

    await expect(closeButton).toBeVisible();

    await expect(closeButton).toHaveAttribute("aria-expanded", "true");

    await closeButton.click();

    await expect(
      page.getByRole("button", {
        name: "Open work menu",
      }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  test("rotates the orbit with a vertical drag", async ({ page }) => {
    await expect(
      page.getByRole("button", {
        name: "Open work menu",
      }),
    ).toBeVisible({
      timeout: 3000,
    });

    await page
      .getByRole("button", {
        name: "Open work menu",
      })
      .click();

    const firstWork = page.getByRole("button", {
      name: "FUJI KISEKI",
      exact: true,
    });

    await expect(firstWork).toBeVisible();

    const beforeTransform = await firstWork.evaluate(
      (element) => element.parentElement?.style.transform ?? "",
    );

    await page.mouse.move(195, 600);

    await page.mouse.down();

    await page.mouse.move(195, 350, {
      steps: 10,
    });

    await page.mouse.up();

    await page.waitForTimeout(150);

    const afterTransform = await firstWork.evaluate(
      (element) => element.parentElement?.style.transform ?? "",
    );

    expect(afterTransform).not.toBe(beforeTransform);
  });

  test("closes the menu when a work is selected", async ({ page }) => {
    const menuButton = page.getByRole("button", {
      name: "Open work menu",
    });

    await expect(menuButton).toBeVisible({
      timeout: 3000,
    });

    await menuButton.click();

    const workButton = page.getByRole("button", {
      name: "FUJI KISEKI",
      exact: true,
    });

    await expect(workButton).toBeVisible();

    await workButton.click();

    await expect(
      page.getByRole("button", {
        name: "Open work menu",
      }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  test("keeps the back button available while the menu is open", async ({ page }) => {
    const menuButton = page.getByRole("button", {
      name: "Open work menu",
    });

    await expect(menuButton).toBeVisible({
      timeout: 3000,
    });

    await menuButton.click();

    await expect(
      page.getByRole("link", {
        name: "Back to categories",
      }),
    ).toBeVisible();
  });
});
