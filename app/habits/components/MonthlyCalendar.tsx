"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { useHabits } from "../habitContext";

export default function MonthlyCalendar() {
  const { habits, weeklyProgress, getMonthlyProgress } = useHabits();
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;
  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDay = new Date(year, month - 1, 1).getDay();
  const days = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];
  const moveMonth = (amount: number) =>
    setCurrentDate(
      (date) => new Date(date.getFullYear(), date.getMonth() + amount, 1),
    );
  if (!habits.length)
    return (
      <section className="month-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A wider view</span>
            <h2>Monthly overview</h2>
          </div>
        </div>
        <div className="habit-empty">
          <CalendarDays size={26} />
          <p>Your monthly pattern will appear here.</p>
        </div>
      </section>
    );

  return (
    <section className="month-section">
      <div className="section-heading habit-section-heading">
        <div>
          <span className="eyebrow">A wider view</span>
          <h2>Monthly overview</h2>
        </div>
        <div className="week-nav">
          <button onClick={() => moveMonth(-1)} aria-label="Previous month">
            <ChevronLeft size={17} />
          </button>
          <span>{monthName}</span>
          <button onClick={() => moveMonth(1)} aria-label="Next month">
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
      <div className="month-grid">
        {habits.map((habit) => {
          const progress = getMonthlyProgress(habit.id, year, month);
          const completed = Object.values(
            weeklyProgress[habit.id] || {},
          ).filter(Boolean).length;
          return (
            <article className="month-card" key={habit.id}>
              <div className="month-card-heading">
                <div>
                  <strong>{habit.name}</strong>
                  <small>{completed} days completed</small>
                </div>
              </div>
              <div className="calendar-weekdays">
                {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                  <span key={`${day}-${index}`}>{day}</span>
                ))}
              </div>
              <div className="month-days">
                {days.map((day, index) => {
                  if (!day) return <i key={`empty-${index}`} />;
                  const date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                  return (
                    <span
                      key={date}
                      className={progress[date] ? "complete" : ""}
                      title={date}
                    >
                      {day}
                    </span>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
