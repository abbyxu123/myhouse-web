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
        <Link href="/projects">项目</Link>
        <Link href="/about">公司与创始人</Link>
        <Link href="/profile">个人主页</Link>
        <Link href="/contact">联系合作</Link>
      </nav>
      <small>© 2026 Starlight Gravity. All rights reserved.</small>
    </footer>
  );
}
