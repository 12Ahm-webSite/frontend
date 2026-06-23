import { useTranslation } from "react-i18next";
import { Calendar, Camera, MessageCircle, PlayCircle, Radio } from "lucide-react";
import PageShell from "../components/ui/PageShell";
import { BG_IMAGE_2 } from "../constants/images";

export default function LiveTourPage() {
  const { t } = useTranslation();
  const schedule = t("liveTour.schedule", { returnObjects: true }) as Array<{
    date: string;
    title: string;
    host: string;
  }>;
  const features = t("liveTour.features", { returnObjects: true }) as Array<{
    title: string;
    body: string;
  }>;
  const icons = [Camera, MessageCircle, PlayCircle];

  return (
    <>
      <PageShell
        image={BG_IMAGE_2}
        kicker={t("liveTour.kicker")}
        title={t("liveTour.title")}
        intro={t("liveTour.intro")}
        cta={t("liveTour.cta")}
        ctaTo="/live-tour"
      />

      {/* Schedule + features */}
      <section className="bg-black py-20 px-6 sm:px-10 md:px-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Schedule */}
          <div>
            <div className="flex items-center gap-2 text-[#e8702a] text-xs uppercase tracking-[0.3em] mb-4">
              <Radio size={14} />
              <span>{t("liveTour.next")}</span>
            </div>
            <ul className="flex flex-col gap-4">
              {schedule.map((s, i) => (
                <li
                  key={i}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] p-5 transition-colors flex items-start gap-4"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-[#e8702a]/15 border border-[#e8702a]/30 flex items-center justify-center">
                    <Calendar size={20} className="text-[#e8702a]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-white/55">{s.date}</div>
                    <div className="mt-1 font-playfair italic text-xl text-white leading-tight">
                      {s.title}
                    </div>
                    <div className="mt-1 text-sm text-white/65">Host · {s.host}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-white/55 mb-4">
              {t("common.learnMore")}
            </div>
            <ul className="flex flex-col gap-4">
              {features.map((f, i) => {
                const Icon = icons[i] ?? Camera;
                return (
                  <li
                    key={i}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] p-5 transition-colors flex items-start gap-4"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      <Icon size={20} className="text-white/85" />
                    </div>
                    <div>
                      <h3 className="font-playfair italic text-xl text-white">{f.title}</h3>
                      <p className="mt-1 text-sm text-white/65 leading-relaxed">{f.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}