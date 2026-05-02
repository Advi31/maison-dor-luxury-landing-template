import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster?: string;
  className?: string;
  /** Mobile breakpoint in px below which video is replaced by poster image */
  mobileBreakpoint?: number;
};

/**
 * Cinematic background video. Auto-plays muted, loops smoothly, and
 * gracefully degrades to a poster image on small screens or when the user
 * prefers reduced motion.
 */
export function BackgroundVideo({
  src,
  poster,
  className = "",
  mobileBreakpoint = 640,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < mobileBreakpoint;
    if (reduce || isMobile) return;
    v.play().catch(() => {
      /* autoplay blocked — poster will show */
    });
  }, [mobileBreakpoint]);

  return (
    <>
      {poster && (
        <img
          src={poster}
          alt=""
          aria-hidden
          className={`absolute inset-0 h-full w-full object-cover ${className}`}
        />
      )}
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-hidden
        className={`absolute inset-0 h-full w-full object-cover hidden sm:block ${className}`}
      />
    </>
  );
}
