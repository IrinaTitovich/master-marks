import { createContext, useContext } from "react";

export type Season = "winter" | "spring" | "standard";
export type SeasonMode = "auto" | "winter" | "spring" | "off";

export type SeasonThemeContextValue = {
  season: Season;
  mode: SeasonMode;
  setMode: (mode: SeasonMode) => void;
};

export const SeasonThemeContext =
  createContext<SeasonThemeContextValue | null>(null);

export const useSeasonTheme = () => {
  const context = useContext(SeasonThemeContext);

  if (!context) {
    throw new Error("useSeasonTheme must be used within SeasonThemeProvider");
  }

  return context;
};
