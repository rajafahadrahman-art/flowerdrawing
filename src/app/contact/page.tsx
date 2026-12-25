import Image from "next/image";
import type { Metadata } from "next";
import { AffiliateProducts } from "@/components/affiliate/AffiliateProducts";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ImportantPageNav } from "@/components/ui/ImportantPageNav";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { HOME_SHOP_POPULAR } from "@/lib/affiliate-products";
import { buildWebPageJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const title = "Contact FlowerDrawings.org";
const description =
  "Contact FlowerDrawings.org for questions about flower drawing tutorials and printable practice worksheets.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact/" },
  openGraph: {
    title,
    description,
    url: `${siteConfig.url}/contact/`,
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageJsonLd({
          name: title,
          description,
          url: `${siteConfig.url}/contact/`,
        })}
      />
      <Section tone="sky">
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
            <h1 className="heading-display heading-accent relative">Contact FlowerDrawings.org</h1>
            <div className="prose-exact mt-6">
              <p>
                If you have a question about FlowerDrawings.org tutorials or printable worksheets,
                you can reach out using the contact button below.
              </p>
              <p>
                Parents, guardians, and teachers are encouraged to make contact on behalf of
                children. Please do not ask children to share personal information in order to use
                this website.
              </p>
            </div>
            <div className="mt-6">
              <ButtonLink href={`mailto:${siteConfig.email}`} variant="coral" icon="arrow">
                Contact AlexArts
              </ButtonLink>
            </div>
            <ImportantPageNav includeContact={false} />
          </div>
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
