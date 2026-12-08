import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { ScrollWords } from "@/components/ScrollWords";
import { WorkCard } from "@/components/WorkCard";
import { WorkIndex } from "@/components/WorkIndex";
import { site } from "@/content/site";
import { works } from "@/content/works";

export default function Home() {
  const featured = works.filter((w) => w.featured);

  return (
    <>
      <Hero
        description="Red-skinned figures tangled in veins, eyes and branches — portraits about love, honesty and the quiet wars between people."
        cards={works.slice(0, 9).map((w) => ({ src: w.cover, title: w.title, href: `/works/${w.slug}` }))}
      />

      <section className="section wrap intro">
        <p className="eyebrow">( Statement )</p>
        <ScrollWords text={site.statement} className="intro-text" />
      </section>

      <Marquee />

      <section className="section wrap">
        <div className="section-head">
          <Reveal as="h2" className="display reveal-up">
            Selected
            <br />
            works
          </Reveal>
          <Link href="/works" className="link-arrow">
            All works ({works.length})
          </Link>
        </div>
        <div className="grid">
          {featured.map((w, i) => (
            <Reveal key={w.slug} className="reveal-clip" delay={(i % 3) * 120}>
              <WorkCard work={w} index={i} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap rule">
        <div className="section-head">
          <Reveal as="h2" className="display reveal-up">
            Index
          </Reveal>
          <span className="eyebrow">{works.length} works</span>
        </div>
        <WorkIndex works={works} />
      </section>

      <section className="section wrap">
        <div className="section-head">
          <Reveal as="h2" className="display reveal-up">
            Studio
          </Reveal>
          <Link href="/about" className="link-arrow">
            About the artist
          </Link>
        </div>
        <div className="strip">
          {site.studio.map((s, i) => (
            <Reveal as="figure" key={i} className="reveal-clip" delay={i * 80}>
              <div className="frame">
                <Image src={s.src} alt={s.caption ?? "Studio"} placeholder="blur" sizes="22rem" />
              </div>
              <figcaption className="eyebrow">{s.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
