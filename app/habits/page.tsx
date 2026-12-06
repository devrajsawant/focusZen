"use client";

import React, { useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import { HabitProvider, useHabits } from "./habitContext";
import HabitManager from "./components/HabitManager";
import WeeklyTable from "./components/WeeklyTable";
import MonthlyCalendar from "./components/MonthlyCalendar";

function HabitsContent() {
  const [isHabitManagerOpen, setHabitManagerOpen] = useState(false);
  const { habits, weeklyProgress } = useHabits();
  const today = new Date().toISOString().split("T")[0];
  const completedToday = habits.filter((habit) => weeklyProgress[habit.id]?.[today]).length;

  return <div className="habit-page"><div className="habit-shell">
    <header className="habit-header"><div><div className="eyebrow">Gentle consistency</div><h1>Build days that feel good.</h1><p>A little progress, repeated often.</p></div><button className="habit-manage-button" onClick={() => setHabitManagerOpen(true)} aria-label="Edit habits"><Pencil size={17} /><span>Edit habits</span></button></header>
    <div className="habit-summary"><div className="habit-summary-icon"><Check size={17} /></div><div><strong>{completedToday} of {habits.length} habits checked today</strong><span>{habits.length ? "Keep your rhythm going." : "Add a habit to start your rhythm."}</span></div></div>
    <WeeklyTable />
    <MonthlyCalendar />
  </div>
  {isHabitManagerOpen && <div className="habit-modal-backdrop" onClick={() => setHabitManagerOpen(false)}><div className="habit-modal" onClick={(event) => event.stopPropagation()}><div className="habit-modal-heading"><div><span className="eyebrow">Your routine</span><h2>Manage habits</h2></div><button onClick={() => setHabitManagerOpen(false)} aria-label="Close"><X size={20} /></button></div><HabitManager /></div></div>}
  </div>;
}

export default function HabitTrackerPage() { return <HabitProvider><HabitsContent /></HabitProvider>; }
