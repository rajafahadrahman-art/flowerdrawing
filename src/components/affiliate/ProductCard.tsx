import Image from "next/image";
import {
  affiliateUrl,
  type AffiliateProduct,
} from "@/lib/affiliate-products";

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 4h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h8.9a1.5 1.5 0 0 0 1.5-1.2L21 8H6" />
      <circle cx="10" cy="20.4" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="20.4" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Product card in the "My Art Basket" shop style (Design B): white rounded
 * card, coral approximate-price badge, price pill, rating stars where the
 * data has them, and a full-width coral SHOP button. Product name, price,
 * rating and affiliate link come from the data unchanged.
 */
export function ProductCard({
  product,
  compact = false,
  slider = false,
}: {
  product: AffiliateProduct;
  index: number;
  compact?: boolean;
  slider?: boolean;
}) {
  return (
    <article className="shop-card">
      {product.price ? (
        <span className="shop-card__price-badge" aria-hidden="true">
          <span className="shop-card__price-badge-label">Approx.</span>
          <span className="shop-card__price-badge-value">{product.price}</span>
        </span>
      ) : null}
      {product.image ? (
        <a
          href={affiliateUrl(product.asin)}
          target="_blank"
          rel="sponsored nofollow noopener"
          aria-label={`Shop ${product.name} on Amazon`}
          className="shop-card__image-link"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            loading="lazy"
            className="shop-card__image"
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 320px"
          />
        </a>
      ) : null}
      <div className="shop-card__body">
        <h3 className="heading-card shop-card__name">{product.name}</h3>
        {!compact && !slider ? <p className="text-muted">{product.benefit}</p> : null}
        {product.price ? (
          <p className="shop-card__price-pill">Approx. {product.price}</p>
        ) : null}
        {product.rating ? (
          <p className="shop-card__rating">
            <span className="shop-card__stars" aria-hidden="true">
              ★★★★★
            </span>{" "}
            {product.rating}
          </p>
        ) : null}
        <a
          href={affiliateUrl(product.asin)}
          target="_blank"
          rel="sponsored nofollow noopener"
          aria-label={`Shop ${product.name} on Amazon`}
          className="shop-card__shop"
        >
          Shop
          <CartIcon className="shop-card__cart" />
        </a>
      </div>
    </article>
  );
}
