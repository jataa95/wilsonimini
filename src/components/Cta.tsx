import Link from "next/link";

export function Cta() {
  return (
    <section className="cta section wrap">
      <div className="cta-inner">
        <div>
          <p className="eyebrow">Acquisitions · Commissions · Exhibitions</p>
          <h2 className="display" style={{ marginTop: "1rem" }}>
            Let&rsquo;s talk
            <br />
            about the work
          </h2>
        </div>
        <Link href="/contact" className="btn">
          Get in touch <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
