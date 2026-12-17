import Image from "next/image";
import { Section } from "@/components/ui/Section";
import {
  affiliateUrl,
  type AffiliateProduct,
} from "@/lib/affiliate-products";

type AffiliateProductsProps = {
  products: AffiliateProduct[];
  heading: string;
  intro?: string;
  id?: string;
  tone?: "default" | "paper" | "surface" | "sky" | "mint" | "lavender" | "yellow";
};

const cardTones = [
  "surface-card--sky",
  "surface-card--yellow",
  "surface-card--coral",
  "surface-card--mint",
  "surface-card--lavender",
  "surface-card--peach",
] as const;

export function AffiliateProducts({
  products,
  heading,
  intro,
  id,
  tone = "paper",
}: AffiliateProductsProps) {
  return (
    <Section id={id} tone={tone}>
      <div className="mx-auto mb-8 max-w-[760px] text-center">
        <p className="eyebrow">Shop This</p>
        <h2 className="heading-section toc-target mt-2">{heading}</h2>
        {intro ? <p className="mt-4 text-muted">{intro}</p> : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <article
            key={product.id}
            className={`surface-card surface-card--hover flex h-full flex-col overflow-hidden ${cardTones[index % cardTones.length]}`}
          >
            <a
              href={affiliateUrl(product.asin)}
              target="_blank"
              rel="sponsored nofollow noopener"
              aria-label={`Shop ${product.name} on Amazon`}
              className="block border-b border-border bg-white p-4"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={400}
                height={400}
                loading="lazy"
                className="mx-auto aspect-square h-auto w-full max-w-[280px] object-contain"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
              />
            </a>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <h3 className="heading-card">{product.name}</h3>
              <p className="text-muted">{product.benefit}</p>
              {product.price || product.rating ? (
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  {product.price ? (
                    <span className="font-semibold">Approx. {product.price}</span>
                  ) : null}
                  {product.rating ? (
                    <span className="text-muted">★ {product.rating}</span>
                  ) : null}
                </p>
              ) : null}
              <a
                href={affiliateUrl(product.asin)}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="btn btn-primary mt-auto self-start"
              >
                Shop Now
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="mx-auto mt-6 max-w-[760px] text-center text-sm text-muted">
        As an Amazon Associate, FlowerDrawings.org earns from qualifying purchases.
        Prices change on Amazon, so check the current price there. Buying through
        these links supports our free tutorials at no extra cost to you.
      </p>
    </Section>
  );
}
