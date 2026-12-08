/** CSS-only intro curtain: runs once on full page load, then lifts away. */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden>
      <div className="preloader-inner">
        <span className="display">Wilson Imini</span>
        <span className="preloader-bar" />
      </div>
    </div>
  );
}
