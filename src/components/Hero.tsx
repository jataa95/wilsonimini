"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/content/site";

type Card = { src: StaticImageData; title: string; href: string };

const NAME = "Wilson Imini";

/**
 * Hero after the Patrick Jane reference: centred serif name, mono strapline,
 * and a slowly turning 3D ring of works (one card plays the studio reel).
 */
export function Hero({ description, cards }: { description: string; cards: Card[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const n = cards.length + 1; // +1 for the video card

  useEffect(() => {
    const section = sectionRef.current;
    const ring = ringRef.current;
    if (!section || !ring) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let angle = 0;
    let speed = 0.12; // deg per frame at rest
    let lastY = window.scrollY;
    let hover = false;
    let raf = 0;

    const tick = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      // Scrolling spins the ring faster; it eases back to its resting speed.
      const target = (hover ? 0.03 : 0.12) + Math.min(Math.abs(dy) * 0.08, 3);
      speed += (target - speed) * 0.08;
      angle -= speed;
      ring.style.transform = `rotateX(-6deg) rotateY(${angle}deg)`;
      const p = Math.min(Math.max(y / section.offsetHeight, 0), 1);
      section.style.setProperty("--p", p.toFixed(4));
      raf = requestAnimationFrame(tick);
    };

    if (reduce) {
      ring.style.transform = "rotateX(-6deg)";
      ring.querySelector("video")?.pause();
      return;
    }
    const enter = () => (hover = true);
    const leave = () => (hover = false);
    ring.addEventListener("pointerenter", enter);
    ring.addEventListener("pointerleave", leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ring.removeEventListener("pointerenter", enter);
      ring.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <section ref={sectionRef} className="hero">
      <div className="hero-info" aria-label="Studio details">
        <p className="hero-fade" style={{ "--d": "1.4s" } as React.CSSProperties}>
          <span className="mono muted">Independent painter</span>
          <span className="mono">Oil on canvas &amp; paper</span>
        </p>
        <p className="hero-fade" style={{ "--d": "1.5s" } as React.CSSProperties}>
          <span className="mono muted">Enquiries</span>
          <a className="mono" href={site.instagram} target="_blank" rel="noreferrer">
            Instagram {site.instagramHandle}
          </a>
        </p>
      </div>

      <h1 className="hero-name" aria-label={NAME}>
        {NAME.split("").map((ch, i) => (
          <span key={i} className="hero-ch" style={{ "--c": i } as React.CSSProperties} aria-hidden>
            {ch === " " ? " " : ch}
          </span>
        ))}
      </h1>

      <p className="hero-strap mono hero-fade" style={{ "--d": "1.9s" } as React.CSSProperties}>
        {description}
      </p>

      <div className="ring-stage hero-fade" style={{ "--d": "1.6s" } as React.CSSProperties}>
        <div className="ring-pull">
        <div ref={ringRef} className="ring" style={{ "--n": n } as React.CSSProperties}>
          <div className="ring-card" style={{ "--i": 0 } as React.CSSProperties}>
            <video autoPlay muted loop playsInline preload="metadata" poster="/video/poster.jpg" aria-hidden>
              <source src="/video/hero.webm" type="video/webm" />
              <source src="/video/hero.mp4" type="video/mp4" />
            </video>
          </div>
          {cards.map((c, i) => (
            <Link
              key={c.href}
              href={c.href}
              className="ring-card"
              style={{ "--i": i + 1 } as React.CSSProperties}
              data-cursor="View"
              aria-label={c.title}
            >
              <Image src={c.src} alt="" sizes="(max-width: 760px) 11rem, 17rem" preload={i < 2} />
            </Link>
          ))}
        </div>
        </div>
      </div>

    </section>
  );
}
