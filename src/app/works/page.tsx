import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { Reveal } from "@/components/Reveal";
import { WorkCard } from "@/components/WorkCard";
import { works } from "@/content/works";

export const metadata: Metadata = { title: "Works" };

export default function WorksPage() {
  return (
    <>
      <section className="page-title wrap">
        <p className="eyebrow">{works.length} works</p>
        <h1 className="display">Works</h1>
        <p>Paintings on canvas and paper. Select a work for details, statements and close-ups.</p>
      </section>
      <section className="wrap" style={{ paddingBottom: "clamp(4rem, 10vw, 8rem)" }}>
        <div className="grid">
          {works.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 3) * 120}>
              <WorkCard work={w} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
