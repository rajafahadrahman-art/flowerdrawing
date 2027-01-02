import Image from "next/image";
import type { Metadata } from "next";
import { AffiliateProducts } from "@/components/affiliate/AffiliateProducts";
import { ImportantPageNav } from "@/components/ui/ImportantPageNav";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { HOME_SHOP_POPULAR } from "@/lib/affiliate-products";
import { buildWebPageJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const title = "About FlowerDrawings.org | Drawing Tutorials and Worksheets";
const description =
  "Learn about FlowerDrawings.org, beginner-friendly flower drawing tutorials, printable worksheets, and creator AlexArts.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about/" },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/about/`,
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          name: title,
          description,
          url: `${siteConfig.url}/about/`,
        })}
      />
      <Section tone="paper">
        <div className="mx-auto max-w-[760px]">
          <div className="surface-card relative overflow-hidden bg-gradient-to-br from-[#fff0f2] via-white to-[#effaf1] p-6 sm:p-8">
            <Image
              src="/images/home/flower-mascot.svg"
              alt=""
              width={640}
              height={604}
              unoptimized
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-4 w-28 opacity-90 sm:w-36"
            />
            <h1 className="heading-display heading-accent relative">About FlowerDrawings.org</h1>
            <div className="prose-exact mt-6">
              <p>
                FlowerDrawings.org provides beginner-friendly flower drawing tutorials and printable
                practice worksheets. The goal is to make drawing feel clear, creative, and approachable
                for people who are just getting started.
              </p>
              <p>
                The resources are designed for children, school students, parents, teachers, and
                beginner artists. Tutorials focus on simple shapes, step-by-step guidance, and calm
                practice rather than complicated techniques.
              </p>
              <p>
                FlowerDrawings.org is created by AlexArts. The site shares drawing guides and
                worksheets that families, classrooms, and independent learners can use for creative
                practice.
              </p>
            </div>
            <ImportantPageNav />
          </div>
        </div>
      </Section>

      <AffiliateProducts
        products={HOME_SHOP_POPULAR}
        heading="Shop Flower Drawing Supplies"
        intro="Pencils, colours, sketchbooks and kits that pair well with these flower tutorials."
        tone="mint"
      />
    </>
  );
}
