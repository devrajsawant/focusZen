"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, CheckCircle2, Circle, Plus, Search, Sparkles, Trash2 } from "lucide-react";

type Priority = "high" | "medium" | "low";
type Task = { id: number; title: string; priority: Priority; done: boolean };
const priorityLabel: Record<Priority, string> = { high: "High", medium: "Medium", low: "Low" };

export default function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>([]); const [title, setTitle] = useState(""); const [priority, setPriority] = useState<Priority>("medium"); const [query, setQuery] = useState(""); const [filter, setFilter] = useState<"all" | Priority>("all");
  useEffect(() => { const saved = localStorage.getItem("focuszen-tasks"); if (saved) setTasks(JSON.parse(saved)); }, []);
  useEffect(() => { localStorage.setItem("focuszen-tasks", JSON.stringify(tasks)); }, [tasks]);
  const addTask = () => { const cleanTitle = title.trim(); if (!cleanTitle) return; setTasks((current) => [{ id: Date.now(), title: cleanTitle, priority, done: false }, ...current]); setTitle(""); setPriority("medium"); };
  const visibleTasks = useMemo(() => tasks.filter((task) => filter === "all" || task.priority === filter).filter((task) => task.title.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => Number(a.done) - Number(b.done) || ["high", "medium", "low"].indexOf(a.priority) - ["high", "medium", "low"].indexOf(b.priority)), [tasks, filter, query]);
  const openCount = tasks.filter((task) => !task.done).length; const highCount = tasks.filter((task) => task.priority === "high" && !task.done).length;
  return <div className="zen-page"><div className="zen-shell">
    <header className="zen-header"><div><div className="eyebrow"><Sparkles size={14} /> Focus mode</div><h1>Today, made lighter.</h1><p>Keep the important things close and let the rest wait.</p></div><div className="stat-card"><strong>{openCount}</strong><span>open tasks</span></div></header>
    <section className="task-composer"><div className="composer-icon"><Plus size={20} /></div><input value={title} onChange={(event) => setTitle(event.target.value)} onKeyDown={(event) => event.key === "Enter" && addTask()} placeholder="What needs your attention?" aria-label="Task title" /><div className="priority-picker" aria-label="Task priority">{(["low", "medium", "high"] as Priority[]).map((value) => <button key={value} type="button" className={priority === value ? `selected ${value}` : ""} onClick={() => setPriority(value)}>{priorityLabel[value]}</button>)}</div><button className="add-button" onClick={addTask} aria-label="Add task"><Check size={18} /> Add task</button></section>
    <div className="task-toolbar"><div className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks" aria-label="Search tasks" /></div><div className="filter-tabs">{(["all", "high", "medium", "low"] as const).map((value) => <button key={value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>{value === "all" ? "All tasks" : priorityLabel[value]}</button>)}</div></div>
    <div className="high-focus"><div className="high-icon">!</div><div><strong>{highCount ? `${highCount} high priority ${highCount === 1 ? "task" : "tasks"} need you` : "Nothing urgent right now"}</strong><span>{highCount ? "Start here to make real progress." : "A clear mind is a productive mind."}</span></div></div>
    <section className="task-list"><div className="section-heading"><div><span className="eyebrow">Your list</span><h2>{filter === "all" ? "All tasks" : `${priorityLabel[filter]} priority`}</h2></div><span className="task-count">{visibleTasks.length} {visibleTasks.length === 1 ? "task" : "tasks"}</span></div>{visibleTasks.length === 0 ? <div className="empty-state"><CheckCircle2 size={34} /><h3>Your list is clear</h3><p>Add a task above and make space for what matters.</p></div> : <ul>{visibleTasks.map((task) => <li key={task.id} className={`task-row ${task.done ? "completed" : ""}`}><button className="check-button" onClick={() => setTasks((current) => current.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))} aria-label={task.done ? "Mark task open" : "Complete task"}>{task.done ? <CheckCircle2 size={23} /> : <Circle size={23} />}</button><span className="task-title">{task.title}</span><span className={`priority-dot ${task.priority}`}></span><span className={`priority-text ${task.priority}`}>{priorityLabel[task.priority]}</span><button className="delete-button" onClick={() => setTasks((current) => current.filter((item) => item.id !== task.id))} aria-label="Delete task"><Trash2 size={17} /></button></li>)}</ul>}</section>
  </div></div>;
}
