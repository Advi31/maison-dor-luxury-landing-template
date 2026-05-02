import { useEffect, useRef, useState } from "react";
import heroVilla from "@/assets/hero-villa.jpg";
import heroVideo from "@/assets/hero-villa.mp4.asset.json";
import { HeroLeadForm } from "./HeroLeadForm";

export function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current;
      if (!el) return;
      if (window.innerWidth < 640) { el.style.transform = ""; return; }
      const y = window.scrollY;
      el.style.transform = `translate3d(0, ${y * 0.3}px, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const v = videoRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setShowFallback(true);
    } else if (v) {
      v.play().catch(() => {});
      // Only fall back to image if video hasn't loaded after 3.5s
      const fallbackTimer = window.setTimeout(() => {
        if (!v.readyState || v.readyState < 3) setShowFallback(true);
      }, 3500);
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.clearTimeout(fallbackTimer);
      };
    }
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <section id="top" className="relative h-[78svh] min-h-[78svh] w-full overflow-hidden sm:h-screen sm:min-h-[760px]">
      {/* Parallax cinematic background — video on all viewports, image fallback on failure */}
      <div ref={wrapRef} className="absolute inset-0 h-full w-full overflow-hidden will-change-transform sm:h-[120%]">
        {/* Cinematic dark base — prevents any flash before video is ready */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b0a08] via-[#15110c] to-[#0b0a08]" />

        {showFallback && (
          <img
            src={heroVilla}
            alt=""
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-center animate-hero-zoom"
            style={{ objectPosition: "center center" }}
          />
        )}
        <video
          ref={videoRef}
          src={heroVideo.url}
          poster={heroVilla}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          style={{ transition: "opacity 1.1s ease-in-out", objectPosition: "center center" }}
          className={`absolute inset-0 h-full w-full object-cover object-center ${videoReady ? "opacity-100" : "opacity-0"}`}
        />
        {/* Warm luxury gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/50 via-foreground/10 to-foreground/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/30 via-transparent to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-foreground/60 to-transparent" />
        {/* Soft golden light flare */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-[42rem] w-[42rem] rounded-full bg-gold/20 blur-[140px] animate-flare-drift" />
        <div className="pointer-events-none absolute top-1/4 -left-32 h-[28rem] w-[28rem] rounded-full bg-gold-soft/10 blur-[120px] animate-flare-drift-slow" />
      </div>

      {/* Mobile/Tablet: minimal overlay (eyebrow + shortened headline only) */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-10 lg:hidden">
        <p
          className="eyebrow text-gold-soft mb-3 text-[0.6rem] animate-fade-up-hero"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="gold-divider mr-3 align-middle w-8" />
          A Life Lived Beautifully
        </p>
        <h1
          className="font-serif text-[2.1rem] leading-[1.05] tracking-[-0.015em] text-ivory sm:text-5xl animate-fade-up-hero"
          style={{ animationDelay: "0.5s" }}
        >
          Where Luxury Meets
          <br />
          <em className="italic text-gold-soft">Intelligent</em> Living.
        </h1>
      </div>

      {/* Desktop content (unchanged) */}
      <div className="relative z-10 mx-auto hidden h-full max-w-7xl grid-cols-1 items-center gap-8 px-5 pt-24 pb-12 sm:items-end sm:gap-10 sm:px-6 sm:pt-0 sm:pb-28 lg:grid lg:items-end lg:grid-cols-12 lg:gap-12 lg:px-10 lg:pb-36">
        <div className="lg:col-span-7 max-w-3xl">
          <p
            className="eyebrow text-gold-soft mb-4 sm:mb-8 text-[0.6rem] sm:text-[0.7rem] animate-fade-up-hero"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="gold-divider mr-3 sm:mr-4 align-middle w-8 sm:w-12" />
            A Life Lived Beautifully
          </p>
          <h1
            className="font-serif text-[2.1rem] leading-[1] tracking-[-0.015em] text-ivory sm:text-5xl md:text-6xl lg:text-[5.5rem] animate-fade-up-hero"
            style={{ animationDelay: "0.5s" }}
          >
            Where Luxury Meets
            <br />
            <em className="italic text-gold-soft">Intelligent</em> Living.
          </h1>
          <p
            className="mt-4 sm:mt-8 max-w-xl text-sm sm:text-lg leading-[1.65] sm:leading-[1.8] text-ivory/85 animate-fade-up-hero"
            style={{ animationDelay: "0.9s" }}
          >
            Private residences crafted for those who don't settle for ordinary.
          </p>

          {/* Trust bar */}
          <div
            className="mt-6 sm:mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-6 animate-fade-up-hero"
            style={{ animationDelay: "1.1s" }}
          >
            {[
              "500+ Families Living Their Dream",
              "10+ Years of Trusted Excellence",
              "Limited Premium Units Available",
            ].map((item, i) => (
              <div key={item} className="flex items-center gap-3 sm:gap-4">
                {i > 0 && <span className="hidden sm:inline-block h-3 w-px bg-gold/50" />}
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.26em] text-ivory/85">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div
            className="mt-6 sm:mt-10 hidden sm:flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 sm:gap-5 animate-fade-up-hero"
            style={{ animationDelay: "1.3s" }}
          >
            <a href="#contact" className="btn-luxe btn-luxe-gold btn-luxe-glow group text-center">
              Unlock Exclusive Pricing
              <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
            <a href="#contact" className="btn-luxe btn-luxe-outline text-center">
              Book Free Private Visit
            </a>
          </div>
          <p
            className="mt-3 text-[12px] italic text-gold-soft/90 animate-fade-up-hero hidden sm:block"
            style={{ animationDelay: "1.45s" }}
          >
            Get pricing + brochure instantly on WhatsApp
          </p>
          <p
            className="mt-4 sm:mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-gold-soft animate-fade-up-hero"
            style={{ animationDelay: "1.6s" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-soft/70 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            Only 7 premium units remaining
          </p>
        </div>

        {/* Right: Lead form — desktop right column */}
        <div className="w-full lg:col-span-5 lg:flex lg:justify-end">
          <HeroLeadForm />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/60 lg:flex">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="block h-12 w-px bg-gradient-to-b from-ivory/50 to-transparent animate-scroll-line" />
      </div>
    </section>

    {/* Mobile/Tablet only: content section below hero */}
    <section id="contact" className="relative bg-gradient-to-b from-[#0b0a08] via-[#15110c] to-[#0b0a08] px-5 py-12 lg:hidden">
      <div className="pointer-events-none absolute -top-16 right-0 h-64 w-64 rounded-full bg-gold/10 blur-[100px]" />
      <div className="relative mx-auto max-w-xl">
        <p className="text-base leading-[1.7] text-ivory/85">
          Private residences crafted for those who don't settle for ordinary.
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          {[
            "500+ Families Living Their Dream",
            "10+ Years of Trusted Excellence",
            "Limited Premium Units Available",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <span className="h-px w-6 bg-gold/60" />
              <span className="text-[10px] uppercase tracking-[0.24em] text-ivory/85">
                {item}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-gold-soft">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-soft/70 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
          </span>
          Only 7 premium units remaining
        </p>

        <div className="mt-8">
          <HeroLeadForm />
        </div>

        <a href="#top" className="btn-luxe btn-luxe-outline mt-5 w-full text-center">
          Book Free Private Visit
        </a>
        <p className="mt-3 text-center text-[11px] italic text-gold-soft/90">
          Get pricing + brochure instantly on WhatsApp
        </p>
      </div>
    </section>
    </>
  );
}
