import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { WorkCard } from "@/components/WorkCard";
import { WorkIndex } from "@/components/WorkIndex";
import { site } from "@/content/site";
import { works } from "@/content/works";

export default function Home() {
  const hero = works[0];
  const featured = works.filter((w) => w.featured);

  return (
    <>
      <section className="hero wrap">
        <div>
          <p className="eyebrow">{site.tagline} · Oil on canvas &amp; paper</p>
          <h1 className="display" style={{ marginTop: "1.25rem" }}>
            Wilson
            <br />
            <span className="r">Imini</span>
          </h1>
          <div className="hero-meta">
            <p>{site.description}</p>
            <Link href="/works" className="link-arrow" style={{ alignSelf: "end" }}>
              View the works →
            </Link>
          </div>
        </div>
        <figure className="hero-figure">
          <Link href={`/works/${hero.slug}`}>
            <Image
              src={hero.cover}
              alt={`${hero.title} by Wilson Imini`}
              placeholder="blur"
              preload
              sizes="(max-width: 860px) 100vw, 40vw"
            />
          </Link>
          <figcaption className="eyebrow">
            {hero.title} — {hero.medium}, {hero.size}
          </figcaption>
        </figure>
      </section>

      <div className="section" style={{ paddingBottom: 0 }}>
        <Marquee />
      </div>

      <section className="section wrap">
        <div className="section-head">
          <h2 className="display">Selected
            <br />works</h2>
          <Link href="/works" className="link-arrow">All works ({works.length})</Link>
        </div>
        <div className="grid">
          {featured.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 3) * 120}>
              <WorkCard work={w} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap rule">
        <Reveal className="statement">
          <p className="eyebrow">Statement</p>
          <blockquote>{site.statement}</blockquote>
        </Reveal>
      </section>

      <section className="section wrap rule">
        <div className="section-head">
          <h2 className="display">Index</h2>
          <span className="eyebrow">{works.length} works</span>
        </div>
        <WorkIndex works={works} />
      </section>

      <section className="section wrap">
        <div className="section-head">
          <h2 className="display">Studio</h2>
          <Link href="/about" className="link-arrow">About the artist</Link>
        </div>
        <div className="strip">
          {site.studio.map((s, i) => (
            <figure key={i}>
              <div className="frame">
                <Image src={s.src} alt={s.caption ?? "Studio"} placeholder="blur" sizes="22rem" />
              </div>
              <figcaption className="eyebrow">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
