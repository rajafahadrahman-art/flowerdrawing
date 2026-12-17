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
        <div className="pl-14 sm:pl-16">
          <p className="eyebrow">Shop This</p>
          <h2 className="heading-section mt-1 text-[1.7rem] leading-tight">{heading}</h2>
          {intro ? <p className="mt-2 text-muted">{intro}</p> : null}
        </div>
        <div className="mt-4">
          <ShopThisSlider products={products} variant="mid" />
        </div>
        <Disclosure />
      </div>
    );
  }

  return (
    <Section id={id} tone={tone}>
      <div className="mb-4 max-w-[760px] pl-14 sm:pl-16">
        <p className="eyebrow">Shop This</p>
        <h2 className="heading-section toc-target mt-1 text-[1.7rem] leading-tight">
          {heading}
        </h2>
        {intro ? <p className="mt-2 text-muted">{intro}</p> : null}
      </div>

      <ShopThisSlider products={products} variant="section" />

      <Disclosure />
    </Section>
  );
}
