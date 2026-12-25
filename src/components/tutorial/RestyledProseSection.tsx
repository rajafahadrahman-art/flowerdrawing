"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { ProseText } from "@/components/ui/ProseText";
import type {
  TutorialCardItem,
  TutorialProseSection,
} from "@/lib/tutorials/body-types";

type Props = {
  section: TutorialProseSection;
  slug: string;
  flowerName: string;
  colouredSrc: string;
};

const tones = ["pink", "mint", "yellow", "lavender", "peach", "blue"] as const;

const colourMap: [RegExp, string][] = [
  [/burgundy|maroon/, "#7b1e2b"],
  [/dark red|deep red/, "#a61c1c"],
  [/pale pink|light pink|soft pink/, "#f7b6c8"],
  [/hot pink|magenta/, "#e5488c"],
  [/\bpink\b/, "#f2789f"],
  [/\bred\b/, "#e23b3b"],
  [/coral/, "#f2765c"],
  [/\borange\b/, "#f28c28"],
  [/peach/, "#f6b17a"],
  [/\byellow\b|gold/, "#f5b301"],
  [/cream/, "#f3e5c3"],
  [/violet/, "#8b5cf6"],
  [/purple/, "#7c4dbd"],
  [/lavender/, "#b9a7ea"],
  [/pale blue|light blue|sky blue/, "#a9d9f8"],
  [/\bblue\b/, "#4a90d9"],
  [/dark green|deep green/, "#2e7d4f"],
  [/light green|yellow-green|yellow green/, "#a8d08d"],
  [/\bgreen\b|mint/, "#5cb87a"],
  [/\bbrown\b/, "#8a5a33"],
  [/gr[ae]y/, "#9aa3ad"],
  [/\bblack\b/, "#2b2b2b"],
  [/\bwhite\b/, "#ffffff"],
];

function coloursIn(text: string): string[] {
  const lower = text.toLowerCase();
  const found: { index: number; hex: string }[] = [];
  for (const [pattern, hex] of colourMap) {
    const match = pattern.exec(lower);
    if (match) found.push({ index: match.index, hex });
  }
  return [...new Set(found.sort((a, b) => a.index - b.index).map((f) => f.hex))].slice(0, 3);
}

function FlowerGlyph({ petal, centre, className }: { petal: string; centre: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="12"
          cy="6.2"
          rx="3.2"
          ry="4.4"
          fill={petal}
          stroke="rgba(23,35,59,.18)"
          strokeWidth="0.6"
          transform={`rotate(${angle} 12 12)`}
        />
      ))}
      <circle cx="12" cy="12" r="2.5" fill={centre} stroke="rgba(23,35,59,.18)" strokeWidth="0.6" />
    </svg>
  );
}

type IconName =
  | "warning" | "petal" | "leaf" | "stem" | "centre" | "shade" | "pencil"
  | "eye" | "size" | "palette" | "check" | "sparkle" | "heart" | "sun"
  | "line" | "layers" | "flower";

function SectionIcon({ name, className }: { name: IconName; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const paths: Record<IconName, ReactNode> = {
    warning: (<><path d="M12 4 2.8 20h18.4L12 4Z" /><path d="M12 10v4.5" /><circle cx="12" cy="17.4" r="0.4" fill="currentColor" /></>),
    petal: (<><path d="M12 3c3 3.2 4.5 6.4 4.5 9.5A4.5 4.5 0 0 1 12 17a4.5 4.5 0 0 1-4.5-4.5C7.5 9.4 9 6.2 12 3Z" /><path d="M12 21v-4" /></>),
    leaf: (<><path d="M5 19C5 10 11 4.5 20 4c.5 9-5 15-14 15Z" /><path d="M5 19c3-6 7-9.5 11-11.5" /></>),
    stem: (<><path d="M12 21c0-6 .5-10 2-14" /><path d="M12.4 15c-3 .3-5-1.2-5.9-4 3-.3 5 1.2 5.9 4Z" /><circle cx="15" cy="5" r="2.4" /></>),
    centre: (<><circle cx="12" cy="12" r="3.2" /><circle cx="12" cy="4.6" r="1.4" /><circle cx="19" cy="9" r="1.4" /><circle cx="16.6" cy="17.6" r="1.4" /><circle cx="7.4" cy="17.6" r="1.4" /><circle cx="5" cy="9" r="1.4" /></>),
    shade: (<><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" stroke="none" opacity="0.45" /></>),
    pencil: (<><path d="m14.5 4.5 5 5L8 21H3v-5L14.5 4.5Z" /><path d="m12.5 6.5 5 5" /></>),
    eye: (<><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></>),
    size: (<><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" /><circle cx="12" cy="12" r="2.6" /></>),
    palette: (<><path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 1.4-2.2-.5-1.1.3-2.3 1.6-2.3H17a4 4 0 0 0 4-4C21 7.5 17 3 12 3Z" /><circle cx="7.5" cy="10" r="1.1" fill="currentColor" /><circle cx="12" cy="7.5" r="1.1" fill="currentColor" /><circle cx="16.5" cy="10" r="1.1" fill="currentColor" /></>),
    check: (<path d="m4.5 12.5 5 5L19.5 7" />),
    sparkle: (<><path d="M12 3l1.8 5.7L19.5 10l-5.7 1.8L12 17.5l-1.8-5.7L4.5 10l5.7-1.3L12 3Z" /><path d="M19 16.5l.8 2.2 2.2.8-2.2.8L19 22.5l-.8-2.2-2.2-.8 2.2-.8L19 16.5Z" /></>),
    heart: (<path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8Z" />),
    sun: (<><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" /></>),
    line: (<><path d="M4 18c4-9 12-13 16-13" /><path d="M4 21h16" strokeDasharray="2.5 3" /></>),
    layers: (<><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></>),
    flower: (<><circle cx="12" cy="12" r="2.4" /><path d="M12 9.6c-2.4-1.6-2.4-5.4 0-6.6 2.4 1.2 2.4 5 0 6.6ZM14.3 10.9c.5-2.8 3.9-4.3 6-2.7-.3 2.7-3.5 4.2-6 2.7ZM13.4 14.2c2.7-.9 5.7 1.1 5.4 3.8-2.6.9-5.5-1-5.4-3.8ZM10.6 14.2c.1 2.8-2.8 4.7-5.4 3.8-.3-2.7 2.7-4.7 5.4-3.8ZM9.7 10.9c-2.5 1.5-5.7 0-6-2.7 2.1-1.6 5.5-.1 6 2.7Z" /></>),
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} {...common}>
      {paths[name]}
    </svg>
  );
}

function iconFor(text: string, fallback: IconName = "flower"): IconName {
  const t = text.toLowerCase();
  if (/stamen|centre|center|seed|anther|disc|disk/.test(t)) return "centre";
  if (/leaf|leaves|vein/.test(t)) return "leaf";
  if (/stem|stalk/.test(t)) return "stem";
  if (/shade|shading|shadow|dark|highlight|depth|tone/.test(t)) return "shade";
  if (/petal|fold|edge|bloom/.test(t)) return "petal";
  if (/line|outline|contour|stroke|sketch|pencil|draw/.test(t)) return "pencil";
  if (/colou?r|paint|crayon|marker/.test(t)) return "palette";
  if (/size|large|small|big|proportion|scale|identical|same|equal|narrow|wide|straight/.test(t)) return "size";
  if (/look|observe|study|watch|see|check/.test(t)) return "eye";
  if (/layer|overlap|behind|front/.test(t)) return "layers";
  if (/forget|missing|without|avoid|too many|too much|heavy|early|random|messy|stiff/.test(t)) return "warning";
  if (/sun|light|bright/.test(t)) return "sun";
  if (/love|cute|pretty|beautiful/.test(t)) return "heart";
  return fallback;
}

function usePersistedSet(storageId: string) {
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageId);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setDone(parsed.filter((v): v is number => typeof v === "number"));
        }
      }
    } catch {
      // Storage unavailable; interaction still works for this visit.
    }
  }, [storageId]);
  const toggle = (index: number) =>
    setDone((current) => {
      const next = current.includes(index)
        ? current.filter((v) => v !== index)
        : [...current, index];
      try {
        window.localStorage.setItem(storageId, JSON.stringify(next));
      } catch {
        // Ignore storage failures.
      }
      return next;
    });
  return { done, toggle };
}

function Heading({ section, pill }: { section: TutorialProseSection; pill?: string }) {
  return (
    <>
      {pill ? (
        <p className="restyled__pill">
          <FlowerGlyph petal="#f2789f" centre="#f5b301" className="restyled__pill-icon" />
          {pill}
        </p>
      ) : null}
      <h2 className="heading-section toc-target restyled__title">
        {section.title}
      </h2>
      <svg className="restyled__underline" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M4 10 C 80 3, 210 3, 296 8" fill="none" stroke="#f56b7a" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </>
  );
}

function Intro({ section }: { section: TutorialProseSection }) {
  return (
    <>
      {(section.intro ?? []).map((paragraph) => (
        <p key={paragraph} className="restyled__intro">
          <ProseText text={paragraph} />
        </p>
      ))}
      {(section.paragraphs ?? []).map((paragraph) => (
        <p key={paragraph} className="restyled__intro">
          <ProseText text={paragraph} />
        </p>
      ))}
    </>
  );
}

function ClosingNote({ section }: { section: TutorialProseSection }) {
  if (!section.closing) return null;
  const paragraphs = Array.isArray(section.closing) ? section.closing : [section.closing];
  return (
    <div className="restyled__note">
      <span className="restyled__note-icon" aria-hidden="true">
        <SectionIcon name="sparkle" className="h-full w-full" />
      </span>
      <div>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>
            <ProseText text={paragraph} />
          </p>
        ))}
      </div>
    </div>
  );
}

function Progress({ done, total, label }: { done: number; total: number; label: string }) {
  if (total === 0) return null;
  return (
    <div className="restyled__progress">
      <span>
        {label}: {done} of {total}
      </span>
      <span className="restyled__progress-track" aria-hidden="true">
        <span
          className="restyled__progress-fill"
          style={{ width: `${Math.round((done / total) * 100)}%` }}
        />
      </span>
    </div>
  );
}

function PastelRows({
  items,
  ordered,
  done,
  onToggle,
  twoColumn = false,
}: {
  items: string[];
  ordered?: boolean;
  done: number[];
  onToggle: (index: number) => void;
  twoColumn?: boolean;
}) {
  const ListTag = ordered ? "ol" : "ul";
  return (
    <ListTag className={`restyled__rows${twoColumn ? " restyled__rows--two" : ""}`}>
      {items.map((item, index) => {
        const isDone = done.includes(index);
        const tone = tones[index % tones.length];
        const hasLink = /\[[^\]]+\]\(\/[^)]*\)/.test(item);
        const inner = (
          <>
            <span className="restyled__row-badge" aria-hidden="true">
              {ordered ? index + 1 : <SectionIcon name={isDone ? "check" : iconFor(item, "check")} className="restyled__row-icon" />}
            </span>
            <span className="restyled__row-text">
              <ProseText text={item} />
            </span>
            <span className="restyled__row-toggle" aria-hidden="true">
              {isDone ? (
                <SectionIcon name="check" className="h-full w-full" />
              ) : (
                <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              )}
            </span>
          </>
        );
        return (
          <li key={item}>
            {hasLink ? (
              <div className={`restyled__row restyled__row--${tone}${isDone ? " is-done" : ""}`}>{inner}</div>
            ) : (
              <button
                type="button"
                aria-pressed={isDone}
                onClick={() => onToggle(index)}
                className={`restyled__row restyled__row--${tone}${isDone ? " is-done" : ""}`}
              >
                {inner}
              </button>
            )}
          </li>
        );
      })}
    </ListTag>
  );
}

function ArtPanel({
  colouredSrc,
  flowerName,
  smallSizes = false,
}: {
  colouredSrc: string;
  flowerName: string;
  smallSizes?: boolean;
}) {
  return (
    <div className="restyled__art" aria-hidden={smallSizes ? undefined : true}>
      <span className="restyled__blob" aria-hidden="true" />
      <span className="restyled__dashed" aria-hidden="true" />
      {smallSizes ? (
        <span className="restyled__sizes">
          <Image src={colouredSrc} alt={`coloured ${flowerName.toLowerCase()} flower drawing`} width={640} height={640} unoptimized className="restyled__size restyled__size--lg" sizes="300px" />
          <Image src={colouredSrc} alt="" width={640} height={640} unoptimized className="restyled__size restyled__size--md" sizes="170px" />
          <Image src={colouredSrc} alt="" width={640} height={640} unoptimized className="restyled__size restyled__size--sm" sizes="100px" />
        </span>
      ) : (
        <Image src={colouredSrc} alt="" width={640} height={640} unoptimized className="restyled__flower" sizes="(max-width: 1024px) 70vw, 380px" />
      )}
      <Image src="/images/home/flower-mascot.svg" alt="" width={640} height={604} unoptimized className="restyled__mascot" sizes="160px" />
    </div>
  );
}

function CardBody({ card }: { card: TutorialCardItem }) {
  return (
    <>
      {card.text ? (
        <p>
          <ProseText text={card.text} />
        </p>
      ) : null}
      {card.bullets && card.bullets.length > 0 ? (
        <ul className="restyled__mini-rows">
          {card.bullets.map((item, index) => (
            <li key={item} className={`restyled__mini-row restyled__row--${tones[index % tones.length]}`}>
              <SectionIcon name="check" className="restyled__mini-icon" />
              <span>
                <ProseText text={item} />
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {card.closing ? (
        <p>
          <ProseText text={card.closing} />
        </p>
      ) : null}
    </>
  );
}

/**
 * Phase 2 restyle for every remaining generic prose section on tutorial
 * pages. Content text is rendered exactly as supplied; only the layout,
 * icons and tap states are new. Drawing Tips and Outline Styles keep
 * their own components and never reach this renderer.
 */
export function RestyledProseSection({ section, slug, flowerName, colouredSrc }: Props) {
  const { done, toggle } = usePersistedSet(`restyled:${slug}:${section.id}`);
  const [selectedColour, setSelectedColour] = useState<number | null>(null);

  const title = section.title;
  const bullets = section.bullets ?? section.checklist ?? [];
  const cards = section.cards ?? [];
  const isMistake =
    section.cardVariant === "mistake" || /mistake|common problems/i.test(title);
  const isSmall = /\bsmall\b/i.test(title) && bullets.length > 0 && cards.length === 0;
  const colourBulletCount = bullets.filter((b) => coloursIn(b).length > 0).length;
  const isPalette =
    cards.length === 0 &&
    bullets.length > 0 &&
    /colou?red|colou?rs?\b|with colou?r|colou?ring/i.test(title) &&
    colourBulletCount >= Math.ceil(bullets.length / 2);
  const isTechniqueCards =
    cards.length > 0 &&
    /realistic|technique|look natural|look better|without making|shading|pencil|seeds|natural/i.test(title);
  const isVariant =
    /hawaiian|white|pink|red rose|cute|bouquet|tattoo|gerbera|kids|variations|colouring|coloring|for kids|easy .*drawing|drawing easy|practice|creative|uses of|ideas/i.test(
      title,
    );

  // Common Mistakes: warning card grid with "I will avoid this" checks.
  if (isMistake && cards.length > 0) {
    return (
      <div className="restyled restyled--wide prose-exact">
        <Heading section={section} pill="Watch out" />
        <Intro section={section} />
        {bullets.length > 0 ? (
          <PastelRows items={bullets} ordered={section.ordered} done={[]} onToggle={() => undefined} />
        ) : null}
        <Progress done={done.length} total={cards.length} label="I will avoid" />
        <div className="restyled__grid">
          {cards.map((card, index) => {
            const isDone = done.includes(index);
            const tone = tones[index % tones.length];
            return (
              <article
                key={card.id}
                id={card.id}
                className={`restyled__card restyled__card--${tone} toc-target${isDone ? " is-done" : ""}`}
              >
                <span className="restyled__x-badge" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </span>
                <span className="restyled__card-icon" aria-hidden="true">
                  <SectionIcon name={iconFor(card.title, "warning")} className="h-full w-full" />
                </span>
                <h3 className="heading-card">{card.title}</h3>
                <CardBody card={card} />
                <button
                  type="button"
                  aria-pressed={isDone}
                  onClick={() => toggle(index)}
                  className="restyled__avoid"
                >
                  <span className="restyled__avoid-box" aria-hidden="true">
                    {isDone ? <SectionIcon name="check" className="h-full w-full" /> : null}
                  </span>
                  I will avoid this
                </button>
              </article>
            );
          })}
        </div>
        <ClosingNote section={section} />
      </div>
    );
  }

  // Coloured ideas: palette combo cards parsed from the existing list.
  if (isPalette) {
    const selected = selectedColour !== null ? coloursIn(bullets[selectedColour]) : [];
    return (
      <div className="restyled restyled--wide prose-exact">
        <Heading section={section} pill="Colour ideas" />
        <Intro section={section} />
        <div className="restyled__palette-head">
          <span
            className="restyled__palette-preview"
            style={selected[0] ? { boxShadow: `0 0 0 4px ${selected[0]}, 0 14px 32px rgba(120,60,50,.16)` } : undefined}
          >
            <Image src={colouredSrc} alt={`coloured ${flowerName.toLowerCase()} flower drawing`} width={640} height={640} unoptimized className="restyled__palette-img" sizes="220px" />
          </span>
          <Image src="/images/home/flower-mascot.svg" alt="" width={640} height={604} unoptimized className="restyled__palette-mascot" sizes="120px" aria-hidden="true" />
        </div>
        <div className="restyled__grid restyled__grid--palette">
          {bullets.map((item, index) => {
            const colours = coloursIn(item);
            const petal = colours[0] ?? "#f7b6c8";
            const centre = colours[1] ?? "#f5b301";
            const isSelected = selectedColour === index;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedColour(isSelected ? null : index)}
                className={`restyled__palette-card${isSelected ? " is-selected" : ""}`}
              >
                <span className="restyled__palette-blob" style={{ background: `${petal}33` }} aria-hidden="true">
                  <FlowerGlyph petal={petal} centre={centre} className="restyled__palette-flower" />
                </span>
                <span className="restyled__swatches" aria-hidden="true">
                  {(colours.length > 0 ? colours : [petal, centre]).map((hex) => (
                    <span key={hex} className="restyled__swatch" style={{ background: hex }} />
                  ))}
                </span>
                <span className="restyled__palette-text">
                  <ProseText text={item} />
                </span>
                {isSelected ? (
                  <span className="restyled__palette-check" aria-hidden="true">
                    <SectionIcon name="check" className="h-full w-full" />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
        <ClosingNote section={section} />
      </div>
    );
  }

  // Small flower: large-to-small sizes beside pastel check rows.
  if (isSmall) {
    return (
      <div className="restyled restyled--split prose-exact">
        <ArtPanel colouredSrc={colouredSrc} flowerName={flowerName} smallSizes />
        <div className="restyled__body">
          <Heading section={section} pill="Try it small" />
          <Intro section={section} />
          <PastelRows items={bullets} ordered={section.ordered} done={done} onToggle={toggle} />
          <ClosingNote section={section} />
        </div>
      </div>
    );
  }

  // Realistic / technique H3 groups: pastel icon-card grid with progress.
  if (cards.length > 0) {
    const cardColours = /colou?r/i.test(title);
    return (
      <div className="restyled restyled--wide prose-exact">
        <Heading section={section} pill={isTechniqueCards ? "Realistic touches" : cardColours ? "Colour ideas" : "Keep going"} />
        <Intro section={section} />
        {bullets.length > 0 ? (
          <PastelRows items={bullets} ordered={section.ordered} done={done} onToggle={toggle} />
        ) : null}
        {isTechniqueCards ? (
          <Progress done={done.length} total={cards.length} label="Tried" />
        ) : null}
        <div className="restyled__grid">
          {cards.map((card, index) => {
            const isDone = isTechniqueCards && done.includes(index);
            const tone = tones[index % tones.length];
            const colours = cardColours ? coloursIn(`${card.title} ${card.text}`) : [];
            return (
              <article
                key={card.id}
                id={card.id}
                className={`restyled__card restyled__card--${tone} toc-target${isDone ? " is-done" : ""}`}
              >
                <span className="restyled__card-icon" aria-hidden="true">
                  {colours.length > 0 ? (
                    <FlowerGlyph petal={colours[0]} centre={colours[1] ?? "#f5b301"} className="h-full w-full" />
                  ) : (
                    <SectionIcon name={iconFor(card.title)} className="h-full w-full" />
                  )}
                </span>
                {colours.length > 0 ? (
                  <span className="restyled__swatches" aria-hidden="true">
                    {colours.map((hex) => (
                      <span key={hex} className="restyled__swatch" style={{ background: hex }} />
                    ))}
                  </span>
                ) : null}
                <h3 className="heading-card">{card.title}</h3>
                <CardBody card={card} />
                {isTechniqueCards ? (
                  <button
                    type="button"
                    aria-pressed={isDone}
                    onClick={() => toggle(index)}
                    className="restyled__avoid"
                  >
                    <span className="restyled__avoid-box" aria-hidden="true">
                      {isDone ? <SectionIcon name="check" className="h-full w-full" /> : null}
                    </span>
                    I tried this
                  </button>
                ) : null}
              </article>
            );
          })}
        </div>
        <ClosingNote section={section} />
      </div>
    );
  }

  // Variant sections: coloured flower + mascot beside numbered/check rows.
  if (isVariant && cards.length === 0 && (bullets.length > 0 || (section.paragraphs?.length ?? 0) > 0)) {
    const paragraphs = section.paragraphs ?? [];
    return (
      <div className="restyled restyled--split prose-exact">
        <ArtPanel colouredSrc={colouredSrc} flowerName={flowerName} />
        <div className="restyled__body">
          <Heading section={section} pill="Try this version" />
          {(section.intro ?? []).map((paragraph) => (
            <p key={paragraph} className="restyled__intro">
              <ProseText text={paragraph} />
            </p>
          ))}
          {bullets.length > 0 ? (
            <>
              {paragraphs.map((paragraph) => (
                <p key={paragraph} className="restyled__intro">
                  <ProseText text={paragraph} />
                </p>
              ))}
              <PastelRows items={bullets} ordered={section.ordered} done={done} onToggle={toggle} />
            </>
          ) : (
            <div className="restyled__para-rows">
              {paragraphs.map((paragraph, index) => (
                <div key={paragraph} className={`restyled__para-row restyled__row--${tones[index % tones.length]}`}>
                  <span className="restyled__row-badge" aria-hidden="true">
                    <SectionIcon name={iconFor(paragraph)} className="restyled__row-icon" />
                  </span>
                  <p>
                    <ProseText text={paragraph} />
                  </p>
                </div>
              ))}
            </div>
          )}
          <ClosingNote section={section} />
        </div>
      </div>
    );
  }

  // Everything else: pastel rows / checklist / plain prose in a soft card.
  const shortBullets =
    bullets.length >= 4 && bullets.every((b) => b.length < 70);
  return (
    <div className="restyled prose-exact">
      <Heading section={section} />
      <Intro section={section} />
      {bullets.length > 0 ? (
        <PastelRows
          items={bullets}
          ordered={section.ordered}
          done={done}
          onToggle={toggle}
          twoColumn={shortBullets && !section.ordered}
        />
      ) : null}
      <ClosingNote section={section} />
    </div>
  );
}
