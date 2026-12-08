import Link from "next/link";

export function Cta() {
  const words = ["Let’s talk", "✶", "About the work", "✶"];
  return (
    <section className="cta">
      <div className="cta-marquee" aria-hidden>
        <div className="cta-track">
          {[...words, ...words, ...words].map((w, i) => (
            <span key={i} className="display">{w}</span>
          ))}
        </div>
      </div>
      <div className="cta-inner wrap">
        <p className="eyebrow">Acquisitions · Commissions · Exhibitions</p>
        <Link href="/contact" className="btn btn-light" data-cursor="Write">
          Get in touch <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
