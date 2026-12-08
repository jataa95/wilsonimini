import type { Metadata } from "next";
import Image from "next/image";
import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="page-title wrap">
        <p className="eyebrow">The artist</p>
        <h1 className="display"><span>About</span></h1>
      </section>

      <section className="wrap about-grid" style={{ paddingBottom: "clamp(4rem, 10vw, 8rem)" }}>
        <div className="duo">
          {site.portraits.map((p, i) => (
            <Image key={i} src={p} alt="Wilson Imini in the studio" placeholder="blur" sizes="(max-width: 860px) 50vw, 22vw" />
          ))}
        </div>
        <div className="copy">
          {site.bio.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      <section className="section wrap rule">
        <Reveal className="statement">
          <p className="eyebrow">In the artist&rsquo;s words</p>
          <blockquote>{site.statement}</blockquote>
        </Reveal>
      </section>

      <section className="wrap duo" style={{ gap: 0 }}>
        {site.faces.map((f, i) => (
          <Image key={i} src={f} alt="Charcoal study of a face" placeholder="blur" sizes="50vw" />
        ))}
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2 className="display">Press</h2>
        </div>
        <div className="rule">
          {site.press.map((p) => (
            <div key={p.outlet} className="press-row">
              <span className="t">{p.outlet}</span>
              <span className="muted">{p.title}</span>
              <Image src={p.image} alt={`${p.outlet} feature`} sizes="12rem" />
            </div>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
