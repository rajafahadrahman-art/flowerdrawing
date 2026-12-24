"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProseText } from "@/components/ui/ProseText";
import type { TutorialStep } from "@/lib/tutorials/body-types";

type StepPlayerProps = {
  slug: string;
  steps: TutorialStep[];
  worksheetPrintHref?: string | null;
};

const confettiPieces = [
  "var(--color-coral)",
  "var(--color-yellow)",
  "var(--color-sky)",
  "var(--color-mint)",
  "var(--color-lavender)",
  "var(--color-peach)",
] as const;

/**
 * Interactive one-step-at-a-time player in the chosen blush/coral style.
 * Renders the existing step images and step text exactly as supplied;
 * the full step-by-step article below it is unchanged.
 */
export function StepPlayer({ slug, steps, worksheetPrintHref }: StepPlayerProps) {
  const [index, setIndex] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [trace, setTrace] = useState(false);
  const [finished, setFinished] = useState(false);
  const restored = useRef(false);

  const total = steps.length;
  const step = steps[Math.min(index, total - 1)];
  const previousStep = index > 0 ? steps[index - 1] : null;
  const isFirst = index <= 0;
  const isLast = index >= total - 1;
  const colourHref = worksheetPrintHref ?? "/worksheets/";

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(`flowerdrawings:progress:${slug}`));
      if (Number.isFinite(saved) && saved > 0) {
        setIndex(Math.min(Math.max(Math.floor(saved), 0), total - 1));
      }
      if (window.localStorage.getItem(`flowerdrawings:completed:${slug}`)) {
        setFinished(true);
      }
    } catch {
      // Progress saving is optional; ignore storage failures.
    }
    restored.current = true;
  }, [slug, total]);

  useEffect(() => {
    if (!restored.current) return;
    try {
      window.localStorage.setItem(`flowerdrawings:progress:${slug}`, String(index));
    } catch {
      // Ignore storage failures.
    }
  }, [index, slug]);

  useEffect(() => stopSpeaking, [stopSpeaking]);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomed(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomed]);

  const goTo = useCallback(
    (next: number) => {
      stopSpeaking();
      setIndex(Math.min(Math.max(next, 0), total - 1));
    },
    [stopSpeaking, total],
  );

  const readAloud = () => {
    if (speaking) {
      stopSpeaking();
      return;
    }
    if (!("speechSynthesis" in window)) return;
    const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
    const spoken = [
      step.title,
      ...step.paragraphs.map(plain),
      ...(step.bullets ?? []).map(plain),
      ...(step.closing ? [plain(step.closing)] : []),
    ].join(". ");
    const utterance = new SpeechSynthesisUtterance(spoken);
    utterance.rate = 0.92;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  const markFinished = () => {
    setFinished(true);
    try {
      window.localStorage.setItem(`flowerdrawings:completed:${slug}`, "1");
    } catch {
      // Ignore storage failures.
    }
  };

  if (!step) return null;

  return (
    <div
      className="step-player relative mb-10"
      aria-label="Draw Along step player"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") goTo(index + 1);
        if (event.key === "ArrowLeft") goTo(index - 1);
      }}
    >
      <div className="grid items-stretch gap-5 lg:grid-cols-[1.15fr_0.85fr_auto]">
        <div className="step-canvas relative">
          <span className="step-canvas__label">✏️ Your Drawing</span>
          {step.image ? (
            <>
              <div className={`step-canvas__stage ${trace ? "step-canvas__stage--trace" : ""}`}>
                {trace && previousStep?.image ? (
                  <Image
                    src={previousStep.image.src}
                    alt=""
                    aria-hidden="true"
                    width={previousStep.image.width}
                    height={previousStep.image.height}
                    className="step-canvas__ghost"
                    sizes="(max-width: 1024px) 100vw, 620px"
                  />
                ) : null}
                <Image
                  src={step.image.src}
                  alt={step.image.alt}
                  title={step.image.title}
                  width={step.image.width}
                  height={step.image.height}
                  className="step-canvas__image"
                  sizes="(max-width: 1024px) 100vw, 620px"
                />
              </div>
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="btn btn-ghost absolute right-4 top-4 !min-h-11 !px-4"
                aria-label="Zoom step image"
              >
                🔍 Zoom
              </button>
            </>
          ) : null}
          <p className="step-legend" aria-hidden="true">
            <span className="step-legend__new" /> New lines
            <span className="step-legend__old" /> Already drawn
          </p>
          {finished ? (
            <span className="done-sticker done-sticker--large" aria-label="Completed">
              ★ I Did It!
            </span>
          ) : null}
        </div>

        <div className="step-card prose-exact">
          <p className="step-card__count" aria-live="polite">
            Step {index + 1} of {total}
          </p>
          <h3 className="heading-card !text-2xl">{step.title}</h3>
          {step.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lg">
              <ProseText text={paragraph} />
            </p>
          ))}
          {step.bullets ? (
            <ul className="text-lg">
              {step.bullets.map((item) => (
                <li key={item}>
                  <ProseText text={item} />
                </li>
              ))}
            </ul>
          ) : null}

          <div className="petal-progress" role="group" aria-label="Step progress">
            {steps.map((item, itemIndex) => (
              <button
                key={item.title}
                type="button"
                onClick={() => goTo(itemIndex)}
                aria-label={`Go to step ${itemIndex + 1}: ${item.title}`}
                aria-current={itemIndex === index ? "step" : undefined}
                className={`petal-dot ${itemIndex <= index ? "petal-dot--filled" : ""}`}
              >
                <span aria-hidden="true">{itemIndex < index ? "✓" : itemIndex + 1}</span>
              </button>
            ))}
          </div>
          <p className="step-card__progress-text" aria-hidden="true">
            {index + 1} done — {total - index - 1} to go!
          </p>

          <div className="mt-4 flex items-stretch gap-3">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={isFirst}
              className="btn btn-ghost !min-h-14 !px-5 !text-base"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={isLast}
              className="btn btn-next-step flex-1 !min-h-14 !text-lg"
            >
              Next Step →
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={readAloud}
              className="btn btn-sky !min-h-12"
              aria-pressed={speaking}
            >
              🔊 {speaking ? "Stop" : "Read to Me"}
            </button>
            <button
              type="button"
              onClick={() => setTrace((value) => !value)}
              className="trace-toggle"
              aria-pressed={trace}
            >
              Trace Mode
              <span
                className={`trace-toggle__switch ${trace ? "trace-toggle__switch--on" : ""}`}
                aria-hidden="true"
              >
                <span className="trace-toggle__knob" />
              </span>
            </button>
          </div>

          <p className="step-tip">
            💡 <strong>Tip:</strong>{" "}
            {step.closing ? (
              <ProseText text={step.closing} />
            ) : (
              "Keep your lines light so they are easy to adjust later."
            )}
          </p>
        </div>

        <div className="step-side-actions" role="group" aria-label="More ways to practise">
          <a
            href={colourHref}
            target={worksheetPrintHref ? "_blank" : undefined}
            rel={worksheetPrintHref ? "noopener noreferrer" : undefined}
            className="step-side-action"
          >
            <span aria-hidden="true" className="step-side-action__icon">🎨</span>
            Colour It
          </a>
          {worksheetPrintHref ? (
            <a
              href={worksheetPrintHref}
              target="_blank"
              rel="noopener noreferrer"
              className="step-side-action"
            >
              <span aria-hidden="true" className="step-side-action__icon">🖨️</span>
              Print Worksheet
            </a>
          ) : (
            <Link href="/worksheets/" className="step-side-action">
              <span aria-hidden="true" className="step-side-action__icon">🖨️</span>
              Print Worksheet
            </Link>
          )}
          <button
            type="button"
            onClick={markFinished}
            className="step-side-action step-side-action--star"
            aria-pressed={finished}
          >
            <span aria-hidden="true" className="step-side-action__icon">⭐</span>
            I Did It!
          </button>
        </div>
      </div>

      {finished ? (
        <div className="confetti" aria-hidden="true">
          {confettiPieces.concat(confettiPieces).map((color, pieceIndex) => (
            <span
              key={pieceIndex}
              style={{
                backgroundColor: color,
                left: `${6 + pieceIndex * 8}%`,
                animationDelay: `${pieceIndex * 90}ms`,
              }}
            />
          ))}
        </div>
      ) : null}

      <div className="step-thumbs-wrap mt-5">
        <p className="step-thumbs__label" aria-hidden="true">
          All
          <br />
          Steps
        </p>
        <div className="step-thumbs" role="group" aria-label="All steps">
          {steps.map((item, itemIndex) => (
            <button
              key={item.title}
              type="button"
              onClick={() => goTo(itemIndex)}
              aria-label={`Step ${itemIndex + 1}: ${item.title}`}
              aria-current={itemIndex === index ? "step" : undefined}
              className={`step-thumb ${itemIndex === index ? "step-thumb--active" : ""}`}
            >
              <span className="step-thumb__number" aria-hidden="true">
                {itemIndex + 1}
              </span>
              {itemIndex < index ? (
                <span className="step-thumb__check" aria-hidden="true">✓</span>
              ) : null}
              {itemIndex === index ? (
                <span className="step-thumb__here" aria-hidden="true">You are here</span>
              ) : null}
              {item.image ? (
                <Image
                  src={item.image.src}
                  alt=""
                  width={item.image.width}
                  height={item.image.height}
                  className="h-16 w-full rounded-xl object-contain sm:h-20"
                  sizes="120px"
                />
              ) : null}
              <span className="step-thumb__title">
                {item.title.replace(/^Step \d+:\s*/i, "")}
              </span>
            </button>
          ))}
        </div>
      </div>

      {zoomed && step.image ? (
        <div className="zoom-overlay" role="dialog" aria-modal="true" aria-label={step.title}>
          <button
            type="button"
            onClick={() => setZoomed(false)}
            className="btn btn-next-step zoom-overlay__close"
          >
            Close
          </button>
          <Image
            src={step.image.src}
            alt={step.image.alt}
            title={step.image.title}
            width={step.image.width}
            height={step.image.height}
            className="max-h-[88dvh] w-auto max-w-full rounded-3xl bg-white object-contain p-3"
            sizes="100vw"
          />
        </div>
      ) : null}
    </div>
  );
}
