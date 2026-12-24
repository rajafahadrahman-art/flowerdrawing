import type { TutorialDifficulty } from "./types";

/**
 * Single source of truth for tutorial categories.
 * Beginner / Intermediate / Expert — every component that shows a
 * tutorial level (picker filters, cards, tutorial badge) reads from here
 * via the registry in get-tutorials.ts, so categories cannot drift.
 */
export const tutorialCategories = ["Beginner", "Intermediate", "Expert"] as const;

export const tutorialCategoryBySlug: Record<string, TutorialDifficulty> = {
  "daisy-drawing": "Beginner",
  "tulip-drawing": "Beginner",
  "sunflower-drawing": "Beginner",
  "rose-drawing": "Intermediate",
  "lily-flower-drawing": "Intermediate",
  "lotus-flower-drawing": "Intermediate",
  "hibiscus-flower-drawing": "Expert",
  "peony-drawing": "Expert",
  "orchid-drawing": "Expert",
};

/** Window event fired by the skill-level cards to open a picker category. */
export const SELECT_CATEGORY_EVENT = "flowerdrawings:select-category";

/** Anchor id of the "Choose a Flower to Draw" picker section. */
export const FLOWER_PICKER_ID = "choose-a-flower-to-draw";
