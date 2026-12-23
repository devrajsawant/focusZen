"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, Circle, DollarSign, Plus, Sparkles } from "lucide-react";
import { useHabits, HabitProvider } from "../habits/habitContext";
import { usePreferences } from "@/components/ThemeProvider";

type Task = {
  id: number;
  title: string;
  priority: "high" | "medium" | "low";
  done: boolean;
};
type Money = { date: string; amount: number; kind?: "expense" | "credit" };
const todayKey = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const money = (amount: number) =>
  amount >= 100000
    ? `₹${(amount / 100000).toFixed(1).replace(/\.0$/, "")}L`
    : amount >= 1000
      ? `₹${(amount / 1000).toFixed(1).replace(/\.0$/, "")}K`
      : `₹${Math.round(amount)}`;

function DashboardContent() {
  const { habits, weeklyProgress, toggleHabitCompletion } = useHabits();
  const { name } = usePreferences();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [expenses, setExpenses] = useState<Money[]>([]);
  const today = todayKey();
  useEffect(() => {
    const savedTasks = localStorage.getItem("focuszen-tasks");
    const savedExpenses = localStorage.getItem("expenses");
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
  }, []);
  useEffect(() => {
    localStorage.setItem("focuszen-tasks", JSON.stringify(tasks));
  }, [tasks]);
  const weekStart = new Date();
  const day = weekStart.getDay();
  weekStart.setDate(weekStart.getDate() - (day === 0 ? 6 : day - 1));
  weekStart.setHours(0, 0, 0, 0);
  const isInWeek = (date: string) =>
    new Date(`${date}T00:00:00`) >= weekStart &&
    new Date(`${date}T00:00:00`) <= new Date();
  const spending = (items: Money[]) =>
    items
      .filter((item) => (item.kind || "expense") === "expense")
      .reduce((sum, item) => sum + item.amount, 0);
  const todaySpend = spending(expenses.filter((item) => item.date === today));
  const weekSpend = spending(expenses.filter((item) => isInWeek(item.date)));
  const topTasks = useMemo(
    () =>
      tasks
        .filter((task) => !task.done)
        .sort(
          (a, b) =>
            ["high", "medium", "low"].indexOf(a.priority) -
            ["high", "medium", "low"].indexOf(b.priority),
        )
        .slice(0, 5),
    [tasks],
  );
  const habitDone = (habitId: string) =>
    Boolean(weeklyProgress[habitId]?.[today]);
  return (
    <div className="dashboard-page">
      <div className="dashboard-shell">
        <header className="dashboard-header">
          <div>
            <div className="eyebrow">
              <Sparkles size={14} /> Your day
            </div>
            <h1>{name ? `Good to see you, ${name}.` : "Make today count."}</h1>
            <p>A calm view of what matters right now.</p>
          </div>
          <div className="dashboard-header-actions">
            <div className="dashboard-date">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </div>
            <Link
              className="dashboard-expense-button"
              href="/expense?add=1"
              aria-label="Log expense"
              title="Log expense"
            >
              <DollarSign size={19} />
              <Plus size={12} strokeWidth={3} />
            </Link>
          </div>
        </header>
        <section className="dashboard-spend">
          <div>
            <span>Today's spending</span>
            <strong>{money(todaySpend)}</strong>
            <small>Money out today</small>
          </div>
          <div>
            <span>This week</span>
            <strong>{money(weekSpend)}</strong>
            <small>Since Monday</small>
          </div>
        </section>
        <div className="dashboard-columns">
          <div>
            <section className="dashboard-card">
              <div className="dashboard-card-heading">
                <div>
                  <span className="eyebrow">Build your rhythm</span>
                  <h2>Habits for today</h2>
                </div>
                <span className="dashboard-count">
                  {habits.filter((habit) => habitDone(habit.id)).length}/
                  {habits.length}
                </span>
              </div>
              {habits.length ? (
                <div className="dashboard-habits">
                  {habits.map((habit) => (
                    <button
                      className={`dashboard-habit ${habitDone(habit.id) ? "done" : ""}`}
                      key={habit.id}
                      onClick={() => toggleHabitCompletion(habit.id, today)}
                    >
                      <span className="dashboard-check">
                        {habitDone(habit.id) && (
                          <Check size={14} strokeWidth={3} />
                        )}
                      </span>
                      <span>{habit.name}</span>
                      <small>
                        {habitDone(habit.id) ? "Done" : "Tap to complete"}
                      </small>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="dashboard-empty">
                  Add habits to see your daily rhythm here.
                </div>
              )}
            </section>
          </div>
          <div>
            <section className="dashboard-card">
              <div className="dashboard-card-heading">
                <div>
                  <span className="eyebrow">Keep moving</span>
                  <h2>Top tasks</h2>
                </div>
                <span className="dashboard-count">{topTasks.length}</span>
              </div>
              {topTasks.length ? (
                <div className="dashboard-tasks">
                  {topTasks.map((task) => (
                    <div className="dashboard-task" key={task.id}>
                      <button
                        onClick={() =>
                          setTasks((current) =>
                            current.map((item) =>
                              item.id === task.id
                                ? { ...item, done: true }
                                : item,
                            ),
                          )
                        }
                        aria-label="Complete task"
                      >
                        <Circle size={20} />
                      </button>
                      <span>{task.title}</span>
                      <i className={task.priority}></i>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="dashboard-empty">No open tasks. Nice work.</div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <HabitProvider>
      <DashboardContent />
    </HabitProvider>
  );
}
