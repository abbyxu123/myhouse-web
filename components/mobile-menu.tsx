"use client";

import Link from "next/link";
import { useState } from "react";

type NavigationItem = {
  href: string;
  label: string;
};

export function MobileMenu({ items }: Readonly<{ items: readonly NavigationItem[] }>) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mobile-menu">
      <button
        className="mobile-menu__toggle"
        type="button"
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? "关闭导航" : "打开导航"}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span />
        <span />
      </button>
      <nav
        className="mobile-menu__panel"
        id="mobile-navigation"
        aria-label="移动端主导航"
        data-open={isOpen}
      >
        {items.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
