import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";

const inter = loadInter("normal", {
  weights: ["500", "700", "900"],
  subsets: ["latin", "latin-ext"],
});
const serif = loadSerif("italic", {
  weights: ["400"],
  subsets: ["latin", "latin-ext"],
});

// Marka ayarları: rengi ve hesabı buradan değiştir.
export const BRAND = {
  name: "Maya Medya",
  handle: "@mayamedya",
  website: "mayamedya.tech",
  instaName: "Maya Medya",
  accent: "#F4D6B0",
  bg: "#0B0D0A",
  text: "#F5F7F2",
  muted: "#9AA096",
};

export const FONT = {
  sans: inter.fontFamily,
  serif: serif.fontFamily,
};
