"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/flower-drawing/", label: "Tutorials", icon: "✏️" },
  { href: "/worksheets/", label: "Worksheets", icon: "🖨️" },
  { href: "/tools/draw-along/", label: "Draw Along", icon: "🎨" },
] as const;

/** Thumb-friendly bottom navigation on small screens only. */
export function MobileBottomNav() {
  const pathname = usePathname() ?? "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isActive(item.href) ? "page" : undefined}
          className={`mobile-bottom-nav__item ${isActive(item.href) ? "mobile-bottom-nav__item--active" : ""}`}
        >
          <span aria-hidden="true" className="mobile-bottom-nav__icon">
            {item.icon}
          </span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
