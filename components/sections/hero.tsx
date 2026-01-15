"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const FADE_SECONDS = 0.9;

  const aRef = useRef<HTMLVideoElement | null>(null);
  const bRef = useRef<HTMLVideoElement | null>(null);
  const [front, setFront] = useState<0 | 1>(0);
  const frontRef = useRef<0 | 1>(0);
  const switchingRef = useRef(false);

  useEffect(() => {
    frontRef.current = front;
  }, [front]);

  useEffect(() => {
    const a = aRef.current;
    const b = bRef.current;
    if (!a || !b) return;

    const safePlay = (v: HTMLVideoElement) => {
      v.play().catch(() => {});
    };

    // Start the front video; keep the back paused until crossfade.
    safePlay(a);
    b.pause();

    const crossfadeIfNeeded = () => {
      if (switchingRef.current) return;

      const current = frontRef.current === 0 ? a : b;
      const next = frontRef.current === 0 ? b : a;

      const duration = current.duration;
      const timeLeft = Number.isFinite(duration) ? duration - current.currentTime : Infinity;
      if (timeLeft > FADE_SECONDS) return;

      switchingRef.current = true;

      try {
        next.currentTime = 0;
      } catch {
        // Ignore.
      }

      safePlay(next);
      setFront(frontRef.current === 0 ? 1 : 0);

      window.setTimeout(() => {
        current.pause();
        try {
          current.currentTime = 0;
        } catch {
          // Ignore.
        }
        switchingRef.current = false;
      }, FADE_SECONDS * 1000);
    };

    const onEnded = () => {
      // Fallback: if we somehow miss the crossfade window, never let it stop.
      crossfadeIfNeeded();
      const current = frontRef.current === 0 ? a : b;
      safePlay(current);
    };

    a.addEventListener("timeupdate", crossfadeIfNeeded);
    b.addEventListener("timeupdate", crossfadeIfNeeded);
    a.addEventListener("ended", onEnded);
    b.addEventListener("ended", onEnded);

    return () => {
      a.removeEventListener("timeupdate", crossfadeIfNeeded);
      b.removeEventListener("timeupdate", crossfadeIfNeeded);
      a.removeEventListener("ended", onEnded);
      b.removeEventListener("ended", onEnded);
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-paper-50">
      <div className="absolute inset-0 -z-10">
        <video
          ref={aRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ${front === 0 ? "opacity-100" : "opacity-0"}`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        <video
          ref={bRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ${front === 1 ? "opacity-100" : "opacity-0"}`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,12,0.78)_0%,rgba(10,10,12,0.52)_45%,rgba(10,10,12,0.18)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(38,48,105,0.55),transparent_50%)]" />
      </div>

      <div className="container flex min-h-[72vh] items-end py-16 md:min-h-[78vh] md:py-24">
        <div className="max-w-3xl">
          <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-white">
            AVAILABLE 24/7 FOR EMERGENCIES
          </div>

          <h1 className="mt-6 text-5xl font-black leading-[0.95] tracking-tight text-white md:text-7xl">
            Quiet comfort.
            <br />
            Built to last.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80">
            Clear options, fast scheduling, and workmanship you can trust—without the sales noise.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" variant="primary" className="h-11 rounded-full px-6">
              Book service
            </Button>
            <Button href="/services" variant="secondary" className="h-11 rounded-full px-6">
              View services
            </Button>
          </div>

          <div className="mt-10 grid gap-4 border-t border-white/20 pt-8 sm:grid-cols-3">
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] text-white/70">RESPONSE</div>
              <div className="mt-2 text-sm font-semibold text-white">Same-day slots</div>
            </div>
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] text-white/70">SERVICE</div>
              <div className="mt-2 text-sm font-semibold text-white">Upfront pricing</div>
            </div>
            <div>
              <div className="text-xs font-semibold tracking-[0.18em] text-white/70">QUALITY</div>
              <div className="mt-2 text-sm font-semibold text-white">Clean installs</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
