import { mkdirSync } from "node:fs";
import { test } from "@playwright/test";

test("capture primary screens", async ({ page }) => {
  mkdirSync("e2e/screenshots", { recursive: true });

  const viewports = [
    { name: "desktop", width: 1440, height: 900 },
    { name: "mobile", width: 390, height: 844 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "wide", width: 1920, height: 1080 },
    { name: "narrow", width: 320, height: 720 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto("/en", { waitUntil: "networkidle" });
    await page.screenshot({ path: `e2e/screenshots/${viewport.name}-hero.png` });

    for (const section of ["about", "experience", "projects", "ai-lab", "contact"]) {
      await page.goto(`/en#${section}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(600);
      await page.screenshot({
        path: `e2e/screenshots/${viewport.name}-${section}.png`,
      });
    }
  }

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/pt-br", { waitUntil: "networkidle" });
  await page.screenshot({ path: "e2e/screenshots/pt-hero.png" });
  await page.goto("/en/projects/atlas", { waitUntil: "networkidle" });
  await page.screenshot({ path: "e2e/screenshots/project-atlas.png" });
});
