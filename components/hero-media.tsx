"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type NavigatorWithConnection = Navigator & {
  connection?: {
    saveData?: boolean;
    addEventListener?: (type: "change", listener: () => void) => void;
    removeEventListener?: (type: "change", listener: () => void) => void;
  };
};

function subscribeToMotionPreferences(onChange: () => void) {
  if (typeof window.matchMedia !== "function") return () => undefined;

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopQuery = window.matchMedia("(min-width: 761px)");
  const connection = (navigator as NavigatorWithConnection).connection;

  motionQuery.addEventListener?.("change", onChange);
  desktopQuery.addEventListener?.("change", onChange);
  connection?.addEventListener?.("change", onChange);

  return () => {
    motionQuery.removeEventListener?.("change", onChange);
    desktopQuery.removeEventListener?.("change", onChange);
    connection?.removeEventListener?.("change", onChange);
  };
}

function getMotionPreference() {
  if (typeof window.matchMedia !== "function") return false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const desktop = window.matchMedia("(min-width: 761px)").matches;
  const saveData = (navigator as NavigatorWithConnection).connection?.saveData;
  return desktop && !reducedMotion && !saveData;
}

export function HeroMedia({
  videoSrc,
  posterSrc,
}: Readonly<{
  videoSrc: string;
  posterSrc: string;
}>) {
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const updateMotionPreference = () => {
      setMotionAllowed(getMotionPreference());
    };

    updateMotionPreference();
    return subscribeToMotionPreferences(updateMotionPreference);
  }, []);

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
