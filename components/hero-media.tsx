"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";

import { media } from "@/content/media";

type NavigatorWithConnection = Navigator & {
  connection?: {
    saveData?: boolean;
    addEventListener?: (type: "change", listener: () => void) => void;
    removeEventListener?: (type: "change", listener: () => void) => void;
  };
};

function subscribeToMotionPreferences(onChange: () => void) {
  if (typeof window.matchMedia !== "function") return () => undefined;

  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  const connection = (navigator as NavigatorWithConnection).connection;

  query.addEventListener?.("change", onChange);
  connection?.addEventListener?.("change", onChange);

  return () => {
    query.removeEventListener?.("change", onChange);
    connection?.removeEventListener?.("change", onChange);
  };
}

function getMotionPreference() {
  if (typeof window.matchMedia !== "function") return false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const saveData = (navigator as NavigatorWithConnection).connection?.saveData;
  return !reducedMotion && !saveData;
}

function getServerMotionPreference() {
  return false;
}

export function HeroMedia({
  videoSrc,
  posterSrc,
}: Readonly<{
  videoSrc?: string;
  posterSrc?: string;
}>) {
  const motionAllowed = useSyncExternalStore(
    subscribeToMotionPreferences,
    getMotionPreference,
    getServerMotionPreference,
  );

  return (
    <div className="hero-media" aria-hidden="true">
      {motionAllowed && videoSrc ? (
        <video
          className="hero-media__video"
          data-testid="hero-video"
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          tabIndex={-1}
        />
      ) : null}
      <div className="hero-key-art" data-testid="hero-key-art">
        <div className="hero-key-art__aura" />
        <Image
          className="hero-key-art__jellyfish"
          src={media.brandJellyfish.src}
          width={520}
          height={780}
          alt=""
          priority
        />
        <Image
          className="hero-key-art__ufo"
          src={media.brandUfo.src}
          width={650}
          height={430}
          alt=""
          priority
        />
        <Image
          className="hero-key-art__chip"
          src={media.aiChip.src}
          width={620}
          height={465}
          alt=""
          priority
        />
        <Image
          className="hero-key-art__pedestal"
          src={media.displayPedestal.src}
          width={900}
          height={506}
          alt=""
          priority
        />
        <Image
          className="hero-key-art__ribbon"
          src={media.dataRibbon.src}
          width={1100}
          height={367}
          alt=""
          priority
        />
      </div>
    </div>
  );
}
