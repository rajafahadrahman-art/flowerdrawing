"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ProductCard } from "@/components/affiliate/ProductCard";
import type { AffiliateProduct } from "@/lib/affiliate-products";

type ShopThisSliderProps = {
  products: AffiliateProduct[];
  /** section: 3 cards per view on desktop. mid: 2 per view in a content column. */
  variant?: "section" | "mid";
};

/**
 * Manual Shop This slider, like drawinging.com: previous/next arrows,
 * scroll-snap track (swipeable), and dots below. No autoplay.
 */
export function ShopThisSlider({
  products,
  variant = "section",
}: ShopThisSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [page, setPage] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const pages = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth));
    setPageCount(pages);
    setPage(
      Math.min(pages - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))),
    );
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scrollToPage = (target: number) => {
    const el = trackRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollTo({
      left: target * el.clientWidth,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const cardBasis =
    variant === "mid"
      ? "flex-[0_0_82%] sm:flex-[0_0_calc((100%-1.5rem)/2)]"
      : "flex-[0_0_82%] sm:flex-[0_0_calc((100%-1.5rem)/2)] lg:flex-[0_0_calc((100%-3rem)/3)]";

  const arrowClass =
    "absolute top-[38%] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white text-ink shadow-[var(--shadow-card)] transition hover:-translate-y-[calc(50%+2px)] hover:shadow-[var(--shadow-card-hover)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:-translate-y-1/2";

  return (
    <div className="relative min-w-0">
      <button
        type="button"
        aria-label="Previous products"
        aria-controls={trackId}
        disabled={page <= 0}
        onClick={() => scrollToPage(page - 1)}
        className={`${arrowClass} left-1 sm:left-2`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m14.5 5.5-6 6.5 6 6.5" />
        </svg>
      </button>

      <div
        ref={trackRef}
        id={trackId}
        onScroll={() => requestAnimationFrame(update)}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product, index) => (
          <div
            key={product.id}
            className={`min-w-0 shrink-0 snap-start ${cardBasis}`}
          >
            <ProductCard product={product} index={index} />
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Next products"
        aria-controls={trackId}
        disabled={page >= pageCount - 1}
        onClick={() => scrollToPage(page + 1)}
        className={`${arrowClass} right-1 sm:right-2`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9.5 5.5 6 6.5-6 6.5" />
        </svg>
      </button>

      {pageCount > 1 ? (
        <div
          className="mt-1 flex items-center justify-center gap-2"
          aria-label="Product slider pages"
        >
          {Array.from({ length: pageCount }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to product page ${index + 1}`}
              aria-current={index === page ? "true" : undefined}
              onClick={() => scrollToPage(index)}
              className="flex h-6 w-6 items-center justify-center rounded-full"
            >
              <span
                aria-hidden="true"
                className={`block rounded-full transition-all ${
                  index === page
                    ? "h-2.5 w-6 bg-coral"
                    : "h-2.5 w-2.5 bg-border hover:bg-muted"
                }`}
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
