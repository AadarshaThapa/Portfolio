import { expect, test } from "@playwright/test";
import { projects } from "../src/content/projects";
import { lecture } from "../src/content/lectureiq";
import { results, summary, vector_only } from "../benchmarks/lectureiq/results.json";

test("LectureIQ exposes a playable walkthrough, original screens and source commits", async ({ page }) => {
  test.skip(!projects.some(({ slug }) => slug === lecture.slug));
  await page.goto("/projects/lectureiq");
  const actions = page.locator("main .inside-heading .inside-links a");
  await expect(actions).toHaveCount(4);
  await expect(actions.nth(0)).toHaveAttribute("href", "#demo");
  await expect(actions.nth(1)).toHaveAttribute("href", "#contributions");
  await expect(actions.nth(2)).toHaveAccessibleName(/team repository/i);
  await expect(actions.nth(3)).toHaveAttribute("href", "#retrieval");
  await actions.nth(1).click();
  await expect(page.locator("#contributions h2")).toBeInViewport();
  await page.locator('main a[href="#demo"]').click();
  const video = page.locator("main video");
  await expect(video).toBeInViewport();
  await video.evaluate(async (element: HTMLVideoElement) => {
    await element.play();
    element.pause();
  });
  expect(await video.evaluate((v: HTMLVideoElement) => v.duration)).toBeCloseTo(30, 1);
  await page.locator("#demo summary").click();
  await expect(page.locator("#demo ol li")).toHaveCount(lecture.transcript.length);
  for (const shot of lecture.screens) {
    const image = page.getByAltText(shot.alt);
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((e: HTMLImageElement) => e.decode());
    await expect(image).toHaveAttribute("src", shot.src);
  }
  for (const { href } of lecture.contributions) {
    await expect(page.locator('#contributions a[href="' + href + '"]')).toHaveCount(1);
  }
  await expect(page.locator("#architecture ol")).toHaveCount(2);
  await expect(page.locator("#retrieval tbody tr")).toHaveCount(2);
  for (const width of [1366, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 768 });
    expect(
      await page.locator(".lecture").evaluate((el) => el.scrollWidth - el.clientWidth),
    ).toBeLessThanOrEqual(1);
  }
});

test("retrieval totals match the saved search rankings for each question", () => {
  for (const [index, stats] of [summary, vector_only].entries()) {
    expect(stats.questions).toBe(results.length);
    for (const k of [1, 3, 5] as const) {
      const hits = results.filter((r) => {
        const starts = index === 0 ? r.returned_starts : r.cosine_only_starts;
        return starts.slice(0, k).includes(r.target_start);
      });
      expect(hits.length).toBe(stats[`hits_at_${k}`]);
    }
  }
});
