import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en";
import ar from "./ar";

export const supportedLngs = ["en", "ar"] as const;
export type SupportedLng = (typeof supportedLngs)[number];

const STORAGE_KEY = "lithos.lang";

function detectInitialLang(): SupportedLng {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "en" || saved === "ar") return saved;
  const nav = window.navigator.language.toLowerCase();
  return nav.startsWith("ar") ? "ar" : "en";
}

const initial = detectInitialLang();
if (typeof document !== "undefined") {
  document.documentElement.lang = initial;
  document.documentElement.dir = initial === "ar" ? "rtl" : "ltr";
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: initial,
  fallbackLng: "en",
  supportedLngs: supportedLngs as unknown as string[],
  interpolation: { escapeValue: false },
  returnObjects: true,
});

export function setLanguage(lng: SupportedLng) {
  i18n.changeLanguage(lng);
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, lng);
    document.documentElement.lang = lng;
    document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
  }
}

export default i18n;
