"use client";

import { useEffect, useRef } from "react";

/** A soft cursor that grows into a label over elements with data-cursor="…". Fine pointers only. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
    const label = el.querySelector<HTMLSpanElement>(".cursor-label")!;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      if (t) {
        label.textContent = t.dataset.cursor ?? "";
        el.classList.add("is-label");
      } else {
        el.classList.remove("is-label");
      }
      const link = (e.target as Element | null)?.closest("a, button");
      el.classList.toggle("is-link", !!link && !t);
      el.classList.add("is-visible");
    };
    const leave = () => el.classList.remove("is-visible");
    const tick = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden>
      <span className="cursor-dot" />
      <span className="cursor-label" />
    </div>
  );
}
