"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FLOWER_PICKER_ID,
  SELECT_CATEGORY_EVENT,
} from "@/lib/tutorials/categories";

type SkillLevel = { title: string; text: string };
type PracticeIdea = { title: string; paragraphs: readonly string[] };

const levelTones = ["beginner", "intermediate", "expert"] as const;
const ideaTones = ["sky", "yellow", "coral", "mint", "lavender", "peach"] as const;
const ideaLinks = [
  "/flower-drawing/daisy-drawing/",
  "/flower-drawing/tulip-drawing/",
  "/flower-drawing/hibiscus-flower-drawing/",
  "/worksheets/",
  "/flower-drawing/sunflower-drawing/",
  "/flower-drawing/rose-drawing/",
] as const;

const ideaImages = [
  {
    src: "/images/home/idea-five-petal-flower.svg",
    alt: "Detailed illustration of a blue five-petal flower with a yellow centre, stem and two green leaves",
  },
  {
    src: "/images/home/idea-side-view-flower.svg",
    alt: "Detailed illustration of a yellow side-view flower on a gently bending green stem with leaves",
  },
  {
    src: "/images/home/idea-large-petals-flower.svg",
    alt: "Detailed illustration of a pink flower with large petals and a yellow centre",
  },
  {
    src: "/images/home/idea-small-floral-cluster.svg",
    alt: "Detailed illustration of a small cluster of three white flowers with green stems and leaves",
  },
  {
    src: "/images/home/idea-flower-plant.svg",
    alt: "Detailed illustration of a purple flower plant with two buds and green leaves",
  },
  {
    src: "/images/home/idea-pencil-flower-sketch.svg",
    alt: "Pencil sketch illustration of a flower with shaded petals, stem and two leaves",
  },
] as const;

function LevelIcon({ index }: { index: number }) {
  // Icons matched to the approved mockup: sprout / leafy plant / bar chart.
  if (index === 2) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="skill-ideas__level-icon">
        <rect x="4" y="13" width="3.6" height="7" rx="1.8" fill="#9b6dd6" />
        <rect x="10.2" y="9" width="3.6" height="11" rx="1.8" fill="#9b6dd6" />
        <rect x="16.4" y="4.5" width="3.6" height="15.5" rx="1.8" fill="#9b6dd6" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="skill-ideas__level-icon">
        <g fill="none" stroke="#2f7fc4" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 21.5v-11" />
          <path d="M12 15.5c-3.2.2-5.4-1.4-6.3-4.4 3-.3 5.3 1.2 6.3 4.4Z" />
          <path d="M12 13.5c3.2.2 5.4-1.4 6.3-4.4-3-.3-5.3 1.2-6.3 4.4Z" />
          <path d="M12 10.5c-2.6-.6-4.1-2.6-4.2-5.6 2.6.4 4.2 2.3 4.2 5.6Z" />
          <path d="M12 10.5c2.6-.6 4.1-2.6 4.2-5.6-2.6.4-4.2 2.3-4.2 5.6Z" />
          <path d="M12 7.5V2.8" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="skill-ideas__level-icon">
      <g fill="none" stroke="#2f9e63" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21.5v-9" />
        <path d="M12 12.5C12 8.6 9.3 6.2 5 6.2c0 4.1 2.6 6.3 7 6.3Z" />
        <path d="M12 10.5c0-3.9 2.7-6.3 7-6.3 0 4.1-2.6 6.3-7 6.3Z" />
      </g>
    </svg>
  );
}

function SproutIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="skill-ideas__pill-icon">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21.5v-9" />
        <path d="M12 12.5C12 8.6 9.3 6.2 5 6.2c0 4.1 2.6 6.3 7 6.3Z" />
        <path d="M12 10.5c0-3.9 2.7-6.3 7-6.3 0 4.1-2.6 6.3-7 6.3Z" />
      </g>
    </svg>
  );
}

function StarIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 3.2l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 3 1.1-6.1L3.2 9.6l6.1-.8Z"
        fill="#facf5d"
        stroke="#e8a90c"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="skill-ideas__check-icon">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SkillLevelSection({
  skillLevels,
}: {
  skillLevels: readonly SkillLevel[];
}) {
  const [level, setLevel] = useState("Beginner");

  const openCategory = (title: string) => {
    setLevel(title);
    // Open this category in the "Choose a Flower to Draw" picker and
    // bring the user up to that section.
    window.dispatchEvent(
      new CustomEvent<string>(SELECT_CATEGORY_EVENT, { detail: title }),
    );
    document
      .getElementById(FLOWER_PICKER_ID)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="skill-ideas">
      <div className="container-main">
        <div id="find-a-flower-drawing-that-matches-your-skill-level" className="skill-ideas__head">
          <p className="skill-ideas__pill"><SproutIcon /> Choose Your Level</p>
          <h2 className="skill-ideas__title">Find a Flower Drawing That<br />Matches Your Skill Level</h2>
          <p className="skill-ideas__intro">
            Choose a simple floral drawing that matches your current skill level
            and the amount of detail you want to practice.
          </p>
        </div>

        <div className="skill-ideas__levels" role="group" aria-label="Choose your skill level">
          {skillLevels.map((item, index) => {
            const selected = level === item.title;
            return (
              <button
                key={item.title}
                type="button"
                aria-pressed={selected}
                onClick={() => openCategory(item.title)}
                className={`skill-ideas__level skill-ideas__level--${levelTones[index]}${selected ? " is-selected" : ""}`}
              >
                <span className="skill-ideas__level-icon-wrap"><LevelIcon index={index} /></span>
                <span className="skill-ideas__level-body">
                  <span className="skill-ideas__level-title">{item.title}</span>
                  <span className="skill-ideas__level-text">{item.text}</span>
                </span>
                {selected ? <span className="skill-ideas__check" aria-hidden="true"><CheckIcon /></span> : null}
              </button>
            );
          })}
        </div>

        <p className="skill-ideas__note">
          You can repeat an easy tutorial several times before moving to the next level.<br />
          Improvement often comes from practicing familiar shapes rather than constantly choosing a new subject.
        </p>
      </div>
    </section>
  );
}

export function PracticeIdeasSection({
  practiceIdeas,
}: {
  practiceIdeas: readonly PracticeIdea[];
}) {
  const [favourites, setFavourites] = useState<string[]>([]);
  const [tried, setTried] = useState<string[]>([]);

  useEffect(() => {
    try {
      setFavourites(JSON.parse(window.localStorage.getItem("flowerdrawings:idea-favourites") ?? "[]"));
      setTried(JSON.parse(window.localStorage.getItem("flowerdrawings:ideas-tried") ?? "[]"));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggleFavourite = (title: string) => {
    setFavourites((prev) => {
      const next = prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title];
      try { window.localStorage.setItem("flowerdrawings:idea-favourites", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const markTried = (title: string) => {
    setTried((prev) => {
      if (prev.includes(title)) return prev;
      const next = [...prev, title];
      try { window.localStorage.setItem("flowerdrawings:ideas-tried", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  return (
    <section className="skill-ideas skill-ideas--ideas">
      <div className="container-main">
        <div id="simple-flower-drawing-ideas-to-practice" className="skill-ideas__ideas-head">
          <h2 className="skill-ideas__ideas-title">Simple Flower Drawing Ideas to Practice</h2>
          <p>
            Not every practice session needs a complicated subject. Short drawing exercises are
            useful for improving line control, proportion, and confidence.
          </p>
          <p>Try these approachable ideas in your sketchbook:</p>
          <div className="skill-ideas__sticker" aria-label={`${tried.length} of 6 ideas tried`}>
            <StarIcon className="skill-ideas__sticker-star" />
            <strong>6 ideas<br />to try</strong>
            <span className="skill-ideas__sticker-bar" aria-hidden="true">
              <span style={{ width: `${(tried.length / 6) * 100}%` }} />
            </span>
            <small>{tried.length} of 6 tried</small>
          </div>
        </div>

        <div className="skill-ideas__grid">
          {practiceIdeas.map((idea, index) => {
            const favourite = favourites.includes(idea.title);
            return (
              <article key={idea.title} className={`skill-ideas__card skill-ideas__card--${ideaTones[index]}`}>
                <button
                  type="button"
                  aria-pressed={favourite}
                  aria-label={`${favourite ? "Remove" : "Save"} ${idea.title} as favourite`}
                  onClick={() => toggleFavourite(idea.title)}
                  className={`skill-ideas__star${favourite ? " is-favourite" : ""}`}
                >
                  <StarIcon className="skill-ideas__star-icon" />
                </button>
                <div className="skill-ideas__card-body">
                  <h3>{idea.title}</h3>
                  {idea.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <Link
                    href={ideaLinks[index]}
                    onClick={() => markTried(idea.title)}
                    className="skill-ideas__try"
                  >
                    Try This <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <Image
                  src={ideaImages[index].src}
                  alt={ideaImages[index].alt}
                  width={640}
                  height={640}
                  unoptimized
                  className="skill-ideas__illustration"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
