"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";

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
  videoSrc: string;
  posterSrc: string;
}>) {
  const motionAllowed = useSyncExternalStore(
    subscribeToMotionPreferences,
    getMotionPreference,
    getServerMotionPreference,
  );

  return (
    <div className="hero-media" aria-hidden="true">
      <Image
        className="hero-media__poster"
        data-testid="hero-poster"
        src={posterSrc}
        fill
        sizes="100vw"
        alt=""
        priority
      />
      {motionAllowed ? (
        <video
          className="hero-media__video"
          data-testid="hero-video"
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
        />
      ) : null}
    </div>
  );
}
