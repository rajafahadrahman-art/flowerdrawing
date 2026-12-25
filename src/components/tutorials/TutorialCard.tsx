import Image from "next/image";
import Link from "next/link";
import type { TutorialMeta } from "@/lib/tutorials/types";

type TutorialCardProps = {
  tutorial: TutorialMeta;
};

/**
 * Tutorial card used by Related Tutorials, the archive listing and the
 * homepage collection: outline drawing and coloured flower side by side
 * (the outline frame sits below the STEP label baked into the artwork),
 * category/step/time badges, dark readable text and a coral Draw This
 * button. Title, excerpt, badges and link are unchanged.
 */
export function TutorialCard({ tutorial }: TutorialCardProps) {
  const colouredSrc = `/images/flower-drawing/${tutorial.slug}/${tutorial.slug}-coloured.svg`;
  return (
    <article className="tutorial-card surface-card surface-card--hover overflow-hidden">
      <Link href={`/flower-drawing/${tutorial.slug}/`} className="block">
        <div className="tutorial-card__art">
          <span className="tutorial-card__pane tutorial-card__pane--outline">
            <Image
              src={tutorial.featuredImage}
              alt={tutorial.featuredImageAlt}
              title={tutorial.featuredImageTitle}
              width={1448}
              height={1086}
              className="tutorial-card__outline-img"
              sizes="(max-width: 768px) 50vw, 210px"
            />
          </span>
          <span className="tutorial-card__pane tutorial-card__pane--coloured">
            <Image
              src={colouredSrc}
              alt=""
              width={640}
              height={640}
              unoptimized
              className="tutorial-card__coloured-img"
              sizes="(max-width: 768px) 50vw, 210px"
            />
          </span>
          <span className="tutorial-card__vs" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-full w-full" fill="currentColor">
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
          </span>
        </div>
        <div className="space-y-3 p-5">
          <h3 className="heading-card">{tutorial.title}</h3>
          <p className="tutorial-card__excerpt">{tutorial.excerpt}</p>
          <div className="flex flex-wrap gap-2">
            <span className="meta-badge meta-badge--mint">{tutorial.difficulty}</span>
            <span className="meta-badge meta-badge--sky">{tutorial.stepCount} steps</span>
            <span className="meta-badge meta-badge--lavender">{tutorial.estimatedTime}</span>
          </div>
          <span className="tutorial-card__draw">
            Draw This
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="tutorial-card__draw-icon"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12h15M13 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}
