import {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  SeasonThemeContext,
} from "@/components/SeasonThemeContext";
import type {
  SeasonThemeContextValue,
  Season,
  SeasonMode,
} from "@/components/SeasonThemeContext";

const STORAGE_KEY = "season-theme-mode";

const getCalendarSeason = (date = new Date()): Season => {
  const month = date.getMonth();

  if (month === 11 || month <= 1) return "winter";
  if (month >= 2 && month <= 4) return "spring";
  return "standard";
};

const getInitialMode = (): SeasonMode => {
  try {
    const savedMode = localStorage.getItem(STORAGE_KEY);
    if (import.meta.env.PROD) {
      return savedMode === "off" ? "off" : "auto";
    }

    if (
      savedMode === "auto" ||
      savedMode === "winter" ||
      savedMode === "spring" ||
      savedMode === "off"
    ) {
      return savedMode;
    }
  } catch {
    // Автоматический режим доступен и без localStorage.
  }

  return "auto";
};

export const SeasonThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setModeState] = useState<SeasonMode>(getInitialMode);
  const [calendarSeason, setCalendarSeason] = useState(getCalendarSeason);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCalendarSeason(getCalendarSeason());
    }, 60 * 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const setMode = useCallback((nextMode: SeasonMode) => {
    const safeMode =
      import.meta.env.PROD && nextMode !== "off" ? "auto" : nextMode;

    setModeState(safeMode);
    try {
      localStorage.setItem(STORAGE_KEY, safeMode);
    } catch {
      // Ручной выбор работает до перезагрузки, если хранилище недоступно.
    }
  }, []);

  const value = useMemo<SeasonThemeContextValue>(
    () => ({
      mode,
      setMode,
      season:
        mode === "auto"
          ? calendarSeason
          : mode === "off"
            ? "standard"
            : mode,
    }),
    [calendarSeason, mode, setMode]
  );

  return (
    <SeasonThemeContext.Provider value={value}>
      {children}
    </SeasonThemeContext.Provider>
  );
};
