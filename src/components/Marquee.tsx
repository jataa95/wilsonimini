const words = ["Oil on canvas", "Veins", "Eyes", "Branches", "Love", "Honesty", "Skin", "Red"];

export function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i}>{w} ✶</span>
        ))}
      </div>
    </div>
  );
}
