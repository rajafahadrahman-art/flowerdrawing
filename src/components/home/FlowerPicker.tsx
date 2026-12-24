"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { TutorialMeta } from "@/lib/tutorials/types";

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
 * Filter labels come from the real difficulty values in the tutorial data.
 */
export function FlowerPicker({ tutorials }: { tutorials: TutorialMeta[] }) {
  const filters = useMemo(() => {
    const values = Array.from(new Set(tutorials.map((t) => t.difficulty)));
    return ["All Flowers", ...values] as const;
  }, [tutorials]);

  const [filter, setFilter] = useState<string>("All Flowers");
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
    <div className="flower-picker" aria-label="Choose a Flower to Draw">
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
              <div className="relative border-b-2 border-white/70 bg-white p-2">
                <div className="grid grid-cols-2 items-center gap-1">
                  {outlineImages[tutorial.slug] ? (
                    <Image
                      src={outlineImages[tutorial.slug]}
                      alt={`${tutorial.focusKeyword.replace(/\s+drawing$/i, "")} outline drawing`}
                      width={1448}
                      height={1086}
                      className="h-auto w-full rounded-2xl object-contain"
                      sizes="90px"
                    />
                  ) : null}
                  <Image
                    src={tutorial.featuredImage}
                    alt={tutorial.featuredImageAlt}
                    title={tutorial.featuredImageTitle}
                    width={1448}
                    height={1086}
                    className="h-auto w-full rounded-2xl object-contain"
                    sizes="90px"
                  />
                </div>
                {completed.has(tutorial.slug) ? (
                  <span className="done-sticker" aria-label="Completed">
                    ★ Done
                  </span>
                ) : null}
              </div>
              <div className="space-y-2 p-3 text-center">
                <h3 className="heading-card !text-base capitalize">
                  {tutorial.focusKeyword.replace(/\s+drawing$/i, "")}
                </h3>
                <p className="text-sm text-muted">{tutorial.difficulty}</p>
                <span className="meta-badge meta-badge--coral">
                  🌸 {tutorial.stepCount} steps
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
