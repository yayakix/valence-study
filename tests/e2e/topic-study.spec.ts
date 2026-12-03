import { expect, test } from "@playwright/test";
import { DECKS } from "../../data/decks";

for (const deck of DECKS) {
  test(`${deck.shortTitle} shares the topic study layout`, async ({ page }) => {
    await page.goto(`/topics/${deck.id}`);
    const flashcards = page.getByRole("tabpanel", { name: "Flashcards" });
    const reveal = flashcards.getByRole("button", { name: "Show answer" });
    await expect(reveal).toBeVisible();

    const width = await flashcards.evaluate((panel) => {
      const main = panel.closest("main")!;
      const styles = getComputedStyle(main);
      return {
        panel: panel.clientWidth,
        available: main.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight),
      };
    });
    expect(width.panel).toBeGreaterThanOrEqual(width.available - 1);

    await page.getByRole("tab", { name: "Vocabulary" }).click();
    const vocabulary = page.getByRole("tabpanel", { name: "Vocabulary" });
    await expect(vocabulary.getByRole("table")).toBeVisible();
    await vocabulary.getByRole("checkbox").first().check();
    await vocabulary.getByRole("button", { name: "Practice selected (1)" }).click();
    await expect(reveal).toBeVisible();
  });
}

test("theme follows the system and keeps a manual choice across pages", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/topics/beginner-spanish");
  const root = page.locator("html");
  const theme = page.getByLabel("Theme", { exact: true });
  await expect(root).toHaveClass(/\bdark\b/);
  await theme.selectOption("light");
  await expect(root).toHaveClass(/\blight\b/);

  await page.goto("/progress");
  await expect(theme).toHaveValue("light");
  await expect(root).toHaveClass(/\blight\b/);
  await theme.selectOption("system");
  await expect(root).toHaveClass(/\bdark\b/);
});
