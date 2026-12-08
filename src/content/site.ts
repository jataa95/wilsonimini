import portrait1 from "@/assets/portrait-1.jpg";
import portrait2 from "@/assets/portrait-2.jpg";
import face1 from "@/assets/face-1.jpg";
import face2 from "@/assets/face-2.jpg";
import press from "@/assets/press-channels.jpg";
import studioSketch from "@/assets/studio-sketch.jpg";
import studioWip from "@/assets/studio-wip.jpg";
import studioMural from "@/assets/studio-mural.jpg";
import studioColour from "@/assets/studio-colour.jpg";
import studioMessy from "@/assets/studio-messy.jpg";
import studioBird from "@/assets/studio-bird.jpg";
import studioTree from "@/assets/studio-tree.jpg";
import studioWide from "@/assets/studio-wide.jpg";

export const site = {
  name: "Wilson Imini",
  tagline: "Painter",
  description:
    "Wilson Imini paints red-skinned figures tangled in veins, eyes and branches — portraits about love, honesty and the quiet wars between people.",
  instagram: "https://www.instagram.com/wilsonimini/",
  instagramHandle: "@wilsonimini",
  // TODO: add the studio email once confirmed; the contact page hides it while empty.
  email: "",
  // TODO: replace with the artist's own bio.
  bio: [
    "Wilson Imini is a painter working mainly in oil on canvas and paper. The figures are rendered in deep, saturated reds and set among branching veins, floating eyes and flowers that look back at the viewer.",
    "The work moves between portraiture and allegory — breadwinners, lovers and makers caught between what they show and what they carry.",
  ],
  statement:
    "Every painting begins with a feeling before it has a shape. Colour gives it a pulse, the figure gives it a face, and the branches carry whatever cannot be said out loud. The work asks for slow looking — to stay with a face long enough to find something of yourself in it.",
  portraits: [portrait1, portrait2],
  faces: [face1, face2],
  press: [
    {
      outlet: "Channels Television",
      title: "Feature", // TODO: add the segment title and date
      image: press,
    },
  ],
  studio: [
    { src: studioWide, caption: "Studio" },
    { src: studioColour, caption: "Studio" },
    { src: studioSketch, caption: "Sketchbook" },
    { src: studioWip, caption: "In progress" },
    { src: studioMural, caption: "Wall drawing" },
    { src: studioMessy, caption: "Studio" },
    { src: studioTree, caption: "Reference" },
    { src: studioBird, caption: "Reference" },
  ],
};
