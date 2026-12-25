"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { TutorialMeta } from "@/lib/tutorials/types";
import {
  FLOWER_PICKER_ID,
  SELECT_CATEGORY_EVENT,
  tutorialCategories,
} from "@/lib/tutorials/categories";

/**
 * Outline (last line-drawing step) shown beside the finished featured image,
 * matching the mockup pairing. Paths verified against public/images assets;
 * the site artwork is outline + shaded final, with no separate coloured file.
 */
const outlineImages: Record<string, string> = {
  "rose-drawing": "/images/flower-drawing/rose-drawing/rose-drawing-step-8.webp",
  "tulip-drawing": "/images/flower-drawing/tulip-drawing/tulip-drawing-step-7.webp",
  "sunflower-drawing":
    "/images/flower-drawing/sunflower-drawing/sunflower-drawing-step-8.webp",
  "hibiscus-flower-drawing":
    "/images/flower-drawing/hibiscus-flower-drawing/hibiscus-flower-drawing-step-8.webp",
  "lily-flower-drawing":
    "/images/flower-drawing/lily-flower-drawing/lily-flower-drawing-step-7.webp",
  "peony-drawing": "/images/flower-drawing/peony-drawing/peony-drawing-step-8.webp",
  "orchid-drawing": "/images/flower-drawing/orchid-drawing/orchid-drawing-step-7.webp",
  "lotus-flower-drawing":
    "/images/flower-drawing/lotus-flower-drawing/lotus-flower-drawing-step-7.webp",
  "daisy-drawing": "/images/flower-drawing/daisy-drawing/daisy-drawing-step-8.webp",
};

/**
 * Coloured finished flower shown large beside the outline, matching the
 * approved mockup. Each SVG embeds an optimised WebP illustration.
 */
const colouredImages: Record<string, string> = {
  "rose-drawing": "/images/flower-drawing/rose-drawing/rose-drawing-coloured.svg",
  "tulip-drawing": "/images/flower-drawing/tulip-drawing/tulip-drawing-coloured.svg",
  "sunflower-drawing":
    "/images/flower-drawing/sunflower-drawing/sunflower-drawing-coloured.svg",
  "hibiscus-flower-drawing":
    "/images/flower-drawing/hibiscus-flower-drawing/hibiscus-flower-drawing-coloured.svg",
  "lily-flower-drawing":
    "/images/flower-drawing/lily-flower-drawing/lily-flower-drawing-coloured.svg",
  "peony-drawing": "/images/flower-drawing/peony-drawing/peony-drawing-coloured.svg",
  "orchid-drawing": "/images/flower-drawing/orchid-drawing/orchid-drawing-coloured.svg",
  "lotus-flower-drawing":
    "/images/flower-drawing/lotus-flower-drawing/lotus-flower-drawing-coloured.svg",
  "daisy-drawing": "/images/flower-drawing/daisy-drawing/daisy-drawing-coloured.svg",
};

const cardTones = [
  "surface-card--coral",
  "surface-card--peach",
  "surface-card--yellow",
  "surface-card--mint",
  "surface-card--sky",
  "surface-card--lavender",
] as const;

/**
 * "Choose a Flower to Draw" picker strip for the homepage hero.
 * Uses only the existing tutorial data, images and links — no new content.
 * Filters are the three tutorial categories: Beginner / Intermediate / Expert.
 * Clicking a skill-level card below fires SELECT_CATEGORY_EVENT, which opens
 * that category here while the card scrolls the user up to this section.
 */
export function FlowerPicker({ tutorials }: { tutorials: TutorialMeta[] }) {
  const filters = ["All Flowers", ...tutorialCategories] as const;

  const [filter, setFilter] = useState<string>("All Flowers");

  useEffect(() => {
    const onSelectCategory = (event: Event) => {
      const category = (event as CustomEvent<string>).detail;
      if ((tutorialCategories as readonly string[]).includes(category)) {
        setFilter(category);
      }
    };
    window.addEventListener(SELECT_CATEGORY_EVENT, onSelectCategory);
    return () => window.removeEventListener(SELECT_CATEGORY_EVENT, onSelectCategory);
  }, []);
  const [completed, setCompleted] = useState<ReadonlySet<string>>(new Set());

  useEffect(() => {
    try {
      const done = new Set<string>();
      for (const tutorial of tutorials) {
        if (window.localStorage.getItem(`flowerdrawings:completed:${tutorial.slug}`)) {
          done.add(tutorial.slug);
        }
      }
      setCompleted(done);
    } catch {
      // Progress stickers are optional; ignore storage failures.
    }
  }, [tutorials]);

  const visible =
    filter === "All Flowers"
      ? tutorials
      : tutorials.filter((tutorial) => tutorial.difficulty === filter);

  return (
    <div id={FLOWER_PICKER_ID} className="flower-picker" aria-label="Choose a Flower to Draw">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="heading-section">
            Choose a <span className="heading-accent">Flower</span> to Draw
          </h2>
          <p className="mt-1 text-muted">
            Pick a tutorial, follow the steps, and draw your own beautiful flower!
          </p>
        </div>
        <span className="meta-badge meta-badge--coral !min-h-9 !px-4 !text-sm">
          {tutorials.length} flowers to try
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2.5" role="group" aria-label="Skill level">
        {filters.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={`filter-pill ${filter === value ? "filter-pill--active" : ""}`}
          >
            {value}
          </button>
        ))}
        <span className="sr-only" aria-live="polite">
          {visible.length} tutorials shown
        </span>
      </div>

      <div className="flower-strip mt-6">
        {visible.map((tutorial, index) => (
          <article
            key={tutorial.slug}
            className={`surface-card surface-card--hover flower-card overflow-hidden ${cardTones[index % cardTones.length]}`}
          >
            <Link
              href={`/flower-drawing/${tutorial.slug}/`}
              className="block h-full"
              aria-label={tutorial.title}
            >
              <div className="border-b-2 border-white/70 bg-white">
                <div className="grid grid-cols-2">
                  {outlineImages[tutorial.slug] ? (
                    <div className="aspect-[3/4] overflow-hidden bg-white">
                      <Image
                        src={outlineImages[tutorial.slug]}
                        alt={`${tutorial.focusKeyword.replace(/\s+drawing$/i, "")} outline drawing`}
                        width={1448}
                        height={1086}
                        className="h-full w-full object-cover object-[50%_68%]"
                        sizes="(min-width: 1280px) 90px, (min-width: 640px) 140px, 110px"
                      />
                    </div>
                  ) : null}
                  <div className="aspect-[3/4] overflow-hidden bg-white">
                    <Image
                      src={colouredImages[tutorial.slug] ?? tutorial.featuredImage}
                      alt={`coloured ${tutorial.focusKeyword.replace(/\s+drawing$/i, "")} flower`}
                      title={tutorial.featuredImageTitle}
                      width={640}
                      height={640}
                      unoptimized={Boolean(colouredImages[tutorial.slug])}
                      className="h-full w-full object-cover object-center"
                      sizes="(min-width: 1280px) 90px, (min-width: 640px) 140px, 110px"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2 p-3 text-center">
                <h3 className="heading-card capitalize">
                  {tutorial.focusKeyword.replace(/\s+drawing$/i, "")}
                </h3>
                <p className="text-sm text-muted">{tutorial.difficulty}</p>
                <span className="meta-badge meta-badge--coral">
                  🌸 {tutorial.stepCount} steps
                </span>
                {completed.has(tutorial.slug) ? (
                  <span className="done-sticker done-sticker--small" aria-label="Completed">
                    ★ Done
                  </span>
                ) : null}
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
