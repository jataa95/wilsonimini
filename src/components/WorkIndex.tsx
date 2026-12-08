import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/content/works";

export function WorkIndex({ works }: { works: Work[] }) {
  return (
    <div>
      <div className="index-head eyebrow">
        <span>No.</span>
        <span>Title</span>
        <span>Medium</span>
        <span>Size</span>
        <span />
      </div>
      {works.map((w, i) => (
        <Link key={w.slug} href={`/works/${w.slug}`} className="index-row">
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          <span className="t">{w.title}</span>
          <span className="m">{w.medium ?? "—"}</span>
          <span className="m">{w.size ?? "—"}</span>
          <span className="thumb">
            <Image src={w.cover} alt="" sizes="80px" />
          </span>
        </Link>
      ))}
    </div>
  );
}
