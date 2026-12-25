"use client";

import Image from "next/image";
import { useState } from "react";
import { ProseText } from "@/components/ui/ProseText";
import type {
  TutorialCardItem,
  TutorialProseSection,
  TutorialStepImage,
} from "@/lib/tutorials/body-types";

type OutlineStylesProps = {
  section: TutorialProseSection;
  flowerName: string;
  minimalImage?: TutorialStepImage;
  detailedImage?: TutorialStepImage;
};

function OutlineCard({
  card,
  variant,
  active,
  dimmed,
  image,
  flowerName,
}: {
  card: TutorialCardItem;
  variant: "minimal" | "detailed";
  active: boolean;
  dimmed: boolean;
  image?: TutorialStepImage;
  flowerName: string;
}) {
  return (
    <article
      id={card.id}
      className={`outline-styles__card outline-styles__card--${variant} toc-target${
        active ? " is-active" : ""
      }${dimmed ? " is-dimmed" : ""}`}
    >
      <div className="outline-styles__card-body">
        <h3 className="outline-styles__pill">
          <span className="outline-styles__pill-dot" aria-hidden="true" />
          {card.title}
        </h3>
        {card.text ? (
          <p>
            <ProseText text={card.text} />
          </p>
        ) : null}
        {card.bullets && card.bullets.length > 0 ? (
          <ul>
            {card.bullets.map((item) => (
              <li key={item}>
                <ProseText text={item} />
              </li>
            ))}
          </ul>
        ) : null}
        {card.closing ? (
          <p>
            <ProseText text={card.closing} />
          </p>
        ) : null}
      </div>
      {image ? (
        <div className="outline-styles__art">
          <Image
            src={image.src}
            alt={`${flowerName.toLowerCase()} flower ${variant} outline drawing`}
            width={image.width}
            height={image.height}
            className="outline-styles__img"
            sizes="(max-width: 768px) 45vw, 220px"
          />
        </div>
      ) : null}
    </article>
  );
}

export function OutlineStyles({
  section,
  flowerName,
  minimalImage,
  detailedImage,
}: OutlineStylesProps) {
  const [value, setValue] = useState(50);
  const cards = section.cards ?? [];
  const minimalActive = value < 50;
  const detailedActive = value > 50;
  const minimalLabel = cards[0]?.title.replace(/ Outline$/, "") ?? "Minimal";
  const detailedLabel = cards[1]?.title.replace(/ Outline$/, "") ?? "Detailed";

  const closing = section.closing
    ? Array.isArray(section.closing)
      ? section.closing
      : [section.closing]
    : [];

  return (
    <div className="outline-styles">
      <div className="outline-styles__intro prose-exact">
        <h2 className="heading-section toc-target">{section.title}</h2>
        <svg
          className="outline-styles__underline"
          viewBox="0 0 300 14"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M4 10 C 80 3, 210 3, 296 8"
            fill="none"
            stroke="#f56b7a"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
        {section.intro?.map((paragraph) => (
          <p key={paragraph}>
            <ProseText text={paragraph} />
          </p>
        ))}
        {section.paragraphs?.map((paragraph) => (
          <p key={paragraph}>
            <ProseText text={paragraph} />
          </p>
        ))}
        {section.bullets ? (
          <ul>
            {section.bullets.map((item) => (
              <li key={item}>
                <ProseText text={item} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="outline-styles__compare">
        <div className="outline-styles__cards">
          {cards[0] ? (
            <OutlineCard
              card={cards[0]}
              variant="minimal"
              active={minimalActive}
              dimmed={detailedActive}
              image={minimalImage}
              flowerName={flowerName}
            />
          ) : null}
          <span className="outline-styles__vs" aria-hidden="true">
            VS
          </span>
          {cards[1] ? (
            <OutlineCard
              card={cards[1]}
              variant="detailed"
              active={detailedActive}
              dimmed={minimalActive}
              image={detailedImage}
              flowerName={flowerName}
            />
          ) : null}
        </div>

        <div className="outline-styles__slider">
          <button
            type="button"
            className={`outline-styles__slider-label${minimalActive ? " is-active" : ""}`}
            onClick={() => setValue(0)}
            aria-pressed={minimalActive}
          >
            <span className="outline-styles__dot outline-styles__dot--minimal" aria-hidden="true" />
            {minimalLabel}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={value}
            onChange={(event) => setValue(Number(event.target.value))}
            className="outline-styles__range"
            style={{
              background: `linear-gradient(to right, #f7b8c4 0%, #f56b7a ${value}%, #e9e4da ${value}%, #e9e4da 100%)`,
            }}
            aria-label={`Choose between ${cards[0]?.title ?? "minimal"} and ${cards[1]?.title ?? "detailed"}`}
            aria-valuetext={
              minimalActive
                ? cards[0]?.title
                : detailedActive
                  ? cards[1]?.title
                  : `${minimalLabel} and ${detailedLabel}`
            }
          />
          <button
            type="button"
            className={`outline-styles__slider-label${detailedActive ? " is-active" : ""}`}
            onClick={() => setValue(100)}
            aria-pressed={detailedActive}
          >
            <span className="outline-styles__dot outline-styles__dot--detailed" aria-hidden="true" />
            {detailedLabel}
          </button>
        </div>
      </div>

      {closing.length > 0 ? (
        <div className="outline-styles__note">
          {closing.map((paragraph) => (
            <p key={paragraph}>
              <ProseText text={paragraph} />
            </p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
