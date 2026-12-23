"use client";

import { useEffect, useRef, useState } from "react";

interface AmbientVideoProps {
  src: string;
  poster: string;
  ariaLabel: string;
  autoPlay?: boolean;
  aspectClass?: string;
  className?: string;
  caption?: string;
  objectClass?: string;
}

export function AmbientVideo({
  src,
  poster,
  ariaLabel,
  autoPlay = true,
  aspectClass = "aspect-video",
  className = "",
  caption,
  objectClass = "object-center",
}: AmbientVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // React ne reflète pas toujours "muted" en attribut DOM : iOS Safari
    // refuse alors l'autoplay. On force les trois propriétés requises.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (autoPlay && !prefersReduced) {
      const tryPlay = () => {
        video.muted = true;
        video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      };
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) tryPlay();
            else video.pause();
          }
        },
        { threshold: 0.35 },
      );
      observer.observe(video);
      return () => observer.disconnect();
    }
  }, [autoPlay]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.muted = true;
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  return (
    <div className={`relative overflow-hidden bg-sauge-pale ${aspectClass} ${className}`}>
      <video
        ref={videoRef}
        poster={poster}
        autoPlay={autoPlay}
        muted
        loop
        playsInline
        preload="auto"
        aria-label={ariaLabel}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className={"h-full w-full object-cover " + objectClass}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-encre/65 via-encre/20 to-transparent p-3.5">
        {caption ? (
          <p className="text-sm font-medium text-craie drop-shadow-xs">
            {caption}
          </p>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Mettre la vidéo en pause" : "Lire la vidéo"}
          aria-pressed={isPlaying}
          className="pointer-events-auto inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-encre/85 px-3.5 text-xs font-medium text-craie backdrop-blur-xs transition-colors hover:bg-foret focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-craie"
        >
          {isPlaying ? (
            <>
              <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                <rect x="3" y="2.5" width="3.5" height="11" rx="0.8" />
                <rect x="9.5" y="2.5" width="3.5" height="11" rx="0.8" />
              </svg>
              <span>Pause</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M4 2.8L13 8L4 13.2V2.8Z" />
              </svg>
              <span>Lire</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
