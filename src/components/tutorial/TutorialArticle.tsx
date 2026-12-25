import Image from "next/image";
import Link from "next/link";
import { AffiliateProducts } from "@/components/affiliate/AffiliateProducts";
import { DrawAlongLauncher } from "@/components/draw-along/DrawAlongLauncher";
import { PaperTape } from "@/components/decorations/PaperTape";
import { PencilStroke } from "@/components/decorations/PencilStroke";
import { TableOfContents } from "@/components/tutorial/TableOfContents";
import { DrawingTips } from "@/components/tutorial/DrawingTips";
import { OutlineStyles } from "@/components/tutorial/OutlineStyles";
import { StepPlayer } from "@/components/tutorial/StepPlayer";
import { Breadcrumbs } from "@/components/tutorials/Breadcrumbs";
import { TutorialCard } from "@/components/tutorials/TutorialCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ProseText } from "@/components/ui/ProseText";
import { Section } from "@/components/ui/Section";
import { WorksheetActions } from "@/components/worksheets/WorksheetActions";
import {
  affiliateUrl,
  productForMaterial,
  productsForTutorial,
} from "@/lib/affiliate-products";
import {
  worksheetDownloadPath,
  worksheetPrintPath,
} from "@/lib/worksheets/resolve-worksheet";
import type { DrawingTutorial } from "@/lib/draw-along/types";
import type {
  TutorialBody,
  TutorialProseSection,
  TutorialSectionTone,
  TutorialStepImage,
} from "@/lib/tutorials/body-types";
import type { TutorialMeta } from "@/lib/tutorials/types";

type TutorialArticleProps = {
  meta: TutorialMeta;
  body: TutorialBody;
  previous: TutorialMeta | null;
  next: TutorialMeta | null;
  related: TutorialMeta[];
  drawAlong?: DrawingTutorial | null;
};

const stepBadgeTones = [
  "step-badge--coral",
  "step-badge--sky",
  "step-badge--mint",
  "step-badge--yellow",
  "step-badge--lavender",
  "step-badge--peach",
  "step-badge--coral",
  "step-badge--sky",
  "step-badge--mint",
] as const;

const stepCardTones = [
  "surface-card--coral",
  "surface-card--sky",
  "surface-card--mint",
  "surface-card--yellow",
  "surface-card--lavender",
  "surface-card--peach",
  "surface-card--coral",
  "surface-card--sky",
  "surface-card--mint",
] as const;

const infoCardTones = [
  "surface-card--mint",
  "surface-card--sky",
  "surface-card--lavender",
  "surface-card--yellow",
  "surface-card--coral",
  "surface-card--peach",
] as const;

function sectionTone(
  tone?: TutorialSectionTone,
): "default" | "paper" | "surface" | "sky" | "mint" | "lavender" | "yellow" {
  if (!tone || tone === "coral" || tone === "peach") return "default";
  return tone;
}

function renderClosing(closing?: string | string[]) {
  if (!closing) return null;
  if (typeof closing === "string") {
    return (
      <p>
        <ProseText text={closing} />
      </p>
    );
  }
  return closing.map((paragraph) => (
    <p key={paragraph}>
      <ProseText text={paragraph} />
    </p>
  ));
}

function ProseList({
  items,
  ordered = false,
}: {
  items: string[];
  ordered?: boolean;
}) {
  const ListTag = ordered ? "ol" : "ul";
  return (
    <ListTag>
      {items.map((item) => (
        <li key={item}>
          <ProseText text={item} />
        </li>
      ))}
    </ListTag>
  );
}


const flowerNameBySlug: Record<string, string> = {
  "rose-drawing": "Rose",
  "tulip-drawing": "Tulip",
  "sunflower-drawing": "Sunflower",
  "hibiscus-flower-drawing": "Hibiscus",
  "lily-flower-drawing": "Lily",
  "peony-drawing": "Peony",
  "orchid-drawing": "Orchid",
  "lotus-flower-drawing": "Lotus",
  "daisy-drawing": "Daisy",
};

function colouredFlowerImage(slug: string) {
  return `/images/flower-drawing/${slug}/${slug}-coloured.svg`;
}

function ProseSectionBlock({
  section,
  index,
  slug,
  outlineImages,
}: {
  section: TutorialProseSection;
  index: number;
  slug: string;
  outlineImages?: {
    minimal?: TutorialStepImage;
    detailed?: TutorialStepImage;
  };
}) {
  const cardTone =
    section.cardVariant === "mistake"
      ? (cardIndex: number) =>
          cardIndex % 2 === 0 ? "surface-card--coral" : "surface-card--peach"
      : () => "surface-card";

  const tone = section.tone
    ? sectionTone(section.tone)
    : index % 2 === 0
      ? "surface"
      : "default";

  const isOutlineStyles =
    section.cardVariant === "outline" && section.cards?.length === 2;
  if (isOutlineStyles) {
    return (
      <Section id={section.id} className="outline-styles-band">
        <OutlineStyles
          section={section}
          flowerName={flowerNameBySlug[slug] ?? "Flower"}
          minimalImage={outlineImages?.minimal}
          detailedImage={outlineImages?.detailed}
        />
      </Section>
    );
  }

  const isTipsSection = /tips/i.test(section.title) && !section.cards;
  if (isTipsSection) {
    const flowerName = flowerNameBySlug[slug];
    const highlightWord =
      flowerName && section.title.toLowerCase().includes(flowerName.toLowerCase())
        ? flowerName
        : section.title.toLowerCase().includes("flower")
          ? "Flower"
          : section.title.split(" ")[0];
    return (
      <Section className="drawing-tips-band">
        <DrawingTips
          id={section.id}
          title={section.title}
          highlightWord={highlightWord}
          illustrationSrc={colouredFlowerImage(slug)}
          illustrationAlt={`coloured ${flowerName?.toLowerCase() ?? "flower"} flower drawing`}
          intro={[...(section.intro ?? []), ...(section.paragraphs ?? [])]}
          tips={section.checklist ?? section.bullets ?? []}
          closing={
            section.closing
              ? Array.isArray(section.closing)
                ? section.closing
                : [section.closing]
              : []
          }
          storageKey={`${slug}:${section.id}`}
        />
      </Section>
    );
  }

  return (
    <Section id={section.id} tone={tone}>
      <div className="mx-auto max-w-[760px] prose-exact">
        {section.checklist ? (
          <div className="surface-card surface-card--yellow border border-yellow p-6 sm:p-8">
            <h2 className="heading-section toc-target">{section.title}</h2>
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
            <ul className="checklist">
              {section.checklist.map((item) => (
                <li key={item}>
                  <ProseText text={item} />
                </li>
              ))}
            </ul>
            {renderClosing(section.closing)}
          </div>
        ) : (
          <>
            <h2 className="heading-section toc-target">{section.title}</h2>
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
              <ProseList items={section.bullets} ordered={section.ordered} />
            ) : null}
            {section.cards ? (
              <div className="mt-6 space-y-4">
                {section.cards.map((card, cardIndex) => (
                  <div
                    key={card.id}
                    id={card.id}
                    className={`surface-card toc-target p-5 ${cardTone(cardIndex)}`}
                  >
                    <h3 className="heading-card">{card.title}</h3>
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
                ))}
              </div>
            ) : null}
            {renderClosing(section.closing)}
          </>
        )}
      </div>
    </Section>
  );
}

export function TutorialArticle({
  meta,
  body,
  previous,
  next,
  related,
  drawAlong = null,
}: TutorialArticleProps) {
  const affiliate = productsForTutorial(meta.slug);
  const midStepIndex = Math.ceil(body.steps.items.length / 2);
  const cleanOutlineStep =
    body.steps.items.find((step) => /clean.*outline/i.test(step.title)) ??
    body.steps.items[body.steps.items.length - 2];
  const outlineImages = {
    minimal: cleanOutlineStep?.image,
    detailed: body.steps.items[body.steps.items.length - 1]?.image,
  };

  const renderStep = (
    step: (typeof body.steps.items)[number],
    index: number,
  ) => (
    <article
      key={step.title}
      className={`surface-card overflow-hidden lg:grid lg:grid-cols-[0.95fr_1.05fr] ${stepCardTones[index % stepCardTones.length]}`}
    >
      {step.image ? (
        <div className="border-b border-border bg-white p-4 lg:border-b-0 lg:border-r">
          <Image
            src={step.image.src}
            alt={step.image.alt}
            title={
              step.image.title ??
              (index === body.steps.items.length - 1
                ? meta.featuredImageTitle
                : undefined)
            }
            width={step.image.width}
            height={step.image.height}
            className="h-auto w-full rounded-xl object-contain"
            sizes="(max-width: 1024px) 100vw, 520px"
          />
        </div>
      ) : null}
      <div className="prose-exact p-6">
        <div className="mb-3 flex items-start gap-3">
          <span
            className={`step-badge ${stepBadgeTones[index % stepBadgeTones.length]}`}
          >
            {index + 1}
          </span>
          <h3 className="heading-card">{step.title}</h3>
        </div>
        {step.paragraphs.map((paragraph) => (
          <p key={paragraph}>
            <ProseText text={paragraph} />
          </p>
        ))}
        {step.bullets ? (
          <ProseList items={step.bullets} ordered={step.ordered} />
        ) : null}
        {step.closing ? (
          <p>
            <ProseText text={step.closing} />
          </p>
        ) : null}
      </div>
    </article>
  );

  return (
    <>
      <Section tone="paper">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Drawing Tutorials", href: "/flower-drawing/" },
            { label: meta.title },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="prose-exact max-w-[760px]">
            <h1 className="heading-display">{meta.title}</h1>
            <PencilStroke className="mt-2 mb-4" color="#F38C7A" />
            <p className="mb-4">
              <span className="meta-badge meta-badge--coral !min-h-9 !px-4 !text-sm">
                🌸 {meta.stepCount} Easy Steps · {meta.difficulty} · {meta.estimatedTime}
              </span>
            </p>
            {body.intro.map((paragraph) => (
              <p key={paragraph}>
                <ProseText text={paragraph} />
              </p>
            ))}
          </div>
          <div className="relative">
            <div className="decoration-hide-mobile pointer-events-none absolute -right-2 -top-3 z-10">
              <PaperTape rotate={10} />
            </div>
            <div className="surface-card overflow-hidden p-4 shadow-[var(--shadow-feature)]">
              <Image
                src={meta.featuredImage}
                alt={meta.featuredImageAlt}
                title={meta.featuredImageTitle}
                width={1448}
                height={1086}
                className="h-auto w-full rounded-xl object-contain"
                sizes="(max-width: 1024px) 100vw, 520px"
                priority
              />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <StepPlayer
            slug={meta.slug}
            steps={body.steps.items}
            worksheetPrintHref={
              meta.worksheetPDF || meta.worksheetImage
                ? worksheetPrintPath(meta.slug)
                : null
            }
          />
        </div>

        {drawAlong ? (
          <div className="mx-auto mt-8 max-w-[860px]">
            <DrawAlongLauncher tutorial={drawAlong} />
          </div>
        ) : null}

        <div className="mx-auto mt-10 max-w-[860px]">
          <TableOfContents items={body.toc} defaultOpen={false} />
        </div>
      </Section>

      {body.preInfoSections?.map((section, index) => (
        <ProseSectionBlock key={section.id} section={section} index={index} slug={meta.slug} outlineImages={outlineImages} />
      ))}

      <Section id={body.info.id} tone="paper">
        <h2 className="heading-section toc-target">{body.info.title}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {body.info.items.map((item, index) => (
            <div
              key={item.label}
              className={`surface-card p-4 ${infoCardTones[index % infoCardTones.length]}`}
            >
              <p className="text-sm text-muted">{item.label}</p>
              <p className="mt-1 font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
        {body.info.closing ? (
          <p className="prose-exact mt-6 max-w-[760px]">
            <ProseText text={body.info.closing} />
          </p>
        ) : null}
      </Section>

      {body.materials ? (
        <Section id={body.materials.id} tone="mint">
          <div className="mx-auto max-w-[760px] prose-exact">
            <h2 className="heading-section toc-target">{body.materials.title}</h2>
            <p>
              <ProseText text={body.materials.note} />
            </p>
            <ul>
              {body.materials.items.map((item) => {
                const product = productForMaterial(item, affiliate.shownIds);
                return (
                  <li key={item}>
                    <ProseText text={item} />
                    {product ? (
                      <a
                        href={affiliateUrl(product.asin)}
                        target="_blank"
                        rel="sponsored nofollow noopener"
                        aria-label={`Buy ${product.name} on Amazon`}
                        className="ml-2 inline-block whitespace-nowrap rounded-full bg-ink px-3 py-1 align-middle text-xs font-bold text-white no-underline"
                      >
                        Get it on Amazon
                      </a>
                    ) : null}
                  </li>
                );
              })}
            </ul>
            <p className="text-sm text-muted">
              As an Amazon Associate, FlowerDrawings.org earns from qualifying
              purchases made through these links, at no extra cost to you.
            </p>
            {body.materials.extra ? (
              <p>
                <ProseText text={body.materials.extra} />
              </p>
            ) : null}
          </div>
        </Section>
      ) : null}

      <AffiliateProducts
        products={affiliate.top}
        heading="Drawing Supplies for This Tutorial"
        intro="Art supplies that work well for sketching, colouring and shading this flower."
        tone="yellow"
      />

      {body.preStepSections?.map((section, index) => (
        <ProseSectionBlock key={section.id} section={section} index={index} slug={meta.slug} outlineImages={outlineImages} />
      ))}

      <Section id={body.steps.id}>
        <div className="mx-auto mb-8 max-w-[760px]">
          <h2 className="heading-section toc-target">{body.steps.title}</h2>
          {body.steps.intro.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted">
              <ProseText text={paragraph} />
            </p>
          ))}
        </div>

        <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <div className="space-y-10">
              {body.steps.items
                .slice(0, midStepIndex)
                .map((step, index) => renderStep(step, index))}
            </div>

            <div className="mt-10">
              <AffiliateProducts
                products={affiliate.midStep}
                heading="Make Your Flower Pop With Colour"
                intro="Halfway there — colours and kits for shading petals, leaves and stems."
                variant="mid"
              />
            </div>

            <div className="mt-10 space-y-10">
              {body.steps.items
                .slice(midStepIndex)
                .map((step, index) => renderStep(step, midStepIndex + index))}
            </div>
          </div>

          <aside
            className="xl:sticky xl:top-24"
            aria-label="Recommended drawing supplies"
          >
            <AffiliateProducts
              products={affiliate.sidebar}
              heading="Drawing Supplies We Recommend"
              variant="sidebar"
            />
          </aside>
        </div>
      </Section>

      {body.sections.map((section, index) => (
        <ProseSectionBlock key={section.id} section={section} index={index} slug={meta.slug} outlineImages={outlineImages} />
      ))}

      <AffiliateProducts
        products={affiliate.afterSteps}
        heading="More Drawing Supplies to Explore"
        intro="A few more pencils, colours and sketchbooks for your next flower drawing."
        tone="mint"
      />

      {body.worksheet && meta.worksheetImage && meta.worksheetPDF ? (
        <Section id={body.worksheet.id} tone="sky">
          <div className="feature-frame grid gap-10 overflow-hidden bg-gradient-to-br from-mint-light/55 via-white to-sky-light/70 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="decoration-hide-mobile pointer-events-none absolute -left-2 -top-3 z-10">
                <PaperTape rotate={-10} />
              </div>
              <div className="image-frame overflow-hidden p-3 shadow-[var(--shadow-feature)]">
                <Image
                  src={meta.worksheetImage}
                  alt={body.worksheet.imageAlt}
                  title={body.worksheet.imageTitle}
                  width={body.worksheet.imageWidth}
                  height={body.worksheet.imageHeight}
                  className="mx-auto h-auto w-full"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
              </div>
            </div>
            <div className="prose-exact">
              <h2 className="heading-section toc-target">{body.worksheet.title}</h2>
              {body.worksheet.intro.map((paragraph) => (
                <p key={paragraph}>
                  <ProseText text={paragraph} />
                </p>
              ))}
              {body.worksheet.includes.length > 0 ? (
                <ul>
                  {body.worksheet.includes.map((item) => (
                    <li key={item}>
                      <ProseText text={item} />
                    </li>
                  ))}
                </ul>
              ) : null}
              {body.worksheet.closing.map((paragraph) => (
                <p key={paragraph}>
                  <ProseText text={paragraph} />
                </p>
              ))}
              <WorksheetActions slug={meta.slug} className="mt-6">
                <ButtonLink href="/worksheets/" variant="sky">
                  Browse Drawing Worksheets
                </ButtonLink>
              </WorksheetActions>
            </div>
          </div>
        </Section>
      ) : null}

      {meta.faqs.length > 0 ? (
        <Section id={body.faqId} tone="lavender">
          <div className="mx-auto mb-8 max-w-[760px]">
            <h2 className="heading-section toc-target">{body.faqTitle}</h2>
          </div>
          <div className="mx-auto max-w-[860px]">
            <FaqAccordion items={meta.faqs} idPrefix={`${meta.slug}-faq`} />
          </div>
        </Section>
      ) : null}

      <Section id={body.cta.id} tone="paper">
        <div className="surface-card mx-auto max-w-[860px] overflow-hidden border border-border bg-ink px-6 py-10 text-center text-paper shadow-[var(--shadow-feature)] sm:px-10">
          <div
            aria-hidden="true"
            className="mb-5 h-1.5 rounded-full bg-gradient-to-r from-coral via-yellow to-mint"
          />
          <h2 className="heading-section toc-target text-paper">{body.cta.title}</h2>
          {body.cta.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mx-auto mt-4 max-w-[640px] text-white/75">
              <ProseText text={paragraph} />
            </p>
          ))}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/flower-drawing/">Start Drawing</ButtonLink>
            {meta.worksheetImage || meta.worksheetPDF ? (
              <ButtonLink href={worksheetDownloadPath(meta.slug)} variant="download" download>
                Download Worksheet
              </ButtonLink>
            ) : (
              <ButtonLink href="/worksheets/" variant="sky">
                View Practice Worksheets
              </ButtonLink>
            )}
          </div>
        </div>

        {related.length > 0 ? (
          <div className="mx-auto mt-12 max-w-[1240px]">
            <h2 className="heading-section text-center">Related Tutorials</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {related.slice(0, 3).map((tutorial) => (
                <TutorialCard key={tutorial.slug} tutorial={tutorial} />
              ))}
            </div>
          </div>
        ) : null}

        <nav
          aria-label="Tutorial sequence"
          className="mx-auto mt-10 flex max-w-[860px] flex-col gap-3 sm:flex-row sm:justify-between"
        >
          {previous ? (
            <Link
              href={`/flower-drawing/${previous.slug}/`}
              className="btn btn-sky justify-start"
            >
              Previous: {previous.focusKeyword}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/flower-drawing/${next.slug}/`} className="btn btn-coral justify-end">
              Next: {next.focusKeyword}
            </Link>
          ) : (
            <Link href="/flower-drawing/" className="btn btn-coral justify-end">
              View All Flower Tutorials
            </Link>
          )}
        </nav>

        <div id="flower-drawing-tool-root" hidden />
      </Section>
    </>
  );
}
