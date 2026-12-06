"use client";

import React, { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Circle } from "lucide-react";
import { useHabits } from "../habitContext";

export default function WeeklyTable() {
  const { habits, weeklyProgress, getWeeklyProgress, toggleHabitCompletion } = useHabits();
  const [currentWeekStart, setCurrentWeekStart] = useState(() => { const now = new Date(); const day = now.getDay(); const diff = now.getDate() - day + (day === 0 ? -6 : 1); const monday = new Date(now.setDate(diff)); return monday.toISOString().split("T")[0]; });
  const weekDates = Array.from({ length: 7 }, (_, index) => { const date = new Date(currentWeekStart); date.setDate(date.getDate() + index); return date.toISOString().split("T")[0]; });
  const moveWeek = (amount: number) => { const date = new Date(currentWeekStart); date.setDate(date.getDate() + amount * 7); setCurrentWeekStart(date.toISOString().split("T")[0]); };
  const formatRange = `${new Date(weekDates[0]).toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${new Date(weekDates[6]).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;

  return <section className="week-card"><div className="section-heading habit-section-heading"><div><span className="eyebrow">Your rhythm</span><h2>This week</h2></div><div className="week-nav"><button onClick={() => moveWeek(-1)} aria-label="Previous week"><ChevronLeft size={17} /></button><span>{formatRange}</span><button onClick={() => moveWeek(1)} aria-label="Next week"><ChevronRight size={17} /></button></div></div>
    {habits.length === 0 ? <div className="habit-empty"><Circle size={26} /><p>Add your first habit to start checking in.</p></div> : <div className="week-grid"><div className="week-grid-head"><span>Habit</span>{weekDates.map((date) => <span key={date}><b>{new Date(date).toLocaleDateString("en-US", { weekday: "short" }).slice(0, 2)}</b><small>{new Date(date).getDate()}</small></span>)}</div>{habits.map((habit) => { const progress = getWeeklyProgress(habit.id, currentWeekStart); const completed = Object.values(weeklyProgress[habit.id] || {}).filter(Boolean).length; return <div className="habit-week-row" key={habit.id}><div className="habit-name"><div><strong>{habit.name}</strong><small>{completed} days completed</small></div></div>{weekDates.map((date) => { const isDone = progress[date]; return <button key={date} className={`day-check ${isDone ? "done" : ""}`} onClick={() => toggleHabitCompletion(habit.id, date)} aria-label={`${habit.name} ${date}`} >{isDone ? <Check size={14} strokeWidth={3} /> : null}</button>; })}</div>; })}</div>}
  </section>;
}
