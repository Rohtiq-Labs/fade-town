"use client";

import { useEffect, useRef } from "react";

type GalleryVideoProps = {
  src: string;
  alt: string;
};

export const GalleryVideo = ({ src, alt }: GalleryVideoProps) => {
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
  }, [src]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label={alt}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
};
