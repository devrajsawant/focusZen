"use client";

import React, { useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { useHabits } from "../habitContext";

export default function HabitManager() {
  const { habits, addHabit, deleteHabit, editHabit } = useHabits();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const reset = () => {
    setName("");
    setDescription("");
    setEditingId(null);
    setFormOpen(false);
  };
  const openForm = (habit?: {
    id: string;
    name: string;
    description?: string;
  }) => {
    setEditingId(habit?.id || null);
    setName(habit?.name || "");
    setDescription(habit?.description || "");
    setFormOpen(true);
  };
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    if (editingId)
      editHabit(editingId, name.trim(), description.trim() || undefined);
    else addHabit(name.trim(), description.trim() || undefined);
    reset();
  };
  return (
    <div className="manager-panel">
      <div className="manager-toolbar">
        <div>
          <span className="eyebrow">
            {habits.length} {habits.length === 1 ? "habit" : "habits"}
          </span>
          <p>Keep the routine simple and repeatable.</p>
        </div>
        <button className="manager-add" onClick={() => openForm()}>
          <Plus size={16} /> Add habit
        </button>
      </div>
      {habits.length ? (
        <div className="manager-list">
          {habits.map((habit) => (
            <div className="manager-row" key={habit.id}>
              <div>
                <strong>{habit.name}</strong>
                {habit.description && <span>{habit.description}</span>}
              </div>
              <div className="manager-actions">
                <button
                  onClick={() => openForm(habit)}
                  aria-label={`Edit ${habit.name}`}
                >
                  <Pencil size={16} />
                </button>
                <button
                  className="danger"
                  onClick={() => deleteHabit(habit.id)}
                  aria-label={`Delete ${habit.name}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="manager-empty">
          No habits yet. Start with one small thing.
        </div>
      )}
      {formOpen && (
        <div className="habit-form-wrap">
          <form onSubmit={submit}>
            <div className="form-heading">
              <div>
                <span className="eyebrow">
                  {editingId ? "Update" : "New habit"}
                </span>
                <h3>{editingId ? "Refine your habit" : "Add a habit"}</h3>
              </div>
              <button type="button" onClick={reset} aria-label="Close form">
                <X size={18} />
              </button>
            </div>
            <label>
              Habit name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Read for 20 minutes"
                autoFocus
              />
            </label>
            <div className="form-actions">
              <button
                type="button"
                className="secondary-action"
                onClick={reset}
              >
                Cancel
              </button>
              <button type="submit" className="primary-action">
                {editingId ? "Save habit" : "Add habit"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
