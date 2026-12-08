import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer wrap rule">
      <span className="eyebrow">© {new Date().getFullYear()} {site.name}</span>
      <a className="eyebrow" href={site.instagram} target="_blank" rel="noreferrer">
        Instagram {site.instagramHandle}
      </a>
    </footer>
  );
}
