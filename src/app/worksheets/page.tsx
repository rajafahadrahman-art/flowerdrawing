import type { Metadata } from "next";
import { AffiliateProducts } from "@/components/affiliate/AffiliateProducts";
import { Breadcrumbs } from "@/components/tutorials/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { WorksheetCard } from "@/components/worksheets/WorksheetCard";
import {
  HOME_SHOP_MIDDLE,
  HOME_SHOP_SIDEBAR,
} from "@/lib/affiliate-products";
import { siteConfig } from "@/lib/site";
import { getWorksheetCollection } from "@/lib/worksheets/get-worksheets";

const title = "Printable Flower Drawing Worksheets | FlowerDrawings.org";
const description =
  "Browse free printable flower drawing worksheets for rose, tulip, sunflower, hibiscus, and beginner flower drawing practice.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/worksheets/",
  },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/worksheets/`,
    type: "website",
    images: [
      {
        url: "/downloads/flower-drawing-worksheet.webp",
        width: 1055,
        height: 1491,
        alt: "flower drawing worksheets",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/downloads/flower-drawing-worksheet.webp"],
  },
};

export default async function WorksheetsPage() {
  const worksheets = await getWorksheetCollection();
  const pageUrl = `${siteConfig.url}/worksheets/`;

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: pageUrl,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: worksheets.map((worksheet, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: worksheet.title,
        url: worksheet.tutorialHref
          ? worksheet.tutorialHref.startsWith("http")
            ? worksheet.tutorialHref
            : `${siteConfig.url}${worksheet.tutorialHref === "/#worksheets" ? "/" : worksheet.tutorialHref}`
          : pageUrl,
      })),
    },
  };

  return (
    <>
      <JsonLd data={collectionJsonLd} />
      <Section tone="paper">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Worksheets" },
          ]}
        />
        <div className="mx-auto max-w-[760px] text-center">
          <h1 className="heading-display">
            Printable Flower Drawing <span className="heading-accent">Worksheets</span>
          </h1>
          <p className="mt-4">
            <span className="meta-badge meta-badge--coral !min-h-9 !px-4 !text-sm">
              🌸 {worksheets.length} Worksheets
            </span>
          </p>
          <p className="lead mt-4">
            Download free printable worksheets for beginner flower drawing practice. Each page
            includes a clear reference and space to redraw rose, tulip, sunflower, hibiscus, and
            simple flower shapes.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="grid min-w-0 gap-8 sm:grid-cols-2">
            {worksheets.map((worksheet) => (
              <WorksheetCard key={worksheet.id} worksheet={worksheet} />
            ))}
          </div>
          <aside
            className="xl:sticky xl:top-24"
            aria-label="Recommended drawing kits"
          >
            <AffiliateProducts
              products={HOME_SHOP_SIDEBAR}
              heading="Drawing Kits We Recommend"
              variant="sidebar"
            />
          </aside>
        </div>
      </Section>

      <AffiliateProducts
        products={HOME_SHOP_MIDDLE}
        heading="Shop Worksheet Drawing Supplies"
        intro="Markers, crayons, workbooks and a light pad for tracing your practice worksheets."
        tone="mint"
      />
    </>
  );
}
