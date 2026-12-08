# Wilson Imini — portfolio

Next.js 16 site for the painter Wilson Imini. The layout follows the Galleria reference: a large uppercase display hero, an exhibition-style index list, and a closing call-to-action band.

## Pages
- `/`: hero, selected works, statement, index of works, studio strip
- `/works` and `/works/[slug]`: grid view, plus a detail page for each work with specs, statement and detail shots
- `/about`: portraits, bio, statement, press
- `/contact`: Instagram (and email, once one is set)

## Hero video
`public/video/hero.mp4` and `hero.webm` (plus `poster.jpg`) are a 29-second loop of slow zooms across seven paintings, made with ffmpeg from the images in `src/assets/`. To use footage of the artist instead, replace all three files and keep the same names. Keep the video short and muted, at about 3 MB or less.

## Images
The Vercel image optimiser is always bypassed (`images.unoptimized: true` in `next.config.ts`), so files are served exactly as they are in `src/assets/`. Resize and compress any new image before adding it (max 1600 × 2000 px, JPEG quality around 84).

## Editing content
All copy and image references are in `src/content/works.ts` and `src/content/site.ts`. Images live in `src/assets/`, resized to a maximum of 1600 × 2000 px.

### To do (needs the artist)
- [ ] Bio (`site.bio` is placeholder text)
- [ ] Contact email (`site.email`; the contact page hides email until it's set)
- [ ] Years for every work
- [ ] Confirm the working titles (`titleConfirmed: false`): Untitled (Blouse), Thirst and Hunger, Untitled (Two Figures), Untitled (Portrait in Blue), Untitled (Wolf), Green White Green
- [ ] Sizes for Skin Canvas, Thirst and Hunger and the untitled works
- [ ] Channels Television feature: title and date
- [ ] Exhibition history (no section yet)

## Develop
```bash
npm install
npm run dev
```
