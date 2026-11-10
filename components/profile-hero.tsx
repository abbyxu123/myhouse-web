import Image from "next/image";

import { profilePageContent } from "@/content/founder";
import { media } from "@/content/media";

export function ProfileHero() {
  return (
    <header className="profile-hero section-shell">
      <div className="profile-hero__copy">
        <span className="eyebrow">FOUNDER PROFILE</span>
        <h1 aria-label={profilePageContent.title}>
          {profilePageContent.titleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p>{profilePageContent.summary}</p>
        <p className="profile-hero__audience">{profilePageContent.audienceNote}</p>
      </div>
      <div className="profile-hero__visual" aria-hidden="true">
        <span className="profile-hero__orbit" />
        <Image src={media.aiChip.src} width={760} height={570} alt="" priority />
        <small>PUBLIC PORTRAIT PENDING APPROVAL</small>
      </div>
    </header>
  );
}
