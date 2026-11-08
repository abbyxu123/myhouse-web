import Image from "next/image";

import type { MediaItem } from "@/content/media";

export function MediaGallery({ items }: Readonly<{ items: readonly MediaItem[] }>) {
  return (
    <section className="media-gallery section-shell" aria-label="项目概念视觉">
      {items.map((item, index) => (
        <figure key={item.src}>
          <span>0{index + 1}</span>
          <Image src={item.src} width={1000} height={760} alt={item.alt} />
          <figcaption>{item.alt}</figcaption>
        </figure>
      ))}
    </section>
  );
}
