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
  /**
   * section: full-width Shop This section (homepage / tutorial top + footer)
   * mid: Shop This block inside a content column (mid-steps)
   * sidebar: compact stacked cards for a sticky sidebar rail
   */
  variant?: "section" | "mid" | "sidebar";
};

const cardTones = [
  "surface-card--sky",
  "surface-card--yellow",
  "surface-card--coral",
  "surface-card--mint",
  "surface-card--lavender",
  "surface-card--peach",
] as const;

function ProductCard({
  product,
  index,
  compact = false,
}: {
  product: AffiliateProduct;
  index: number;
  compact?: boolean;
}) {
  return (
    <article
      className={`surface-card surface-card--hover flex h-full flex-col overflow-hidden ${
        compact ? "bg-white" : cardTones[index % cardTones.length]
      }`}
    >
      {product.image ? (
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
            className={`mx-auto aspect-square h-auto w-full object-contain ${
              compact ? "max-w-[200px]" : "max-w-[280px]"
            }`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
          />
        </a>
      ) : null}
      <div className={`flex flex-1 flex-col gap-3 ${compact ? "p-4" : "p-5"}`}>
        <h3 className="heading-card">{product.name}</h3>
        {!compact ? <p className="text-muted">{product.benefit}</p> : null}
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
  );
}

function Disclosure({ compact = false }: { compact?: boolean }) {
  return (
    <p
      className={`text-sm text-muted ${
        compact
          ? "mt-4"
          : "mx-auto mt-6 max-w-[760px] text-center"
      }`}
    >
      As an Amazon Associate, FlowerDrawings.org earns from qualifying purchases.
      Prices change on Amazon, so check the current price there.
      {compact
        ? ""
        : " Buying through these links supports our free tutorials at no extra cost to you."}
    </p>
  );
}

export function AffiliateProducts({
  products,
  heading,
  intro,
  id,
  tone = "paper",
  variant = "section",
}: AffiliateProductsProps) {
  if (variant === "sidebar") {
    return (
      <div
        className="surface-card surface-card--yellow p-5"
        aria-label={heading}
      >
        <p className="eyebrow">Shop This</p>
        <h2 className="heading-card mt-2">{heading}</h2>
        <div className="mt-4 grid gap-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} compact />
          ))}
        </div>
        <Disclosure compact />
      </div>
    );
  }

  if (variant === "mid") {
    return (
      <div aria-label={heading}>
        <p className="eyebrow">Shop This</p>
        <h2 className="heading-section mt-2">{heading}</h2>
        {intro ? <p className="mt-3 text-muted">{intro}</p> : null}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        <Disclosure />
      </div>
    );
  }

  return (
    <Section id={id} tone={tone}>
      <div className="mx-auto mb-8 max-w-[760px] text-center">
        <p className="eyebrow">Shop This</p>
        <h2 className="heading-section toc-target mt-2">{heading}</h2>
        {intro ? <p className="mt-4 text-muted">{intro}</p> : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>

      <Disclosure />
    </Section>
  );
}
