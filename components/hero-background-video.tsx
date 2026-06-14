"use client";

import { useEffect, useRef } from "react";
import { HERO_VIDEO_SRC } from "@/data/site-data";

export const HeroBackgroundVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    const playWhenReady = () => {
      void video.play().catch(() => {});
    };

    video.load();
    video.addEventListener("canplay", playWhenReady);

    if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
      playWhenReady();
    }

    return () => {
      video.removeEventListener("canplay", playWhenReady);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="hero-bg"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    >
      <source src={HERO_VIDEO_SRC} type="video/mp4" />
    </video>
  );
};
