import { expect, test } from "@playwright/test";

test("english home shows identity and contact", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { name: "Daniel Andrade" })).toBeVisible();
  await expect(page.locator("#hero").getByText("Senior Software Engineer")).toBeVisible();
  await expect(page.getByRole("link", { name: "Let's Talk" }).first()).toBeVisible();
});

test("language switch keeps a shareable locale path", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Language" }).click();
  await expect(page).toHaveURL(/\/pt-br/);
  await expect(page.getByText("Engenheiro de Software Sênior").first()).toBeVisible();
});

test("command palette opens with keyboard", async ({ page }) => {
  await page.goto("/en");
  const trigger = page.getByRole("button", { name: "Ctrl K" });
  if (await trigger.isVisible()) {
    await trigger.click();
  } else {
    await page.keyboard.press("Control+K");
  }
  await expect(page.getByPlaceholder("Search sections, projects and actions")).toBeVisible();
});

test("project case study is reachable", async ({ page }) => {
  await page.goto("/en/projects/atlas");
  await expect(page.getByRole("heading", { name: /Atlas/ })).toBeVisible();
  await expect(page.getByText("Experimental project")).toBeVisible();
});

test("payment demo can create a fictional payment", async ({ page }) => {
  await page.goto("/en#payments");
  await page.getByRole("button", { name: "Create payment" }).click();
  await expect(page.getByText("created pay_1", { exact: true })).toBeVisible();
});

test("resume download follows the active locale", async ({ page }) => {
  await page.goto("/pt-br");
  await expect(page.locator("#hero").getByRole("link", { name: "Baixar currículo" })).toHaveAttribute(
    "href",
    "/resume/CV_Daniel_Andrade_PT.pdf",
  );
  await page.goto("/en");
  await expect(page.locator("#hero").getByRole("link", { name: "Download Resume" })).toHaveAttribute(
    "href",
    "/resume/CV_Daniel_Andrade_EN.pdf",
  );
});

test("portuguese ui does not keep english chrome labels", async ({ page }) => {
  await page.goto("/pt-br");
  await expect(page.locator("#hero").getByText("Engenheiro de Software Sênior")).toBeVisible();
  await expect(page.getByText("Engenharia de backend. Design de sistemas. IA aplicada.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ir para o conteúdo" })).toHaveCount(1);
  await expect(page.locator("#about").getByText("Engenheiro de Software Sênior")).toBeVisible();
  await expect(page.getByText("Senior Software Engineer")).toHaveCount(0);
  await expect(page.getByText("Skip to content")).toHaveCount(0);
});

test("whatsapp email and linkedin links are present", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("link", { name: "WhatsApp" }).first()).toHaveAttribute(
    "href",
    /wa\.me\/5511989012825/,
  );
  await expect(page.getByRole("link", { name: "Email" }).first()).toHaveAttribute(
    "href",
    "mailto:andradedaniel467@gmail.com",
  );
  await expect(page.getByRole("link", { name: "LinkedIn" }).first()).toHaveAttribute(
    "href",
    /linkedin\.com\/in\/profissional-daniel-andradeti/,
  );
});
