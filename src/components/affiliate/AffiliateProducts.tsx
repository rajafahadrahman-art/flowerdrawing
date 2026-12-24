import { ProductCard } from "@/components/affiliate/ProductCard";
import { ShopThisSlider } from "@/components/affiliate/ShopThisSlider";
import { Section } from "@/components/ui/Section";
import type { AffiliateProduct } from "@/lib/affiliate-products";

type AffiliateProductsProps = {
  products: AffiliateProduct[];
  heading: string;
  intro?: string;
  id?: string;
  tone?: "default" | "paper" | "surface" | "sky" | "mint" | "lavender" | "yellow";
  /**
   * section: full-width Shop This slider (homepage / tutorial top + footer)
   * mid: Shop This slider inside a content column (mid-steps)
   * sidebar: compact stacked cards for a sticky sidebar rail
   */
  variant?: "section" | "mid" | "sidebar";
};

function Disclosure({ compact = false }: { compact?: boolean }) {
  return (
    <p
      className={`text-sm text-muted ${
        compact
          ? "mt-4 text-center"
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

function BasketIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 10h14l-1.6 8.2a2 2 0 0 1-2 1.6H8.6a2 2 0 0 1-2-1.6L5 10Z" />
      <path d="M8.5 10 12 4l3.5 6M9.5 13.5v3M12 13.5v3M14.5 13.5v3" />
    </svg>
  );
}

const underlinePhrases = [
  "Drawing Supplies",
  "Flower Pop",
  "Drawing Kits",
  "Supplies",
] as const;

/** Heading with the key phrase green-underlined, as in the Design B mockup. */
function ShopHeading({ heading }: { heading: string }) {
  const phrase = underlinePhrases.find((candidate) =>
    heading.toLowerCase().includes(candidate.toLowerCase()),
  );
  if (!phrase) return <>{heading}</>;
  const index = heading.toLowerCase().indexOf(phrase.toLowerCase());
  return (
    <>
      {heading.slice(0, index)}
      <span className="shop-heading__underline">
        {heading.slice(index, index + phrase.length)}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 9"
          preserveAspectRatio="none"
          className="shop-heading__stroke"
        >
          <path
            d="M2 6.5C28 2.5 68 2 98 5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {heading.slice(index + phrase.length)}
    </>
  );
}

/** Centred SHOP THIS pill + heading + intro (Design B "My Art Basket"). */
function ShopHeader({
  heading,
  intro,
}: {
  heading: string;
  intro?: string;
}) {
  return (
    <div className="shop-header">
      <p className="shop-header__pill">
        <BasketIcon className="shop-header__pill-icon" />
        Shop This
        <span className="shop-header__sparkle" aria-hidden="true">
          ✦
        </span>
      </p>
      <h2 className="heading-section toc-target shop-header__title">
        <ShopHeading heading={heading} />
      </h2>
      {intro ? <p className="shop-header__intro">{intro}</p> : null}
    </div>
  );
}

export function AffiliateProducts({
  products,
  heading,
  intro,
  id,
  variant = "section",
}: AffiliateProductsProps) {
  if (variant === "sidebar") {
    return (
      <div className="shop-sidebar" aria-label={heading}>
        <ShopHeader heading={heading} intro={intro} />
        <div className="mt-5 grid gap-4">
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
      <div className="shop-mid" aria-label={heading}>
        <ShopHeader heading={heading} intro={intro} />
        <div className="mt-5">
          <ShopThisSlider products={products} variant="mid" />
        </div>
        <Disclosure />
      </div>
    );
  }

  return (
    <Section id={id} className="shop-band">
      <ShopHeader heading={heading} intro={intro} />
      <div className="mt-6">
        <ShopThisSlider products={products} variant="section" />
      </div>
      <Disclosure />
    </Section>
  );
}
