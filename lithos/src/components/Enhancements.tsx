import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

/**
 * Global visual enhancement layer — sits fixed behind everything.
 *
 *  - Film grain: tiny SVG noise background that drifts very slowly,
 *    giving the whole site a subtle cinematic texture.
 *  - Vignette: radial gradient darkening the edges, focuses the eye.
 *
 * Implemented as a single fixed full-viewport wrapper with two
 * absolutely-positioned children. pointer-events: none everywhere
 * so it never intercepts clicks or hover.
 */
export default function GrainVignette() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ contain: "strict" }}
    >
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      {/* Film grain (SVG noise, animated) */}
      <div className="grain absolute inset-0" />
    </div>
  );
}

/**
 * GeologyMarquee — a slow horizontal ticker of geological terms.
 * Sits just under the nav, fixed, so it's always visible without
 * stealing scroll real estate. Pauses on hover.
 */
export function GeologyMarquee() {
  const { t, i18n } = useTranslation();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const isRtl = (i18n.resolvedLanguage ?? i18n.language) === "ar";

  // Translate returns an array of strings (set in i18n files).
  const items = (t("marquee.items", { returnObjects: true }) as string[]) ?? [];

  // Triple the list so the loop is seamless.
  const tripled = [...items, ...items, ...items];

  // Reverse direction for RTL so the visual flow matches reading order.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.animationDirection = isRtl ? "reverse" : "normal";
  }, [isRtl]);

  return (
    <div
      className="fixed top-[68px] sm:top-[76px] left-0 right-0 z-[60] pointer-events-none"
      aria-hidden="true"
    >
      <div className="marquee-mask">
        <div ref={wrapRef} className="marquee-track">
          {tripled.map((s, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-dot" />
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
