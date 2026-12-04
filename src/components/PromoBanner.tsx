import { Phone, Snowflake, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const WINTER_PROMO_EXPIRES_AT = new Date("2027-02-26T00:00:00+03:00");
const isWinterPromoActive = () =>
  Date.now() < WINTER_PROMO_EXPIRES_AT.getTime();

const PromoBanner = () => {
  const [isActive, setIsActive] = useState(isWinterPromoActive);

  useEffect(() => {
    if (!isActive) return;

    const intervalId = window.setInterval(() => {
      setIsActive(isWinterPromoActive());
    }, 60 * 1000);

    return () => window.clearInterval(intervalId);
  }, [isActive]);

  if (!isActive) {
    return null;
  }

  return (
    <section
      className="relative overflow-hidden bg-background py-8"
      aria-label="Зимнее специальное предложение"
    >
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 overflow-hidden rounded-2xl border border-slate-300/25 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-800 p-6 text-center text-slate-50 shadow-[0_24px_70px_-28px_rgba(15,35,70,0.8)] sm:flex-row sm:justify-between sm:p-8 sm:text-left">
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(255,255,255,0.16),transparent_24%),radial-gradient(circle_at_86%_82%,rgba(245,198,92,0.14),transparent_25%)]"
            aria-hidden="true"
          />
          <Sparkles
            className="absolute right-[9%] top-5 h-5 w-5 text-amber-200/50"
            aria-hidden="true"
          />
          <span
            className="absolute left-[8%] top-6 h-1 w-1 rounded-full bg-slate-100/80 shadow-[42px_35px_0_rgba(252,211,77,0.55),180px_8px_0_rgba(255,255,255,0.5),300px_48px_0_rgba(226,232,240,0.55),510px_2px_0_rgba(252,211,77,0.45),650px_50px_0_rgba(255,255,255,0.55)]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-slate-200/25 bg-white/10 text-slate-100 shadow-[0_0_30px_rgba(219,234,254,0.18)] backdrop-blur-sm">
              <Snowflake className="h-8 w-8 stroke-[1.4]" aria-hidden="true" />
            </div>

            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-100/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-amber-200">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Праздничные условия
              </div>
              <h2 className="font-serif text-2xl font-bold leading-tight text-white sm:text-3xl">
                Зимний проект — старт стройки весной
              </h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-200/85 sm:text-lg">
                Закажите индивидуальный или готовый проект зимой по специальным
                праздничным условиям и начните строительство без задержек в
                новом сезоне.
              </p>
            </div>
          </div>

          <a
            href="tel:+375296745773"
            className="relative z-10 inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-md border border-amber-200/35 bg-amber-300 px-6 py-3 text-base font-semibold text-slate-950 shadow-[0_8px_28px_-10px_rgba(252,211,77,0.7)] transition-all hover:scale-[1.03] hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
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
