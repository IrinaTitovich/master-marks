import { Button } from "@/components/ui/button";
import HeroPetals from "@/components/HeroPetals";
import HeroSnow from "@/components/HeroSnow";
import { useSeasonTheme } from "@/components/SeasonThemeContext";
import type { SeasonMode } from "@/components/SeasonThemeContext";
import VacationAnnouncement from "@/components/VacationAnnouncement";
import {
  ArrowRight,
  Star,
  Snowflake,
  Flower2,
  CircleOff,
  CalendarDays,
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

const seasonOptions: Array<{ mode: SeasonMode; label: string }> = [
  { mode: "auto", label: "Авто по календарю" },
  { mode: "winter", label: "Зима" },
  { mode: "spring", label: "Весна" },
  { mode: "off", label: "Без эффектов" },
];

const Hero = () => {
  const navigate = useNavigate();
  const { season, mode, setMode } = useSeasonTheme();
  const isLocalPreview = import.meta.env.DEV;
  const areSeasonEffectsEnabled = mode !== "off";
  const [isSeasonMenuOpen, setIsSeasonMenuOpen] = useState(false);
  const [showHolidayGreeting, setShowHolidayGreeting] = useState(
    isHolidayGreetingActive
  );

  useEffect(() => {
    if (!showHolidayGreeting) return;

    const intervalId = window.setInterval(() => {
      setShowHolidayGreeting(isHolidayGreetingActive());
    }, 60 * 1000);

    return () => window.clearInterval(intervalId);
  }, [showHolidayGreeting]);

  return (
    <section
      id="hero"
      className="clean-hero relative overflow-hidden scroll-mt-0"
      style={{ contain: "layout style paint" }}
    >
      <div className="absolute inset-0">
        {!skipHeroImage && (
          <picture>
            <source type="image/webp" media="(max-width: 768px)" srcSet={heroImageUrlWebpMobile} />
            <source type="image/webp" media="(min-width: 769px)" srcSet={heroImageUrlWebp} />
            <source media="(max-width: 768px)" srcSet={heroImageUrlMobile} />
            <img
              src={heroImageUrl}
              alt="Архитектурное проектирование домов - профессиональные услуги в Могилеве"
              className="absolute inset-0 w-full h-full object-cover object-[63%_center]"
              width={1920}
              height={1080}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        )}
        <div className="clean-hero-shade absolute inset-0" aria-hidden="true" />
      </div>

      <div className="absolute inset-0 z-[1] opacity-[0.15]" aria-hidden="true">
        <HeroSnow enabled={season === "winter"} />
        <HeroPetals enabled={season === "spring"} />
      </div>

      <div className="clean-hero-content relative z-10">
        <p className="clean-hero-eyebrow">Архитектор-конструктор <span aria-hidden="true">·</span> Могилёв</p>
        <h1 className="clean-hero-title">Проектирование<br />домов</h1>
        <p className="clean-hero-description">
          Более 20 лет опыта в архитектуре и конструировании.<br />
          Полный цикл — от эскиза до архитектурно-строительной документации.
        </p>
        <VacationAnnouncement />
        <div className="clean-hero-actions">
          <a href="tel:+375296745773" className="clean-hero-call">
            Позвонить <ArrowRight className="h-4 w-4 -rotate-45" aria-hidden="true" />
          </a>
          <Button variant="heroOutline" onClick={() => navigate("/projects")} className="clean-hero-projects">
            Выбрать готовый проект
          </Button>
        </div>
        <div className="clean-hero-rating">
          <Star className="h-4 w-4 fill-current text-accent" aria-hidden="true" />
          <strong>5.0</strong><span>в Google</span><span aria-hidden="true">·</span><span>Отзывы клиентов</span>
        </div>
      </div>
      <div className="clean-hero-bottom relative z-10">
        {showHolidayGreeting && season === "winter" ? (
          <p className="flex items-center gap-2.5">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-5 w-5 shrink-0 text-accent" aria-hidden="true">
              <path d="m12 3-5 7h3l-5 7h14l-5-7h3L12 3Z" strokeLinejoin="round" />
              <path d="M12 17v4" />
            </svg>
            <span>С Новым годом и Рождеством! Тепла вашему будущему дому.</span>
          </p>
        ) : <span className="clean-hero-bottom-label">Архитектура и конструкции</span>}
        <span className="clean-hero-bottom-label">Могилёв · Беларусь</span>
      </div>

      <div className="absolute bottom-6 right-4 z-20 sm:bottom-8 sm:right-6">
        {isLocalPreview && isSeasonMenuOpen && (
          <div className="absolute bottom-12 right-0 w-48 overflow-hidden rounded-xl border border-primary-foreground/20 bg-primary/90 p-1.5 text-sm text-primary-foreground shadow-2xl backdrop-blur-xl">
            {seasonOptions.map((option) => (
              <button
                key={option.mode}
                type="button"
                onClick={() => {
                  setMode(option.mode);
                  setIsSeasonMenuOpen(false);
                }}
                className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left transition-colors ${
                  mode === option.mode
                    ? "bg-primary-foreground/15 text-primary-foreground"
                    : "text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                }`}
              >
                {option.mode === "auto" && (
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                )}
                {option.mode === "winter" && (
                  <Snowflake className="h-4 w-4" aria-hidden="true" />
                )}
                {option.mode === "spring" && (
                  <Flower2 className="h-4 w-4" aria-hidden="true" />
                )}
                {option.mode === "off" && (
                  <CircleOff className="h-4 w-4" aria-hidden="true" />
                )}
                {option.label}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            if (isLocalPreview) {
              setIsSeasonMenuOpen((isOpen) => !isOpen);
              return;
            }
            setMode(areSeasonEffectsEnabled ? "off" : "auto");
          }}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-foreground/25 bg-primary/25 text-primary-foreground/75 backdrop-blur-md transition-all hover:bg-primary/45 hover:text-primary-foreground"
          aria-label={
            isLocalPreview
              ? "Выбрать сезонное оформление"
              : areSeasonEffectsEnabled
                ? "Выключить сезонный эффект"
                : "Включить сезонный эффект"
          }
          aria-expanded={isLocalPreview ? isSeasonMenuOpen : undefined}
          aria-pressed={
            isLocalPreview ? undefined : areSeasonEffectsEnabled
          }
          title={
            isLocalPreview
              ? "Сезонное оформление"
              : areSeasonEffectsEnabled
                ? "Выключить сезонный эффект"
                : "Включить сезонный эффект"
          }
        >
          {season === "winter" && (
            <Snowflake className="h-4 w-4" aria-hidden="true" />
          )}
          {season === "spring" && (
            <Flower2 className="h-4 w-4" aria-hidden="true" />
          )}
          {season === "standard" && (
            <CircleOff className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

    </section>
  );
};

export default Hero;
