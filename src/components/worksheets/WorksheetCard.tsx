import Image from "next/image";
import Link from "next/link";
import type { WorksheetCollectionItem } from "@/lib/worksheets/get-worksheets";
import { WorksheetActions } from "@/components/worksheets/WorksheetActions";

type WorksheetCardProps = {
  worksheet: WorksheetCollectionItem;
};

export function WorksheetCard({ worksheet }: WorksheetCardProps) {
  return (
    <article className="surface-card surface-card--hover worksheet-card overflow-hidden">
      <div className="relative border-b-2 border-border bg-white p-4">
        <Image
          src={worksheet.worksheetImage}
          alt={worksheet.imageAlt}
          title={worksheet.imageTitle}
          width={worksheet.imageWidth}
          height={worksheet.imageHeight}
          className="mx-auto h-auto w-full max-w-[280px] rounded-2xl"
          sizes="(max-width: 768px) 100vw, 280px"
        />
        {typeof worksheet.stepCount === "number" ? (
          <span className="meta-badge meta-badge--coral absolute right-4 top-4 !min-h-9 !px-3.5">
            🌸 {worksheet.stepCount} steps
          </span>
        ) : null}
      </div>
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <p className="eyebrow capitalize">{worksheet.flowerName}</p>
          <h2 className="heading-card capitalize">{worksheet.title}</h2>
          <p className="text-muted">{worksheet.description}</p>
        </div>
        <WorksheetActions slug={worksheet.id}>
          <Link href="/tools/draw-along/" className="btn btn-sky !min-h-12 !px-5">
            🎨 Draw Along
          </Link>
          {worksheet.tutorialHref ? (
            <Link
              href={worksheet.tutorialHref}
              className="btn btn-ghost !min-h-12 !px-5"
            >
              {worksheet.tutorialLabel ?? "View Tutorial"}
            </Link>
          ) : null}
        </WorksheetActions>
      </div>
    </article>
  );
}
