import { Button } from "@/components/ui/button";
import HeroSnow from "@/components/HeroSnow";
import VacationAnnouncement from "@/components/VacationAnnouncement";
import {
  ArrowRight,
  Phone,
  Star,
  Award,
  Snowflake,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const base = typeof import.meta.env.BASE_URL === "string" ? import.meta.env.BASE_URL : "/";
const heroImageUrl = base + "hero-architecture.jpg";
const heroImageUrlMobile = base + "hero-architecture-mobile.jpg";
const heroImageUrlWebp = base + "hero-architecture.webp";
const heroImageUrlWebpMobile = base + "hero-architecture-mobile.webp";

declare global {
  interface Window {
    __SKIP_HERO_IMAGE?: boolean;
  }
}

const skipHeroImage = typeof window !== "undefined" && window.__SKIP_HERO_IMAGE === true;
const HOLIDAY_GREETING_EXPIRES_AT = new Date("2027-01-09T00:00:00+03:00");
const isHolidayGreetingActive = () =>
  Date.now() < HOLIDAY_GREETING_EXPIRES_AT.getTime();

const Hero = () => {
  const navigate = useNavigate();
  const [showHolidayGreeting, setShowHolidayGreeting] = useState(
    isHolidayGreetingActive
  );
  const [isSnowEnabled, setIsSnowEnabled] = useState(() => {
    try {
      return localStorage.getItem("hero-snow") !== "off";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!showHolidayGreeting) return;

    const intervalId = window.setInterval(() => {
      setShowHolidayGreeting(isHolidayGreetingActive());
    }, 60 * 1000);

    return () => window.clearInterval(intervalId);
  }, [showHolidayGreeting]);

  const toggleSnow = () => {
    setIsSnowEnabled((currentValue) => {
      const nextValue = !currentValue;
      try {
        localStorage.setItem("hero-snow", nextValue ? "on" : "off");
      } catch {
        // Эффект останется доступен, даже если хранилище браузера отключено.
      }
      return nextValue;
    });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 scroll-mt-0"
      style={{ contain: "layout style paint" }}
    >
      <div className="absolute inset-0 min-h-[100dvh] aspect-[16/9]">
        {!skipHeroImage && (
          <picture>
            <source type="image/webp" media="(max-width: 768px)" srcSet={heroImageUrlWebpMobile} />
            <source type="image/webp" media="(min-width: 769px)" srcSet={heroImageUrlWebp} />
            <source media="(max-width: 768px)" srcSet={heroImageUrlMobile} />
            <img
              src={heroImageUrl}
              alt="Архитектурное проектирование домов - профессиональные услуги в Могилеве"
              className="absolute inset-0 w-full h-full object-cover object-center"
              width={1920}
              height={1080}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" aria-hidden="true" />
      </div>

      <div className="absolute inset-0 z-[1]" aria-hidden="true">
        <HeroSnow enabled={isSnowEnabled} />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-20 sm:py-32 w-full max-w-full overflow-x-hidden">
        <div className="max-w-4xl mx-auto w-full">
          {/* Кто я: min-height резервирует место при FOUT — меньше CLS */}
          <div className="mb-6 sm:mb-8 min-h-[7rem] sm:min-h-[8rem]">
            <p className="text-base sm:text-lg md:text-xl text-primary-foreground/80 font-semibold mb-4 break-words">
              Архитектор-Конструктор • Могилев, Могилевская область, Беларусь
            </p>
            
            {/* Рейтинг Google */}
            <div className="flex flex-wrap items-center gap-4 mb-4 bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-primary-foreground/20">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 sm:h-5 sm:w-5 fill-accent text-accent"
                    />
                  ))}
                </div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-primary-foreground">
                  5.0
                </span>
                <span className="text-sm sm:text-base text-primary-foreground/80">
                  из 5
                </span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Award className="h-4 w-4 sm:h-5 sm:w-5 text-accent" />
                <span className="text-xs sm:text-sm font-semibold">
                  Больше всех отзывов в Google
                </span>
              </div>
            </div>
          </div>

          {/* Чем занимаюсь: min-height резервирует место при смене шрифта (FOUT) — меньше CLS */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 sm:mb-8 leading-tight break-words min-h-[2.5em] sm:min-h-[1.25em]">
            Проектирование домов
          </h1>

          {/* Детали: min-height при FOUT — меньше CLS */}
          <div className="mb-10 sm:mb-12 space-y-4 sm:space-y-5 min-h-[6.5rem] sm:min-h-[7rem]">
            <div className="space-y-0 leading-snug">
              <p className="text-base sm:text-lg md:text-xl text-primary-foreground/90 font-medium break-words">
                Более 20 лет опыта в архитектуре и конструировании
              </p>
              <p className="text-base sm:text-lg text-primary-foreground/80 break-words">
                Превращаю ваши идеи в реальность с вниманием к каждой детали
              </p>
            </div>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <span className="inline-flex items-center text-sm sm:text-base text-primary-foreground/80 bg-primary-foreground/10 px-3 py-1.5 rounded-full">
                Индивидуальное проектирование
              </span>
              <span className="inline-flex items-center text-sm sm:text-base text-primary-foreground/80 bg-primary-foreground/10 px-3 py-1.5 rounded-full">
                Готовые проекты
              </span>
            </div>
          </div>

          <VacationAnnouncement />

          {showHolidayGreeting && (
            <div className="relative mb-5 flex max-w-2xl items-center gap-3 overflow-hidden rounded-xl border border-amber-200/30 bg-gradient-to-r from-primary-foreground/[0.13] via-primary-foreground/[0.08] to-amber-200/[0.12] px-4 py-3.5 text-primary-foreground shadow-[0_14px_38px_-22px_rgba(251,191,36,0.55)] backdrop-blur-md sm:gap-4 sm:px-5">
              <div
                className="absolute -right-8 -top-10 h-24 w-24 rounded-full bg-amber-200/15 blur-2xl"
                aria-hidden="true"
              />
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-slate-950/20 shadow-[0_0_24px_rgba(219,234,254,0.16)]">
                <svg
                  viewBox="0 0 42 46"
                  className="h-10 w-9"
                  aria-hidden="true"
                >
                  <path
                    d="M19 34h4v9h-4z"
                    fill="rgb(120 78 46)"
                  />
                  <path
                    d="M21 3 10 18h6L7 29h8L5 39h32L27 29h8l-9-11h6L21 3Z"
                    fill="rgb(35 92 72)"
                    stroke="rgb(167 243 208 / 0.35)"
                    strokeWidth="1"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 10c3 1 7 1 10 0M12 19c5 2 13 2 18 0M9 30c7 2 17 2 24 0"
                    fill="none"
                    stroke="rgb(248 250 252 / 0.92)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="11" cy="8" r="1" fill="white" opacity=".8" />
                  <circle cx="32" cy="14" r=".8" fill="white" opacity=".65" />
                  <circle cx="7" cy="24" r=".7" fill="white" opacity=".7" />
                </svg>
                <Sparkles
                  className="absolute -right-1 -top-1 h-3 w-3 text-accent"
                  aria-hidden="true"
                />
              </span>
              <p className="relative font-serif text-sm leading-relaxed sm:text-base">
                <span className="font-semibold text-amber-100">
                  С Новым годом и Рождеством!
                </span>{" "}
                Пусть ваш будущий дом будет теплым и уютным.
              </p>
            </div>
          )}

          {/* Что дальше - CTA: резерв высоты при FOUT */}
          <div className="mt-2 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 items-stretch sm:items-center min-h-[4.5rem] sm:min-h-[3.75rem]">
            <a
              href="tel:+375296745773"
              className="inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors bg-accent text-accent-foreground hover:bg-accent/90 shadow-[var(--shadow-elegant)] hover:shadow-[var(--shadow-soft)] hover:scale-105 text-base sm:text-lg px-4 sm:px-8 min-h-[3.25rem] sm:min-h-[3.75rem] w-full sm:w-auto whitespace-normal [&_svg]:shrink-0"
            >
              <Phone className="mr-2 h-5 w-5" />
              Позвонить
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <Button
              variant="heroOutline"
              size="lg"
              onClick={() => navigate("/projects")}
              className="text-base sm:text-lg px-4 sm:px-6 min-h-[3.25rem] sm:min-h-[3.75rem] w-full sm:w-auto whitespace-normal"
            >
              Выбрать готовый проект
            </Button>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={toggleSnow}
        className={`absolute bottom-6 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all sm:bottom-8 sm:right-6 ${
          isSnowEnabled
            ? "border-primary-foreground/25 bg-primary/25 text-primary-foreground/70 hover:bg-primary/40 hover:text-primary-foreground"
            : "border-primary-foreground/15 bg-primary/20 text-primary-foreground/35 hover:text-primary-foreground/70"
        }`}
        aria-label={isSnowEnabled ? "Выключить снег" : "Включить снег"}
        aria-pressed={isSnowEnabled}
        title={isSnowEnabled ? "Выключить снег" : "Включить снег"}
      >
        <Snowflake className="h-4 w-4" aria-hidden="true" />
        {!isSnowEnabled && (
          <span
            className="absolute h-px w-5 rotate-45 bg-current"
            aria-hidden="true"
          />
        )}
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
