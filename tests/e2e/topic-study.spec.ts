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

test("vocabulary search matches either language and preserves selected cards", async ({ page }) => {
  await page.goto("/topics/beginner-german");
  await page.getByRole("tab", { name: "Vocabulary" }).click();
  const search = page.getByRole("searchbox", { name: "Search vocabulary" });
  const namePhrase = page.getByRole("checkbox", { name: "Select Wie heißen Sie?", exact: true });

  await expect(page.getByRole("button", { name: "Show English" })).toHaveAttribute("aria-pressed", "false");
  await search.fill("WHAT");
  await expect(namePhrase).toBeVisible();
  await namePhrase.check();

  await search.fill("heissen");
  await expect(namePhrase).toBeChecked();
  await search.fill("zzzzzz");
  await expect(page.getByRole("status").filter({ hasText: "No matching entries" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Practice selected (1)" })).toBeEnabled();

  await search.clear();
  await expect(namePhrase).toBeChecked();
});

test("vocabulary ranges and bulk selection follow the visible word or phrase list", async ({ page }) => {
  await page.goto("/topics/japanese-n5");
  await page.getByRole("tab", { name: "Vocabulary" }).click();
  const vocabulary = page.getByRole("tabpanel", { name: "Vocabulary" });
  await vocabulary.getByRole("button", { name: "Words", exact: true }).click();
  const rice = vocabulary.getByRole("row").filter({
    has: page.getByRole("checkbox", { name: "Select ご飯", exact: true }),
  });
  await expect(rice.getByRole("cell").nth(1)).toHaveText("1");
  await vocabulary.getByRole("button", { name: "Practice range" }).click();
  await expect(page.getByRole("button", { name: /Quick set · 5 selected/ })).toBeVisible();

  await page.getByRole("tab", { name: "Vocabulary" }).click();
  await expect(vocabulary.getByRole("checkbox", { name: "Select ご飯", exact: true })).toBeChecked();
  const greeting = vocabulary.getByRole("checkbox", { name: "Select おはようございます。", exact: true });
  await expect(greeting).not.toBeChecked();
  await vocabulary.getByRole("button", { name: "Select all phrases" }).click();
  await expect(greeting).toBeChecked();
  await vocabulary.getByRole("button", { name: "Deselect all phrases" }).click();
  await expect(greeting).not.toBeChecked();
  await expect(vocabulary.getByRole("button", { name: "Practice selected (5)" })).toBeEnabled();
});

test("German flashcards are ready to tap on a short mobile screen", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Checks the mobile layout");
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/topics/beginner-german");

  await expect(page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("heading", { name: "German flashcards" })).toBeVisible();
  const directions = page.getByRole("group", { name: "Card direction" });
  await expect(directions.getByText("E → G", { exact: true })).toBeVisible();
  await expect(directions.getByText("G → E", { exact: true })).toBeVisible();
  await expect(directions.getByRole("button", { name: "Mixed" })).toBeVisible();

  const reveal = page.getByRole("button", { name: "Show answer" });
  await expect(page.getByTestId("flashcard")).toBeInViewport({ ratio: 1 });
  await expect(reveal).toBeInViewport({ ratio: 1 });
  const answerBounds = await reveal.boundingBox();
  const navBounds = await page.getByRole("navigation", { name: "Main", exact: true }).boundingBox();
  expect(answerBounds!.y + answerBounds!.height).toBeLessThanOrEqual(navBounds!.y);

  const horizontalOverflow = () => page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(await horizontalOverflow()).toBeLessThanOrEqual(1);

  await page.getByRole("tab", { name: "Vocabulary" }).click();
  await expect(page.getByRole("table")).toBeVisible();
  expect(await horizontalOverflow()).toBeLessThanOrEqual(1);
});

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
