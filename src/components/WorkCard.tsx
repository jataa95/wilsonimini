import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/content/works";

export function WorkCard({ work, index }: { work: Work; index: number }) {
  return (
    <Link href={`/works/${work.slug}`} className="card" data-cursor="View">
      <div className="frame">
        <Image
          src={work.cover}
          alt={`${work.title} by Wilson Imini`}
          placeholder="blur"
          sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
        <span className="card-num">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="card-meta">
        <h3>{work.title}</h3>
        <span className="card-arrow" aria-hidden>→</span>
      </div>
      <p className="muted" style={{ fontSize: ".9rem" }}>
        {[work.medium, work.size].filter(Boolean).join(" · ")}
      </p>
    </Link>
  );
}
