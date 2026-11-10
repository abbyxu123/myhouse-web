import Image from "next/image";
import Link from "next/link";

import { media } from "@/content/media";
import { siteContent } from "@/content/site";

export function FounderTeaser() {
  return (
    <section className="founder-teaser section-shell">
      <div className="founder-teaser__visual" aria-hidden="true">
        <span className="founder-teaser__orbit" />
        <Image src={media.aiChip.src} width={620} height={465} alt="" />
      </div>
      <div className="founder-teaser__copy">
        <span className="eyebrow">COMPANY × FOUNDER</span>
        <h2>一个人的跨界实践，成为一家公司的能力结构</h2>
        <p>{siteContent.founderIntegration}</p>
        <p>
          从创意视觉与品牌语言出发，进一步进入 AI 产品、软件交互与智能硬件，
          关注的不只是概念是否新鲜，也关注它怎样成为真实、完整、可以被使用的产品。
        </p>
        <div className="founder-teaser__actions">
          <Link className="button button--light" href="/profile">
            查看个人主页 <span aria-hidden="true">↗</span>
          </Link>
          <Link className="text-link" href="/about">
            了解公司与创始人 <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
