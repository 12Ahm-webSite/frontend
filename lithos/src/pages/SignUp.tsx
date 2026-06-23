import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BG_IMAGE_1 } from "../constants/images";

export default function SignUp() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isRtl = (i18n.resolvedLanguage ?? i18n.language) === "ar";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid email.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");

    setSubmitting(true);
    // Simulate a network call.
    setTimeout(() => {
      setSubmitting(false);
      navigate("/");
    }, 800);
  };

  return (
    <div
      className="min-h-screen w-full bg-black text-white relative overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      {/* Background image (dimmed) */}
      <div
      // هنا الصورة في صفحة الهبوط
        className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-30"
        style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" aria-hidden="true" />

      {/* Top bar: just a back link. The brand wordmark is already in the fixed Nav. */}
      <header className="relative z-10 flex items-center p-4 sm:p-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white/85 hover:text-white transition-colors text-sm"
        >
          {isRtl ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
          <span>{t("signUp.back")}</span>
        </Link>
      </header>

      {/* Card */}
      <main className="relative z-10 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-7 sm:p-8 shadow-2xl">
          <h1 className="text-3xl sm:text-4xl text-white leading-tight">
            <span className="font-playfair italic">{t("signUp.title")}</span>
          </h1>
          <p className="mt-3 text-sm text-white/70 leading-relaxed">{t("signUp.subtitle")}</p>

          <form onSubmit={onSubmit} className="mt-7 flex flex-col gap-4" noValidate>
            <Field
              label={t("signUp.fullName")}
              type="text"
              value={fullName}
              onChange={setFullName}
              autoComplete="name"
              placeholder="Ada Lovelace"
            />
            <Field
              label={t("signUp.email")}
              type="email"
              value={email}
              onChange={setEmail}
              autoComplete="email"
              placeholder="you@example.com"
            />
            <Field
              label={t("signUp.password")}
              type="password"
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              placeholder="••••••••"
            />
            <Field
              label={t("signUp.confirmPassword")}
              type="password"
              value={confirm}
              onChange={setConfirm}
              autoComplete="new-password"
              placeholder="••••••••"
            />

            {error && (
              <div className="text-sm text-red-300 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 bg-[#e8702a] hover:bg-[#d2611f] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold px-6 py-3 rounded-full transition-all hover:shadow-lg hover:shadow-[#e8702a]/30 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <span className="inline-block w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
              ) : (
                t("signUp.submit")
              )}
            </button>

            <p className="text-xs text-white/55 mt-1 leading-relaxed">{t("signUp.terms")}</p>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-sm text-white/70 flex items-center justify-center gap-2">
            <span>{t("signUp.haveAccount")}</span>
            <a href="#" className="text-[#e8702a] hover:text-[#d2611f] font-medium">
              {t("signUp.signIn")}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

type FieldProps = {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  placeholder?: string;
};

function Field({ label, type, value, onChange, autoComplete, placeholder }: FieldProps) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-widest text-white/60 mb-1.5">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full rounded-xl bg-black/40 border border-white/15 focus:border-white/40 focus:bg-black/55 outline-none px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors"
      />
    </label>
  );
}
