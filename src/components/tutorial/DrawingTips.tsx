"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ProseText } from "@/components/ui/ProseText";

type DrawingTipsProps = {
  /** Section id, kept on the heading for table-of-contents anchors. */
  id?: string;
  title: string;
  /** Word in the title shown in coral with a coral underline stroke. */
  highlightWord?: string;
  illustrationSrc: string;
  illustrationAlt: string;
  intro?: string[];
  tips: string[];
  closing?: string[];
  /** localStorage key suffix, unique per tutorial section. */
  storageKey: string;
};

const tipTones = ["pink", "mint", "yellow", "lavender", "peach", "blue"] as const;

function FlowerIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <circle cx="12" cy="12" r="2.4" fill="#f5b301" />
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="12"
          cy="6.4"
          rx="3.1"
          ry="4.2"
          transform={`rotate(${angle} 12 12)`}
        />
      ))}
    </svg>
  );
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8Z" />
    </svg>
  );
}

function LightbulbIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18h6M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.5 10.9c.7.5 1 1.2 1.1 2.1h4.8c.1-.9.4-1.6 1.1-2.1A6 6 0 0 0 12 3Z" />
    </svg>
  );
}

function HighlightedTitle({
  title,
  highlightWord,
}: {
  title: string;
  highlightWord?: string;
}) {
  const word = highlightWord?.trim();
  const index = word ? title.toLowerCase().indexOf(word.toLowerCase()) : -1;
  if (!word || index < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, index)}
      <span className="drawing-tips__highlight">
        {title.slice(index, index + word.length)}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 9"
          preserveAspectRatio="none"
          className="drawing-tips__underline"
        >
          <path
            d="M2 6.5C28 2.5 68 2 98 5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {title.slice(index + word.length)}
    </>
  );
}

/**
 * Drawing Tips card (Design C): coloured flower illustration with the flower
 * mascot on the left, tappable numbered pastel tip rows on the right.
 * Tapping a tip marks it done; done tips persist in localStorage.
 */
export function DrawingTips({
  id,
  title,
  highlightWord,
  illustrationSrc,
  illustrationAlt,
  intro = [],
  tips,
  closing = [],
  storageKey,
}: DrawingTipsProps) {
  const [done, setDone] = useState<number[]>([]);
  const storageId = `drawing-tips:${storageKey}`;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageId);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setDone(parsed.filter((value): value is number => typeof value === "number"));
        }
      }
    } catch {
      // Storage unavailable; tips still work for this visit.
    }
  }, [storageId]);

  const toggleTip = (index: number) => {
    setDone((current) => {
      const next = current.includes(index)
        ? current.filter((value) => value !== index)
        : [...current, index];
      try {
        window.localStorage.setItem(storageId, JSON.stringify(next));
      } catch {
        // Ignore storage failures.
      }
      return next;
    });
  };

  return (
    <div className="drawing-tips">
      <div className="drawing-tips__art">
        <span className="drawing-tips__blob" aria-hidden="true" />
        <span className="drawing-tips__dashed" aria-hidden="true" />
        <span className="drawing-tips__doodle drawing-tips__doodle--star" aria-hidden="true">
          ✦
        </span>
        <span className="drawing-tips__doodle drawing-tips__doodle--heart" aria-hidden="true">
          <HeartIcon className="h-full w-full" />
        </span>
        <span className="drawing-tips__doodle drawing-tips__doodle--dot" aria-hidden="true" />
        <Image
          src={illustrationSrc}
          alt={illustrationAlt}
          width={640}
          height={640}
          unoptimized={illustrationSrc.endsWith(".svg")}
          className="drawing-tips__flower"
          sizes="(max-width: 1024px) 70vw, 420px"
        />
        {tips.length > 0 ? (
          <p className="drawing-tips__bubble" aria-hidden="true">
            Tap a tip
            <span className="drawing-tips__bubble-heart">
              <HeartIcon className="h-full w-full" />
            </span>
          </p>
        ) : null}
        <Image
          src="/images/home/flower-mascot.svg"
          alt="Cute pink flower mascot"
          width={640}
          height={604}
          unoptimized
          className="drawing-tips__mascot"
          sizes="(max-width: 1024px) 34vw, 190px"
        />
      </div>

      <div className="drawing-tips__body prose-exact">
        <p className="drawing-tips__pill">
          <FlowerIcon className="drawing-tips__pill-icon" />
          Drawing Tips
        </p>
        <h2 id={id} className="heading-section toc-target drawing-tips__title">
          <HighlightedTitle title={title} highlightWord={highlightWord} />
        </h2>
        {intro.map((paragraph) => (
          <p key={paragraph} className="drawing-tips__intro">
            <ProseText text={paragraph} />
          </p>
        ))}

        {tips.length > 0 ? (
          <ol className="drawing-tips__list">
            {tips.map((tip, index) => {
              const isDone = done.includes(index);
              const tone = tipTones[index % tipTones.length];
              return (
                <li key={tip}>
                  <button
                    type="button"
                    aria-pressed={isDone}
                    aria-label={`${isDone ? "Tip done" : "Mark tip as done"}: ${tip.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")}`}
                    onClick={() => toggleTip(index)}
                    className={`drawing-tips__row drawing-tips__row--${tone}${
                      isDone ? " is-done" : ""
                    }`}
                  >
                    <span className="drawing-tips__number" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="drawing-tips__tip-text">
                      <ProseText text={tip} />
                    </span>
                    <span className="drawing-tips__toggle" aria-hidden="true">
                      {isDone ? (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-full w-full"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m5 12.5 4.5 4.5L19 7.5" />
                        </svg>
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          className="h-full w-full"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        ) : null}

        {closing.length > 0 ? (
          <div className="drawing-tips__note">
            <span className="drawing-tips__note-icon" aria-hidden="true">
              <LightbulbIcon className="h-full w-full" />
            </span>
            <div>
              {closing.map((paragraph) => (
                <p key={paragraph}>
                  <ProseText text={paragraph} />
                </p>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
