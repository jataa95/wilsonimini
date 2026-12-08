import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";
import { getWork, works } from "@/content/works";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(props: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const work = getWork(slug);
  return work ? { title: work.title, description: work.statement ?? `${work.title} by Wilson Imini` } : {};
}

export default async function WorkPage(props: PageProps<"/works/[slug]">) {
  const { slug } = await props.params;
  const work = getWork(slug);
  if (!work) notFound();

  const i = works.indexOf(work);
  const prev = works[(i - 1 + works.length) % works.length];
  const next = works[(i + 1) % works.length];

  return (
    <>
      <section className="section wrap work">
        <div className="plates">
          <figure className="plate-cover">
            <Image
              src={work.cover}
              alt={`${work.title} by Wilson Imini`}
              placeholder="blur"
              preload
              sizes="(max-width: 860px) 100vw, 60vw"
            />
          </figure>
          {work.plates.map((p, k) => (
            <Reveal as="figure" key={k} className="reveal-clip">
              <Image
                src={p.src}
                alt={`${work.title}${p.caption ? `, ${p.caption.toLowerCase()}` : ""}`}
                placeholder="blur"
                sizes="(max-width: 860px) 100vw, 60vw"
              />
              {p.caption && <figcaption className="eyebrow">{p.caption}</figcaption>}
            </Reveal>
          ))}
        </div>

        <aside className="work-info">
          <p className="eyebrow" style={{ marginBottom: "1rem" }}>
            <Link href="/works">Works</Link> / {String(i + 1).padStart(2, "0")}
          </p>
          <h1 className="display">{work.title}</h1>
          <dl className="specs">
            <dt>Artist</dt>
            <dd>Wilson Imini</dd>
            {work.medium && (
              <>
                <dt>Medium</dt>
                <dd>{work.medium}</dd>
              </>
            )}
            {work.size && (
              <>
                <dt>Size</dt>
                <dd>{work.size}</dd>
              </>
            )}
            {work.year && (
              <>
                <dt>Year</dt>
                <dd>{work.year}</dd>
              </>
            )}
          </dl>
          {work.statement && (
            <p className={`work-statement ${work.statementKind === "quote" ? "quote" : ""}`}>
              {work.statement}
            </p>
          )}
          <p style={{ marginTop: "2rem" }}>
            <Link href="/contact" className="btn">
              Enquire about this work <span aria-hidden>→</span>
            </Link>
          </p>
        </aside>
      </section>

      <nav className="work-nav" aria-label="More works">
        <Link href={`/works/${prev.slug}`}>
          <span className="eyebrow">← Previous</span>
          <div className="t">{prev.title}</div>
        </Link>
        <Link href={`/works/${next.slug}`}>
          <span className="eyebrow">Next →</span>
          <div className="t">{next.title}</div>
        </Link>
      </nav>

      <Cta />
    </>
  );
}
