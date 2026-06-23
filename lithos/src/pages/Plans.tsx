import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import PageShell from "../components/ui/PageShell";
import { BG_IMAGE_1 } from "../constants/images";

type Tier = {
  name: string;
  tagline: string;
  features: string[];
  cta: string;
  featured: boolean;
  price: { month: number; year: number };
};

export default function PlansPage() {
  const { t, i18n } = useTranslation();
  const [billing, setBilling] = useState<"month" | "year">("year");
  const tiers = t("plans.tiers", { returnObjects: true }) as Tier[];
  const isRtl = (i18n.resolvedLanguage ?? i18n.language) === "ar";

  return (
    <>
      <PageShell
        image={BG_IMAGE_1}
        kicker={t("plans.kicker")}
        title={t("plans.title")}
        intro={t("plans.intro")}
        cta={t("plans.cta")}
        ctaTo="/plans"
      />

      {/* Billing toggle */}
      <section className="bg-black py-12 px-6 flex justify-center">
        <div className="inline-flex bg-white/5 border border-white/10 rounded-full p-1">
          {(["month", "year"] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBilling(b)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                billing === b
                  ? "bg-white text-gray-900"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {t(`plans.billing.${b}`)}
            </button>
          ))}
        </div>
      </section>

      {/* Pricing cards */}
      <section className="bg-black pb-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => {
            const price = tier.price[billing];
            return (
              <article
                key={i}
                className={`relative rounded-2xl border p-7 flex flex-col gap-5 transition-all duration-300 ${
                  tier.featured
                    ? "border-[#e8702a]/60 bg-gradient-to-b from-[#e8702a]/10 to-transparent scale-[1.02] shadow-2xl shadow-[#e8702a]/10"
                    : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#e8702a] text-white text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full">
                    {isRtl ? "الأكثر اختياراً" : "Most chosen"}
                  </span>
                )}
                <header>
                  <h3 className="font-playfair italic text-3xl text-white">{tier.name}</h3>
                  <p className="mt-1 text-sm text-white/60">{tier.tagline}</p>
                </header>

                <div className="flex items-baseline gap-1.5">
                  <span className="text-5xl font-semibold text-white">${price}</span>
                  <span className="text-sm text-white/55">
                    / {billing === "month" ? "mo" : "yr"}
                  </span>
                </div>

                <ul className="flex flex-col gap-2.5 mt-2">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-white/80">
                      <Check
                        size={16}
                        className={`mt-0.5 shrink-0 ${
                          tier.featured ? "text-[#e8702a]" : "text-white/55"
                        }`}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`mt-auto w-full text-sm font-medium px-5 py-3 rounded-full transition-all ${
                    tier.featured
                      ? "bg-[#e8702a] hover:bg-[#d2611f] text-white hover:scale-[1.02] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30"
                      : "bg-white text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  {tier.cta}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}