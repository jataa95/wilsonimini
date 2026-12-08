import type { StaticImageData } from "next/image";

import breadWinner1 from "@/assets/bread-winner-1.jpg";
import breadWinner2 from "@/assets/bread-winner-2.jpg";
import breadWinner3 from "@/assets/bread-winner-3.jpg";
import cheese1 from "@/assets/cheese-for-cheeks-1.jpg";
import cheese2 from "@/assets/cheese-for-cheeks-2.jpg";
import paper1 from "@/assets/untitled-paper-1.jpg";
import paper2 from "@/assets/untitled-paper-2.jpg";
import paper3 from "@/assets/untitled-paper-3.jpg";
import vulnerable0 from "@/assets/vulnerable-creativity-0.jpg";
import vulnerable1 from "@/assets/vulnerable-creativity-1.jpg";
import blouse1 from "@/assets/untitled-blouse-1.jpg";
import blouse2 from "@/assets/untitled-blouse-2.jpg";
import settings1 from "@/assets/first-settings-1.jpg";
import settings2 from "@/assets/first-settings-2.jpg";
import settings3 from "@/assets/first-settings-3.jpg";
import settings4 from "@/assets/first-settings-4.jpg";
import settings5 from "@/assets/first-settings-5.jpg";
import settings6 from "@/assets/first-settings-6.jpg";
import skin1 from "@/assets/skin-canvas-1.jpg";
import skin2 from "@/assets/skin-canvas-2.jpg";
import skin3 from "@/assets/skin-canvas-3.jpg";
import skin4 from "@/assets/skin-canvas-4.jpg";
import skin5 from "@/assets/skin-canvas-5.jpg";
import skin6 from "@/assets/skin-canvas-6.jpg";
import thirst1 from "@/assets/thirst-and-hunger-1.jpg";
import thirst2 from "@/assets/thirst-and-hunger-2.jpg";
import figures1 from "@/assets/two-figures-1.jpg";
import figures2 from "@/assets/two-figures-2.jpg";
import figures3 from "@/assets/two-figures-3.jpg";
import figures4 from "@/assets/two-figures-4.jpg";
import bluePortrait1 from "@/assets/blue-portrait-1.jpg";
import wolf1 from "@/assets/wolf-1.jpg";
import gwg1 from "@/assets/green-white-green-1.jpg";
import gwg2 from "@/assets/green-white-green-2.jpg";
import gwg3 from "@/assets/green-white-green-3.jpg";
import gwg4 from "@/assets/green-white-green-4.jpg";
import gwg5 from "@/assets/green-white-green-5.jpg";

export type Plate = { src: StaticImageData; caption?: string };

export type Work = {
  slug: string;
  title: string;
  /** false = working title we gave it; confirm with the artist. */
  titleConfirmed: boolean;
  medium?: string;
  size?: string;
  year?: string;
  statement?: string;
  /** "quote" renders the statement as the artist's own words. */
  statementKind?: "quote" | "note";
  cover: StaticImageData;
  plates: Plate[];
  featured?: boolean;
};

export const works: Work[] = [
  {
    slug: "the-bread-winner",
    title: "The Bread Winner",
    titleConfirmed: true,
    medium: "Oil on canvas",
    size: "68 × 48 in",
    cover: breadWinner1,
    featured: true,
    plates: [
      { src: breadWinner2, caption: "Detail" },
      { src: breadWinner3 },
    ],
  },
  {
    slug: "cheese-for-cheeks",
    title: "Cheese for Cheeks",
    titleConfirmed: true,
    medium: "Oil on canvas",
    size: "80 × 85 in",
    cover: cheese1,
    featured: true,
    plates: [{ src: cheese2, caption: "Installation view" }],
  },
  {
    slug: "vulnerable-creativity",
    title: "Vulnerable Creativity",
    titleConfirmed: true,
    medium: "Oil on canvas",
    size: "68 × 48 in",
    statement:
      "The piece speaks about creatives having an open heart and mind, so they can see and feel the world clearly in order to be true and honest to their craft. Sometimes honesty and truthfulness lead to beauty, and attract the world and people who are also true to themselves. It also attracts liars and people who want to take from you. But as a creative mind, you can’t help but keep being honest, because you always have to be true to your craft and yourself.",
    statementKind: "note",
    cover: vulnerable0,
    featured: true,
    plates: [{ src: vulnerable1, caption: "On the easel" }],
  },
  {
    slug: "untitled-oil-on-paper",
    title: "Untitled",
    titleConfirmed: true,
    medium: "Oil on paper",
    size: "40 × 21 in",
    statement:
      "I made a painting about an indecisive productive man who has more than one hand work.",
    statementKind: "quote",
    cover: paper1,
    featured: true,
    plates: [{ src: paper2 }, { src: paper3, caption: "Details" }],
  },
  {
    slug: "the-first-settings",
    title: "The First Settings",
    titleConfirmed: true,
    medium: "Oil on canvas",
    size: "65 × 110 in",
    cover: settings1,
    featured: true,
    plates: [
      { src: settings2, caption: "Outdoors" },
      { src: settings3, caption: "Detail" },
      { src: settings4, caption: "Detail" },
      { src: settings5, caption: "Detail" },
      { src: settings6, caption: "Sketchbook study, 2021" },
    ],
  },
  {
    slug: "untitled-blue",
    title: "Untitled (Blouse)",
    titleConfirmed: false,
    medium: "Oil on canvas",
    size: "62 × 48 in",
    cover: blouse1,
    featured: true,
    plates: [{ src: blouse2 }],
  },
  {
    slug: "skin-canvas",
    title: "Skin Canvas",
    titleConfirmed: true,
    medium: "Series of four, on paper",
    cover: skin1,
    plates: [
      { src: skin2, caption: "I" },
      { src: skin3, caption: "II" },
      { src: skin4, caption: "III" },
      { src: skin5, caption: "IV" },
      { src: skin6, caption: "Charcoal studies" },
    ],
  },
  {
    slug: "thirst-and-hunger",
    title: "Thirst and Hunger",
    titleConfirmed: false,
    medium: "Four panels",
    cover: thirst1,
    plates: [{ src: thirst2, caption: "With the artist" }],
  },
  {
    slug: "two-figures",
    title: "Untitled (Two Figures)",
    titleConfirmed: false,
    medium: "Oil on canvas",
    cover: figures1,
    plates: [
      { src: figures2, caption: "Detail" },
      { src: figures3, caption: "Detail" },
      { src: figures4, caption: "In the studio" },
    ],
  },
  {
    slug: "portrait-in-blue",
    title: "Untitled (Portrait in Blue)",
    titleConfirmed: false,
    medium: "Oil on canvas",
    cover: bluePortrait1,
    plates: [],
  },
  {
    slug: "the-wolf",
    title: "Untitled (Wolf)",
    titleConfirmed: false,
    medium: "Oil on canvas",
    cover: wolf1,
    plates: [],
  },
  {
    slug: "green-white-green",
    title: "Green White Green",
    titleConfirmed: false,
    medium: "Oil on canvas",
    cover: gwg1,
    plates: [
      { src: gwg2, caption: "In progress" },
      { src: gwg5, caption: "Early stage" },
      { src: gwg3, caption: "Detail" },
      { src: gwg4, caption: "Detail" },
    ],
  },
];

export function getWork(slug: string) {
  return works.find((w) => w.slug === slug);
}
