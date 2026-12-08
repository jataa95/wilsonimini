import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <section className="page-title wrap">
        <p className="eyebrow">Acquisitions · Commissions · Exhibitions</p>
        <h1 className="display"><span>Contact</span></h1>
        <p>For available works, commissions, exhibitions and press, reach out directly.</p>
      </section>
      <section className="wrap contact-list" style={{ marginBottom: "clamp(4rem, 10vw, 8rem)" }}>
        <a href={site.instagram} target="_blank" rel="noreferrer">
          <span className="t">Instagram</span>
          <span className="eyebrow">{site.instagramHandle} ↗</span>
        </a>
        {site.email && (
          <a href={`mailto:${site.email}`}>
            <span className="t">Email</span>
            <span className="eyebrow">{site.email} →</span>
          </a>
        )}
      </section>
    </>
  );
}
