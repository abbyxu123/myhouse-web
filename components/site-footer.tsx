import Link from "next/link";

import { siteContent } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <strong>{siteContent.brandName}</strong>
        <p>{siteContent.legalName}</p>
      </div>
      <nav aria-label="页脚导航">
        <Link href="/projects">Work / 项目</Link>
        <Link href="/about">About / 公司</Link>
        <Link href="/contact">Contact / 联系</Link>
      </nav>
      <small>© 2026 Starlight Gravity. All rights reserved.</small>
    </footer>
  );
}
