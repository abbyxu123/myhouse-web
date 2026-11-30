import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";
import { MobileMenu } from "@/components/mobile-menu";

const navigationItems = [
  { href: "/#capabilities", label: "Capabilities / 能力" },
  { href: "/#selected-work", label: "Work / 项目" },
  { href: "/about", label: "About / 公司" },
  { href: "/contact", label: "Contact / 联系" },
] as const;

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>
      <header className="site-header">
        <BrandMark />
        <nav className="desktop-navigation" aria-label="主导航">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <MobileMenu items={navigationItems} />
      </header>
    </>
  );
}
