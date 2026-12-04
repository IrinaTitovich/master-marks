import { useSeasonTheme } from "@/components/SeasonThemeContext";
import { Flower2, Phone, Snowflake, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const WINTER_PROMO_EXPIRES_AT = new Date("2027-02-26T00:00:00+03:00");
const isWinterPromoActive = () =>
  Date.now() < WINTER_PROMO_EXPIRES_AT.getTime();

const PromoBanner = () => {
  const { season } = useSeasonTheme();
  const [isActive, setIsActive] = useState(isWinterPromoActive);

  useEffect(() => {
    if (!isActive) return;

    const intervalId = window.setInterval(() => {
      setIsActive(isWinterPromoActive());
    }, 60 * 1000);

    return () => window.clearInterval(intervalId);
  }, [isActive]);

  const isSpring = season === "spring";

  if (season === "standard" || (season === "winter" && !isActive)) {
    return null;
  }

  return (
    <section
      className="relative overflow-hidden bg-background py-8"
      aria-label={
        isSpring
          ? "Весеннее специальное предложение"
          : "Зимнее специальное предложение"
      }
    >
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div
          className={`relative mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-2xl border p-6 text-center text-slate-50 sm:flex-row sm:justify-between sm:p-8 sm:text-left ${
            isSpring
              ? "border-emerald-100/20 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 shadow-[0_24px_70px_-28px_rgba(51,85,68,0.75)]"
              : "border-slate-300/25 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-800 shadow-[0_24px_70px_-28px_rgba(15,35,70,0.8)]"
          }`}
        >
          <div
            className={`absolute inset-0 ${
              isSpring
                ? "bg-[radial-gradient(circle_at_16%_18%,rgba(190,216,163,0.17),transparent_24%),radial-gradient(circle_at_86%_82%,rgba(250,204,112,0.14),transparent_25%)]"
                : "bg-[radial-gradient(circle_at_16%_18%,rgba(255,255,255,0.16),transparent_24%),radial-gradient(circle_at_86%_82%,rgba(245,198,92,0.14),transparent_25%)]"
            }`}
            aria-hidden="true"
          />
          <Sparkles
            className={`absolute right-[9%] top-5 h-5 w-5 ${
              isSpring ? "text-yellow-200/45" : "text-amber-200/50"
            }`}
            aria-hidden="true"
          />
          <span
            className="absolute left-[8%] top-6 h-1 w-1 rounded-full bg-slate-100/80 shadow-[42px_35px_0_rgba(252,211,77,0.55),180px_8px_0_rgba(255,255,255,0.5),300px_48px_0_rgba(226,232,240,0.55),510px_2px_0_rgba(252,211,77,0.45),650px_50px_0_rgba(255,255,255,0.55)]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border bg-white/10 backdrop-blur-sm ${
                isSpring
                  ? "border-emerald-100/25 text-emerald-100 shadow-[0_0_30px_rgba(167,243,208,0.16)]"
                  : "border-slate-200/25 text-slate-100 shadow-[0_0_30px_rgba(219,234,254,0.18)]"
              }`}
            >
              {isSpring ? (
                <Flower2 className="h-8 w-8 stroke-[1.4]" aria-hidden="true" />
              ) : (
                <Snowflake className="h-8 w-8 stroke-[1.4]" aria-hidden="true" />
              )}
            </div>

            <div>
              <div
                className={`mb-2 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
                  isSpring
                    ? "border-emerald-200/25 bg-emerald-100/10 text-emerald-100"
                    : "border-amber-200/25 bg-amber-100/10 text-amber-200"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {isSpring ? "Весенний сезон" : "Праздничные условия"}
              </div>
              <h2 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
                {isSpring
                  ? "Весенний старт: успейте подготовить проект к началу стройки"
                  : "Зимний проект — старт стройки весной"}
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-200/85 sm:text-lg">
                {isSpring
                  ? "Закажите архитектурно-строительный проект сейчас, чтобы получить согласования и выйти на стройплощадку в разгар теплого сезона."
                  : "Закажите индивидуальный или готовый проект зимой по специальным праздничным условиям и начните строительство без задержек в новом сезоне."}
              </p>
            </div>
          </div>

          <a
            href="tel:+375296745773"
            className={`relative z-10 inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md border px-6 py-3 text-base font-semibold text-slate-950 transition-all hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isSpring
                ? "border-yellow-100/35 bg-yellow-200 shadow-[0_8px_28px_-10px_rgba(253,224,71,0.55)] hover:bg-yellow-100 focus-visible:ring-yellow-100 focus-visible:ring-offset-emerald-950"
                : "border-amber-200/35 bg-amber-300 shadow-[0_8px_28px_-10px_rgba(252,211,77,0.7)] hover:bg-amber-200 focus-visible:ring-amber-200 focus-visible:ring-offset-blue-950"
            }`}
          >
            Позвонить
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
