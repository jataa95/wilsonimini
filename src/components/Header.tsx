"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/works", label: "Works" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 300 && y > last + 2) setHidden(true);
      else if (y < last - 2) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu whenever the route changes.
  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      window.__lenis?.stop();
      root.classList.add("menu-open");
    } else {
      window.__lenis?.start();
      root.classList.remove("menu-open");
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`header ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
        <Link href="/" className="brand" aria-label="Wilson Imini, home">
          Wilson Imini<span>.</span>
        </Link>
        <button
          type="button"
          className={`menu-btn ${open ? "is-open" : ""}`}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => {
            setOpenedAt(pathname);
            setOpen((o) => !o);
          }}
        >
          <span className="menu-label" aria-hidden>
            <span>Menu</span>
            <span>Close</span>
          </span>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="plus" aria-hidden />
        </button>
      </header>

      <div id="site-menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav className="menu-links" aria-label="Main">
          {links.map((l, i) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className="menu-link"
                aria-current={active ? "page" : undefined}
                style={{ "--i": i } as React.CSSProperties}
                onClick={() => setOpen(false)}
              >
                <span className="menu-num">0{i + 1}</span>
                <span className="menu-word">
                  <span>{l.label}</span>
                </span>
              </Link>
            );
          })}
        </nav>
        <div className="menu-foot">
          <span className="eyebrow">Painter · Oil on canvas &amp; paper</span>
          <a className="eyebrow" href={site.instagram} target="_blank" rel="noreferrer">
            Instagram {site.instagramHandle} ↗
          </a>
        </div>
      </div>
    </>
  );
}
