import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";
import { MobileMenu } from "@/components/mobile-menu";

const navigationItems = [
  { href: "/", label: "首页" },
  { href: "/capabilities", label: "能力" },
  { href: "/projects", label: "项目" },
  { href: "/about", label: "公司与创始人" },
  { href: "/profile", label: "个人主页" },
  { href: "/contact", label: "联系合作" },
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
