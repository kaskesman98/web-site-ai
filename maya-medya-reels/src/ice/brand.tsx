import { createContext, useContext } from "react";

// Buz pisti reels'inin marka ayarları. Yeni kulüp için buraya bir ayar ekle.
export type Brand = {
  place: string;
  logo: string; // public/ altındaki şeffaf zeminli logo
  logoSize: number; // logo sahnesindeki genişlik (px)
  accent: string; // vurgu rengi
  onAccent: string; // vurgu renginin üstündeki yazı rengi
  glow: string; // arka plan parıltısı
  phone?: string;
  button: string;
};

export const ICE_ROCKETS: Brand = {
  place: "Tekirdağ Buz Pisti",
  logo: "ice/logo.png",
  logoSize: 900,
  accent: "#0A6CFF",
  onAccent: "#F5F9FF",
  glow: "#0266CE",
  button: "MESAJ AT, YERİNİ AYIRT →",
};

export const BUZUN_KARTALLARI: Brand = {
  place: "Silivrikapı Buz Pisti",
  logo: "kartallar/logo.png",
  logoSize: 780,
  accent: "#F0C123", // gaganın sarısı
  onAccent: "#0B0906",
  glow: "#7F5436", // tüylerin kahvesi
  phone: "0536 845 75 11",
  button: "HEMEN ARA, YERİNİ AYIRT",
};

const BrandContext = createContext<Brand>(ICE_ROCKETS);
export const BrandProvider = BrandContext.Provider;
export const useBrand = () => useContext(BrandContext);
