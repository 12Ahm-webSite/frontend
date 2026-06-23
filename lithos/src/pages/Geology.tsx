import { useTranslation } from "react-i18next";
import PageShell from "../components/ui/PageShell";
import { BG_IMAGE_2, BG_IMAGE_1 } from "../constants/images";

export default function GeologyPage() {
  const { t } = useTranslation();
  const chapters = t("geology.chapters", { returnObjects: true }) as Array<{
    tag: string;
    title: string;
    body: string;
  }>;

  return (
    <>
      <PageShell
        image={BG_IMAGE_2}
        kicker={t("geology.kicker")}
        title={t("geology.title")}
        intro={t("geology.intro")}
        cta={t("geology.cta")}
        ctaTo="/geology"
      />

      {/* Alternating chapter rows */}
      <section className="bg-black py-20 px-6 sm:px-10 md:px-16">
        <div className="max-w-6xl mx-auto flex flex-col gap-10">
          {chapters.map((ch, i) => (
            <article
              key={i}
              className={`grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8 hover:bg-white/[0.04] transition-colors ${
                i % 2 === 1 ? "md:[direction:rtl]" : ""
              }`}
            >
              <div className="md:col-span-3 md:[direction:ltr]">
                <span className="text-xs uppercase tracking-[0.3em] text-[#e8702a]">
                  {ch.tag}
                </span>
              </div>
              <div className="md:col-span-9 md:[direction:ltr]">
                <h2 className="font-playfair italic text-3xl sm:text-4xl text-white leading-tight">
                  {ch.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl">
                  {ch.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Wide photo strip */}
      <section className="relative h-[55vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" aria-hidden="true" />
        <div className="relative z-10 h-full flex items-end p-8 md:p-16">
          <p className="text-white/85 text-sm sm:text-base max-w-md">
            {t("geology.intro")}
          </p>
        </div>
      </section>
    </>
  );
}