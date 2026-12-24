"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type SkillLevel = { title: string; text: string };
type PracticeIdea = { title: string; paragraphs: readonly string[] };

const levelTones = ["easy", "beginner", "intermediate"] as const;
const ideaTones = ["sky", "yellow", "coral", "mint", "lavender", "peach"] as const;
const ideaLinks = [
  "/flower-drawing/daisy-drawing/",
  "/flower-drawing/tulip-drawing/",
  "/flower-drawing/hibiscus-flower-drawing/",
  "/worksheets/",
  "/flower-drawing/sunflower-drawing/",
  "/flower-drawing/rose-drawing/",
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

function IdeaIllustration({ index }: { index: number }) {
  const common = {
    viewBox: "0 0 100 110",
    "aria-hidden": true,
    className: "skill-ideas__illustration",
  } as const;
  if (index === 0) {
    return (
      <svg {...common}>
        <g fill="none" stroke="#5b8fc0" strokeWidth="2.4">
          <circle cx="50" cy="24" r="13" /><circle cx="70" cy="40" r="13" /><circle cx="62" cy="62" r="13" />
          <circle cx="38" cy="62" r="13" /><circle cx="30" cy="40" r="13" />
          <path d="M50 72v30M50 90c-10 0-16-5-18-13 9 0 15 4 18 13Zm0-4c9-1 15-6 17-14-9 1-15 5-17 14Z" stroke="#5b8a72" />
        </g>
        <circle cx="50" cy="44" r="8" fill="#f7cf5f" stroke="#d9a441" strokeWidth="2" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg {...common}>
        <path d="M38 18c4 10 10 14 17 15-2 14-10 24-24 25 3-8 3-16 0-24 4 4 8 6 12 6-3-7-5-14-5-22Z" fill="#f7d774" stroke="#c9972f" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M34 58c-2 16-6 28-14 40M36 78c-12-2-20-10-23-22 11 1 19 8 23 22Zm2 8c10-4 15-12 16-24-10 3-16 11-16 24Z" fill="none" stroke="#7a9a4e" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg {...common}>
        <g fill="#f6a9a0" stroke="#e07a72" strokeWidth="2.4">
          <ellipse cx="50" cy="24" rx="15" ry="20" /><ellipse cx="76" cy="44" rx="20" ry="15" />
          <ellipse cx="66" cy="70" rx="17" ry="19" /><ellipse cx="34" cy="70" rx="17" ry="19" />
          <ellipse cx="24" cy="44" rx="20" ry="15" />
        </g>
        <circle cx="50" cy="48" r="10" fill="#f7cf5f" stroke="#d9a441" strokeWidth="2" />
        <path d="M50 82v22" stroke="#5b8a72" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 3) {
    return (
      <svg {...common}>
        <g fill="none" stroke="#4e9a6f" strokeWidth="2.2">
          <circle cx="50" cy="30" r="9" /><circle cx="64" cy="42" r="9" /><circle cx="36" cy="42" r="9" /><circle cx="50" cy="52" r="9" />
          <circle cx="22" cy="66" r="7" /><circle cx="80" cy="66" r="7" />
          <path d="M50 60v42M22 74v28M80 74v28M50 86c-9 0-15-4-17-11 8 0 14 3 17 11Zm0-4c8-1 14-5 16-12-8 1-14 4-16 12Z" />
        </g>
        <circle cx="50" cy="42" r="5" fill="#f7d774" /><circle cx="22" cy="66" r="4" fill="#f6a9a0" /><circle cx="80" cy="66" r="4" fill="#dcc7f7" />
      </svg>
    );
  }
  if (index === 4) {
    return (
      <svg {...common}>
        <g fill="#dcc7f7" stroke="#9b6dd6" strokeWidth="2.3">
          <ellipse cx="50" cy="18" rx="11" ry="15" /><ellipse cx="70" cy="32" rx="15" ry="11" />
          <ellipse cx="64" cy="54" rx="13" ry="14" /><ellipse cx="36" cy="54" rx="13" ry="14" /><ellipse cx="30" cy="32" rx="15" ry="11" />
        </g>
        <circle cx="50" cy="38" r="8" fill="#fdf0c0" stroke="#d9a441" strokeWidth="2" />
        <path d="M50 64v40M50 88c-12 0-20-6-23-16 11 0 19 5 23 16Zm0-6c11-1 18-7 21-17-11 1-18 6-21 17Z" fill="none" stroke="#5b8a72" strokeWidth="2.3" />
        <circle cx="82" cy="76" r="7" fill="#f6a9a0" stroke="#e07a72" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <g fill="none" stroke="#7a6a5c" strokeWidth="2.2">
        <ellipse cx="50" cy="22" rx="13" ry="18" /><ellipse cx="74" cy="42" rx="18" ry="13" />
        <ellipse cx="64" cy="66" rx="15" ry="17" /><ellipse cx="36" cy="66" rx="15" ry="17" /><ellipse cx="26" cy="42" rx="18" ry="13" />
        <path d="M50 80v24M50 94c-10 0-17-5-20-13 9 0 16 4 20 13Zm0-4c9-1 15-6 18-14-9 1-15 5-18 14Z" />
        <path d="M42 40h16M40 48h20M44 56h12" stroke="#b3a696" />
      </g>
      <circle cx="50" cy="46" r="8" fill="none" stroke="#7a6a5c" strokeWidth="2.2" />
    </svg>
  );
}

export function SkillIdeasSection({
  skillLevels,
  practiceIdeas,
}: {
  skillLevels: readonly SkillLevel[];
  practiceIdeas: readonly PracticeIdea[];
}) {
  const [level, setLevel] = useState("Beginner");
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
                onClick={() => setLevel(item.title)}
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
                <IdeaIllustration index={index} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
