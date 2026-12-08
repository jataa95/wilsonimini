import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-title wrap" style={{ minHeight: "60vh" }}>
      <p className="eyebrow">404</p>
      <h1 className="display"><span>Not here</span></h1>
      <p>
        <Link href="/works" className="link-arrow">Back to the works</Link>
      </p>
    </section>
  );
}
