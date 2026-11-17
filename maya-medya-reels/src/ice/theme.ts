import { loadFont } from "@remotion/google-fonts/RussoOne";

const russo = loadFont("normal", { weights: ["400"], subsets: ["latin", "latin-ext"] });

// Ice Rockets HC / Selimpaşa buz pisti marka ayarları
export const ICE = {
  name: "Ice Rockets HC",
  place: "Selimpaşa Buz Pisti",
  blue: "#0A6CFF", // logodaki mavinin (#0266CE) ekranda daha parlak hali
  logoBlue: "#0266CE",
  ice: "#DCEEFF",
  bg: "#03060C",
  card: "#0B1424",
  line: "#1A2A44",
  text: "#F5F9FF",
  muted: "#8FA3BF",
  display: russo.fontFamily,
};
