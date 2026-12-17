import Image from "next/image";
import {
  affiliateUrl,
  type AffiliateProduct,
} from "@/lib/affiliate-products";

const cardTones = [
  "surface-card--sky",
  "surface-card--yellow",
  "surface-card--coral",
  "surface-card--mint",
  "surface-card--lavender",
  "surface-card--peach",
] as const;

export function ProductCard({
  product,
  index,
  compact = false,
  slider = false,
}: {
  product: AffiliateProduct;
  index: number;
  compact?: boolean;
  slider?: boolean;
}) {
  return (
    <article
      className={`surface-card surface-card--hover flex h-full flex-col overflow-hidden ${
        compact || slider ? "bg-white" : cardTones[index % cardTones.length]
      } ${slider ? "text-center" : ""}`}
    >
      {product.image ? (
        <a
          href={affiliateUrl(product.asin)}
          target="_blank"
          rel="sponsored nofollow noopener"
          aria-label={`Shop ${product.name} on Amazon`}
          className={`block bg-white ${slider ? "p-3" : "border-b border-border p-4"}`}
        >
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            loading="lazy"
            className={`mx-auto aspect-square h-auto w-full object-contain ${
              slider
                ? "max-w-[210px]"
                : compact
                  ? "max-w-[200px]"
                  : "max-w-[280px]"
            }`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
          />
        </a>
      ) : null}
      <div
        className={`flex flex-1 flex-col gap-2.5 ${
          slider ? "items-center p-4 pt-1" : compact ? "p-4" : "p-5"
        }`}
      >
        <h3 className={slider ? "text-base font-semibold leading-snug" : "heading-card"}>
          {product.name}
        </h3>
        {!compact && !slider ? <p className="text-muted">{product.benefit}</p> : null}
        {product.price || product.rating ? (
          <p
            className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${
              slider ? "justify-center" : ""
            }`}
          >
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
          className={`btn btn-primary mt-auto ${
            slider
              ? "self-center rounded-full px-8 py-2.5 text-sm font-bold uppercase tracking-[0.08em]"
              : "self-start"
          }`}
        >
          {slider ? "Shop" : "Shop Now"}
        </a>
      </div>
    </article>
  );
}
