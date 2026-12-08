"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const NAME = ["Wilson", "Imini"];

export function Hero({ description }: { description: string }) {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
      return;
    }
    let raf = 0;
    const update = () => {
      const p = Math.min(Math.max(window.scrollY / el.offsetHeight, 0), 1);
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  let n = 0;
  return (
    <section ref={ref} className="hero">
      <div className="hero-media" aria-hidden>
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/video/poster.jpg"
        >
          <source src="/video/hero.webm" type="video/webm" />
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
      </div>

      <div className="hero-top wrap">
        <p className="eyebrow hero-fade" style={{ "--d": "1.5s" } as React.CSSProperties}>
          Painter — Oil on canvas &amp; paper
        </p>
        <p className="eyebrow hero-fade" style={{ "--d": "1.6s" } as React.CSSProperties}>
          Portfolio ©{new Date().getFullYear()}
        </p>
      </div>

      <div className="hero-bottom wrap">
        <h1 className="hero-title display" aria-label="Wilson Imini">
          {NAME.map((word, w) => (
            <span key={word} className={`hero-word ${w === 1 ? "r" : ""}`} aria-hidden>
              {word.split("").map((ch) => (
                <span key={n} className="char" style={{ "--c": n++ } as React.CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <div className="hero-meta">
          <p className="hero-fade" style={{ "--d": "1.7s" } as React.CSSProperties}>
            {description}
          </p>
          <Link href="/works" className="hero-cta hero-fade" style={{ "--d": "1.8s" } as React.CSSProperties}>
            <span>View the works</span>
            <span className="hero-cta-arrow" aria-hidden>→</span>
          </Link>
          <span className="scroll-cue hero-fade" style={{ "--d": "1.9s" } as React.CSSProperties} aria-hidden>
            <span className="eyebrow">Scroll</span>
            <span className="scroll-line" />
          </span>
        </div>
      </div>
    </section>
  );
}
