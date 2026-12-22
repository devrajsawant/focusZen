"use client";

import { Check, Moon, Palette, Sparkles, Sun, UserRound } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { ThemeName, usePreferences } from "@/components/ThemeProvider";

const themes: { id: ThemeName; title: string; description: string; icon: typeof Sun }[] = [
  { id: "default", title: "FocusZen", description: "The calm sage look you already know.", icon: Sun },
  { id: "dark", title: "Dark mode", description: "Minimal, focused, and easy on the eyes.", icon: Moon },
  { id: "moonlight", title: "Moon light", description: "A quiet night sky with soft stars.", icon: Sparkles },
  { id: "candy", title: "Candy view", description: "Pink, playful, and Pinteresty cute.", icon: Palette },
];

export default function SettingsPage() {
  const { name, theme, setName, setTheme } = usePreferences();
  const [draftName, setDraftName] = useState(name);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setDraftName(name);
  }, [name]);

  function saveName(event: FormEvent) {
    event.preventDefault();
    setName(draftName.trim());
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  return <div className="settings-page"><div className="settings-shell">
    <header className="settings-header"><div><div className="eyebrow"><Sparkles size={14} /> Personalize your space</div><h1>Settings</h1><p>Make FocusZen feel a little more like yours.</p></div></header>
    <section className="settings-section"><div className="settings-section-heading"><span className="settings-icon"><UserRound size={17} /></span><div><h2>Your name</h2><p>We’ll use this to make your daily view feel personal.</p></div></div><form className="name-form" onSubmit={saveName}><input aria-label="Your name" value={draftName} onChange={(event) => setDraftName(event.target.value)} placeholder="What should we call you?" maxLength={40} /><button type="submit">{saved ? <><Check size={15} /> Saved</> : "Save name"}</button></form></section>
    <section className="settings-section"><div className="settings-section-heading"><span className="settings-icon"><Palette size={17} /></span><div><h2>Choose a theme</h2><p>Set the mood for your everyday planning.</p></div></div><div className="theme-grid">{themes.map(({ id, title, description, icon: Icon }) => <button key={id} className={`theme-option theme-preview-${id} ${theme === id ? "selected" : ""}`} onClick={() => setTheme(id)} aria-pressed={theme === id}><span className="theme-preview"><Icon size={19} /></span><span className="theme-copy"><strong>{title}</strong><small>{description}</small></span>{theme === id && <span className="theme-check"><Check size={14} /></span>}</button>)}</div></section>
    <div className="settings-tip"><span>✦</span><p><strong>Small steps, big shift.</strong><br />Your preferences are saved on this device.</p></div>
  </div></div>;
}
