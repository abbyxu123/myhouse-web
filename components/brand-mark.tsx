import Image from "next/image";
import Link from "next/link";

import { media } from "@/content/media";
import { siteContent } from "@/content/site";

export function BrandMark() {
  return (
    <Link className="brand-mark" href="/" aria-label="星光引力首页">
      <Image
        className="brand-mark__icon"
        src={media.brandStar.src}
        width={42}
        height={42}
        alt=""
        priority
      />
      <span className="brand-mark__wording">
        <strong>{siteContent.brandName}</strong>
        <small>STARLIGHT GRAVITY</small>
      </span>
    </Link>
  );
}
