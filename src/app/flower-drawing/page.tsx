import type { Metadata } from "next";
import { AffiliateProducts } from "@/components/affiliate/AffiliateProducts";
import { TutorialCard } from "@/components/tutorials/TutorialCard";
import { Breadcrumbs } from "@/components/tutorials/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { buildWebPageJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import {
  HOME_SHOP_POPULAR,
  HOME_SHOP_SIDEBAR,
} from "@/lib/affiliate-products";
import { getAllTutorials } from "@/lib/tutorials/get-tutorials";

const title = "Easy Flower Drawing Tutorials";
const description =
  "Browse easy flower drawing tutorials with step-by-step guidance, beginner tips, and printable worksheets.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/flower-drawing/",
  },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/flower-drawing/`,
  },
};

export default async function FlowerDrawingArchivePage() {
  const tutorials = await getAllTutorials();

  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          name: title,
          description,
          url: `${siteConfig.url}/flower-drawing/`,
        })}
      />
      <Section tone="paper">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Drawing Tutorials" },
          ]}
        />
        <div className="mx-auto mb-10 max-w-[760px]">
          <h1 className="heading-display heading-accent">Easy Flower Drawing Tutorials</h1>
          <p className="mt-4 lead">
            Browse our growing collection of individual flower tutorials. Each post focuses on one
            flower and includes a finished reference, visual drawing steps, simple instructions,
            practice tips, and a printable worksheet where available.
          </p>
        </div>

        <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            {tutorials.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {tutorials.map((tutorial) => (
                  <TutorialCard key={tutorial.slug} tutorial={tutorial} />
                ))}
              </div>
            ) : (
              <p className="text-muted">No tutorials published yet.</p>
            )}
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
        products={HOME_SHOP_POPULAR}
        heading="Shop Flower Drawing Supplies"
        intro="Pencils, colours, sketchbooks and kits that pair well with these flower tutorials."
        tone="yellow"
      />
    </>
  );
}
