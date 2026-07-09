import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Languages, Menu, X } from "lucide-react";
import { setLanguage, type SupportedLng } from "../i18n";

type NavKey = "fieldGuides" | "geology" | "plans" | "liveTour";

const navItems: Array<{ key: NavKey; path: string; fallbackLabel: string }> = [
  { key: "fieldGuides", path: "/field-guides", fallbackLabel: "Field Guides" },
  { key: "geology", path: "/geology", fallbackLabel: "Geology" },
  { key: "plans", path: "/plans", fallbackLabel: "Plans" },
  { key: "liveTour", path: "/live-tour", fallbackLabel: "Live Tour" },
];

export default function Nav() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const currentLng = (i18n.resolvedLanguage ?? i18n.language ?? "en") as SupportedLng;
  const isRtl = currentLng === "ar";

  // Close mobile drawer on route change or resize up to desktop.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (menuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [menuOpen]);

  const toggleLang = () => {
    setLanguage(currentLng === "ar" ? "en" : "ar");
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5">
        {/* Left: logo + wordmark */}
        <Link to="/" className="flex items-center gap-2 z-10" aria-label={t("brand.name")}>
          <svg
            width="26"
            height="26"
            viewBox="0 0 256 256"
            fill="#ffffff"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>
          <span className="text-white text-2xl font-playfair italic">{t("brand.name")}</span>
        </Link>

        {/* Center pill (desktop) */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 glass rounded-full px-2 py-2 items-center gap-1">
          <Link
            to="/"
            aria-current={location.pathname === "/" ? "page" : undefined}
            className="pill-link"
          >
            {t("nav.course")}
          </Link>
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.key}
                to={item.path}
                aria-current={active ? "page" : undefined}
                className="pill-link"
              >
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}

          {/* Divider */}
          <span className="mx-1 h-5 w-px bg-white/25" aria-hidden="true" />

          {/* Language switcher */}
          <button
            type="button"
            onClick={toggleLang}
            className="pill-link flex items-center gap-1.5"
            aria-label={t("nav.switchLanguage")}
            title={t("nav.switchLanguage")}
          >
            <Languages size={14} />
            <span>{currentLng === "ar" ? "EN" : "ع"}</span>
          </button>
        </div>

        {/* Right: Sign Up (desktop) */}
        <Link
          to="/signup"
          className="hidden md:inline-block bg-white text-gray-900 text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100 transition-all hover:scale-[1.03] active:scale-95 z-10"
        >
          {t("nav.signUp")}
        </Link>

        {/* Right: mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
          aria-expanded={menuOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full glass text-white z-10"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        className={`md:hidden fixed inset-0 z-[90] transition-opacity duration-200 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        {/* Panel */}
        <div
          className={`absolute top-0 ${
            isRtl ? "left-0" : "right-0"
          } h-full w-[78%] max-w-[320px] bg-black/85 backdrop-blur-xl border-white/10 ${
            isRtl ? "border-r" : "border-l"
          } shadow-2xl flex flex-col p-6 gap-2 transition-transform duration-300 ${
            menuOpen
              ? "translate-x-0"
              : isRtl
              ? "-translate-x-full"
              : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mt-14 mb-4">
            <span className="text-white/60 text-xs uppercase tracking-widest">
              {t("brand.name")}
            </span>
          </div>

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            aria-current={location.pathname === "/" ? "page" : undefined}
            className={`w-full text-${isRtl ? "right" : "left"} px-4 py-3 rounded-xl font-medium text-white/85 hover:bg-white/10`}
          >
            {t("nav.course")}
          </Link>
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.key}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`w-full text-${isRtl ? "right" : "left"} px-4 py-3 rounded-xl transition-colors text-white/85 hover:bg-white/10`}
              >
                {t(`nav.${item.key}`)}
              </Link>
            );
          })}

          <div className="my-3 h-px bg-white/10" />

          <button
            type="button"
            onClick={toggleLang}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-white/85 hover:bg-white/10 transition-colors"
          >
            <Languages size={16} />
            <span>{t("nav.switchLanguage")}</span>
          </button>

          <Link
            to="/signup"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-block text-center btn-primary px-6 py-3 text-sm"
          >
            {t("nav.signUp")}
          </Link>
        </div>
      </div>
    </>
  );
}