"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ProductCard } from "@/components/affiliate/ProductCard";
import type { AffiliateProduct } from "@/lib/affiliate-products";

type ShopThisSliderProps = {
  products: AffiliateProduct[];
  /** section: 3 cards per view on desktop. mid: 2 per view in a content column. */
  variant?: "section" | "mid";
};

/**
 * "My Art Basket" Shop This carousel (Design B): woven basket strip with a
 * basket-of-brushes panel and hanging tag on the left, swipeable product
 * cards, white circle arrows at the sides. No autoplay, no dots.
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
      ? "flex-[0_0_72%] sm:flex-[0_0_calc((100%-1rem)/2)]"
      : "flex-[0_0_72%] sm:flex-[0_0_calc((100%-1rem)/2)] lg:flex-[0_0_calc((100%-2rem)/3)]";

  const arrowClass =
    "shop-basket__arrow flex h-11 w-11 shrink-0 items-center justify-center self-center rounded-full bg-white text-ink shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0";

  return (
    <div className={`shop-basket shop-basket--${variant}`}>
      <div className="shop-basket__panel" aria-hidden="true">
        <Image
          src="/images/home/art-basket.svg"
          alt=""
          width={583}
          height={640}
          unoptimized
          className="shop-basket__illustration"
          sizes="(max-width: 1024px) 150px, 200px"
        />
        <span className="shop-basket__tag">
          My Art
          <br />
          Basket
          <span className="shop-basket__tag-heart">♥</span>
        </span>
      </div>

      <div className="shop-basket__carousel">
        <button
          type="button"
          aria-label="Previous products"
          aria-controls={trackId}
          disabled={page <= 0}
          onClick={() => scrollToPage(page - 1)}
          className={arrowClass}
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
          className="shop-basket__track"
        >
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`min-w-0 shrink-0 snap-start ${cardBasis}`}
            >
              <ProductCard product={product} index={index} slider />
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Next products"
          aria-controls={trackId}
          disabled={page >= pageCount - 1}
          onClick={() => scrollToPage(page + 1)}
          className={arrowClass}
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
      </div>

      <span className="shop-basket__weave" aria-hidden="true" />
    </div>
  );
}
