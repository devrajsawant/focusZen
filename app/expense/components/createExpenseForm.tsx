"use client";

import React from "react";

type RecordKind = "expense" | "credit";
type FormData = { date: string; name: string; amount: number; kind: RecordKind };
type Props = { form: FormData; setForm: React.Dispatch<React.SetStateAction<FormData>>; isEdit: boolean; onSubmit: () => void };

export default function CreateExpenseForm({ form, setForm, isEdit, onSubmit }: Props) {
  return <div className="expense-form"><div className="expense-form-title"><span className="eyebrow">{isEdit ? "Update" : "New entry"}</span><h3>{isEdit ? "Edit record" : "Add a record"}</h3></div><label>Date<input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} /></label><label>What was it for?<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Salary, groceries..." /></label><label>Amount<input type="number" min="0" value={form.amount || ""} onChange={(event) => setForm({ ...form, amount: Number(event.target.value) })} placeholder="₹ 0" /></label><label>Record type</label><div className="expense-type-picker"><button type="button" className={form.kind === "expense" ? "active expense-choice" : ""} onClick={() => setForm({ ...form, kind: "expense" })}><span>−</span> Spent</button><button type="button" className={form.kind === "credit" ? "active credit-choice" : ""} onClick={() => setForm({ ...form, kind: "credit" })}><span>+</span> Credited</button></div><button className="expense-submit" onClick={onSubmit}>{isEdit ? "Save changes" : "Add record"}</button></div>;
}
