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
