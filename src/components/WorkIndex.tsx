"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Work } from "@/content/works";

/** Exhibition-style list. On desktop a preview of the hovered work follows the pointer. */
export function WorkIndex({ works }: { works: Work[] }) {
  const [active, setActive] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, cx: 0, cy: 0 });

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = pos.current;
      p.cx += (p.x - p.cx) * 0.14;
      p.cy += (p.y - p.cy) * 0.14;
      const rot = Math.max(Math.min((p.x - p.cx) * 0.05, 8), -8);
      if (previewRef.current)
        previewRef.current.style.transform = `translate3d(${p.cx}px, ${p.cy}px, 0) translate(-50%, -50%) rotate(${rot}deg)`;
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="index"
      onPointerMove={(e) => {
        pos.current.x = e.clientX;
        pos.current.y = e.clientY;
      }}
      onPointerLeave={() => setActive(null)}
    >
      <div className="index-head eyebrow">
        <span>No.</span>
        <span>Title</span>
        <span>Medium</span>
        <span>Size</span>
        <span />
      </div>
      {works.map((w, i) => (
        <Link
          key={w.slug}
          href={`/works/${w.slug}`}
          className={`index-row ${active !== null && active !== i ? "is-dim" : ""}`}
          onPointerEnter={() => setActive(i)}
          data-cursor="View"
        >
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          <span className="t">{w.title}</span>
          <span className="m">{w.medium ?? "—"}</span>
          <span className="m">{w.size ?? "—"}</span>
          <span className="thumb">
            <Image src={w.cover} alt="" sizes="80px" />
          </span>
        </Link>
      ))}
      <div ref={previewRef} className={`index-preview ${active !== null ? "is-on" : ""}`} aria-hidden>
        {works.map((w, i) => (
          <Image
            key={w.slug}
            src={w.cover}
            alt=""
            sizes="20rem"
            className={i === active ? "is-active" : ""}
          />
        ))}
      </div>
    </div>
  );
}
