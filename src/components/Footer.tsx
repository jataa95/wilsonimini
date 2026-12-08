import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer wrap">
      <div className="footer-big display" aria-hidden>
        Wilson<span>Imini</span>
      </div>
      <div className="footer-row">
        <span className="eyebrow">© {new Date().getFullYear()} {site.name}</span>
        <nav className="footer-nav eyebrow" aria-label="Footer">
          <Link href="/works">Works <span aria-hidden>→</span></Link>
          <Link href="/about">About <span aria-hidden>→</span></Link>
          <Link href="/contact">Contact <span aria-hidden>→</span></Link>
          <a href={site.instagram} target="_blank" rel="noreferrer">Instagram <span aria-hidden>↗</span></a>
        </nav>
      </div>
    </footer>
  );
}
