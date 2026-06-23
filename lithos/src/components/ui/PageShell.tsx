import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Props = {
  image: string;
  kicker: string;
  title: string;
  intro: string;
  cta?: string;
  ctaTo?: string;
};

/**
 * PageShell — reusable hero+content frame for sub-pages.
 * Parallax background image, fade-in title, and a footer CTA strip.
 */
export default function PageShell({ image, kicker, title, intro, cta, ctaTo }: Props) {
  const { t, i18n } = useTranslation();
  const isRtl = (i18n.resolvedLanguage ?? i18n.language) === "ar";
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-black" style={{ height: "100dvh" }}>
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat will-change-transform"
          style={{
            backgroundImage: `url(${image})`,
            transform: `translate3d(0, ${scrollY * 0.35}px, 0) scale(${1 + Math.min(scrollY, 600) * 0.0003})`,
          }}
          aria-hidden="true"
        />
        {/* Dark overlays for readability */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/55 to-black/85"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-10 md:px-16 max-w-5xl">
          <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-white/70 mb-4 inline-block hero-anim hero-fade">
            {kicker}
          </span>
          <h1 className="text-white leading-[0.95]">
            <span
              className="block font-playfair italic font-normal text-4xl sm:text-6xl md:text-7xl hero-anim hero-reveal"
              style={{ letterSpacing: "-0.04em", animationDelay: "0.2s" }}
            >
              {title}
            </span>
          </h1>
          <p
            className="mt-6 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl hero-anim hero-fade"
            style={{ animationDelay: "0.55s" }}
          >
            {intro}
          </p>
          {cta && ctaTo && (
            <div className="mt-8 hero-anim hero-fade" style={{ animationDelay: "0.75s" }}>
              <Link
                to={ctaTo}
                className="inline-flex items-center gap-2 bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30"
              >
                <span>{cta}</span>
                {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </Link>
            </div>
          )}
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/60 text-xs uppercase tracking-widest hero-anim hero-fade" style={{ animationDelay: "1s" }}>
          ↓ {t("common.exploreMore")}
        </div>
      </section>
    </div>
  );
}