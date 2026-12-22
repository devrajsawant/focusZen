"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type ThemeName = "default" | "dark" | "moonlight" | "candy";

type Preferences = {
  name: string;
  theme: ThemeName;
};

type PreferencesContextValue = Preferences & {
  setName: (name: string) => void;
  setTheme: (theme: ThemeName) => void;
};

const defaultPreferences: Preferences = { name: "", theme: "default" };
const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("focuszen-preferences");
    if (saved) {
      try {
        setPreferences({ ...defaultPreferences, ...JSON.parse(saved) });
      } catch {
        localStorage.removeItem("focuszen-preferences");
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("focuszen-preferences", JSON.stringify(preferences));
    document.documentElement.dataset.theme = preferences.theme;
  }, [preferences, ready]);

  const value = {
    ...preferences,
    setName: (name: string) => setPreferences((current) => ({ ...current, name })),
    setTheme: (theme: ThemeName) => setPreferences((current) => ({ ...current, theme })),
  };

  return <PreferencesContext.Provider value={value}><div className="theme-decor" aria-hidden="true"><span className="decor-moon" /><span className="decor-cloud decor-cloud-one" /><span className="decor-cloud decor-cloud-two" /><span className="decor-star decor-star-one" /><span className="decor-star decor-star-two" /><span className="decor-star decor-star-three" /><span className="decor-star decor-star-four" /><span className="decor-star decor-star-five" /><span className="decor-flower decor-flower-bottom-one" /><span className="decor-flower decor-flower-bottom-two" /><span className="decor-flower decor-flower-bottom-three" /></div>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("usePreferences must be used inside ThemeProvider");
  return context;
}
