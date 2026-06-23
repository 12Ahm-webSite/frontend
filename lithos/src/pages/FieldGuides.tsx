import { useTranslation } from "react-i18next";
import PageShell from "../components/ui/PageShell";
import { MapPin, Clock } from "lucide-react";
import { BG_IMAGE_1, BG_IMAGE_2 } from "../constants/images";

export default function FieldGuidesPage() {
  const { t } = useTranslation();
  const cards = t("fieldGuides.cards", { returnObjects: true }) as Array<{
    title: string;
    region: string;
    level: string;
    blurb: string;
  }>;

  return (
    <>
      <PageShell
        image={BG_IMAGE_1}
        kicker={t("fieldGuides.kicker")}
        title={t("fieldGuides.title")}
        intro={t("fieldGuides.intro")}
        cta={t("fieldGuides.cta")}
        ctaTo="/field-guides"
      />

      {/* Cards */}
      <section className="relative bg-black py-20 px-6 sm:px-10 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <article
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-500 hover:-translate-y-1"
            >
              {/* Gradient photo placeholder built from the brand palette */}
              <div
                className="h-44 w-full bg-gradient-to-br from-stone-700 via-stone-900 to-black relative overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="absolute inset-0 opacity-50 mix-blend-screen"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse at 30% 40%, rgba(232,112,42,0.35), transparent 55%), radial-gradient(ellipse at 70% 80%, rgba(120,90,60,0.4), transparent 60%)",
                  }}
                />
                <div className="absolute bottom-3 left-4 text-white/80 text-xs uppercase tracking-widest">
                  {t(`fieldGuides.levels.${c.level.toLowerCase()}` as never, c.level)}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-playfair italic text-2xl text-white leading-tight">
                  {c.title}
                </h3>
                <div className="mt-2 flex items-center gap-4 text-xs text-white/55">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={12} />
                    {c.region}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={12} />
                    {c.level}
                  </span>
                </div>
                <p className="mt-4 text-sm text-white/70 leading-relaxed">{c.blurb}</p>
                <button
                  type="button"
                  className="mt-5 inline-flex items-center gap-1.5 text-[#e8702a] hover:text-[#d2611f] text-sm font-medium transition-colors"
                >
                  {t("common.learnMore")} →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Spotlight ribbon — reuse the home reveal mechanic at lower intensity */}
      <SpotlightRibbon />
    </>
  );
}

function SpotlightRibbon() {
  const { t } = useTranslation();
  return (
    <section className="relative h-[60vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE_2})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
      <div className="relative z-10 h-full flex items-center justify-center px-6">
        <p className="font-playfair italic text-3xl sm:text-5xl text-white text-center max-w-3xl leading-tight">
          {t("common.exploreMore")} — {t("fieldGuides.kicker")}
        </p>
      </div>
    </section>
  );
}