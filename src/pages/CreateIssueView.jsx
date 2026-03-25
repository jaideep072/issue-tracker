// ─── CREATE ISSUE VIEW ────────────────────────────────────────────────────────
import { useState } from "react";
import { StatusBadge, PriorityBadge } from "../components/Badges.jsx";

export default function CreateIssueView({ onSubmit, onBack }) {
  const [form, setForm] = useState({
    title: "", description: "", priority: "medium", category: "bug", assignee: ""
  });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  function update(field, val) {
    setForm(f => ({ ...f, [field]: val }));
    setErrors(e => ({ ...e, [field]: "" }));
  }

  function validate() {
    const e = {};
    if (!form.title.trim())       e.title       = "Title is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.assignee.trim())    e.assignee    = "Assignee is required";
    return e;
  }

  async function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    onSubmit(form);
  }

  return (
    <div className="view">
      <div className="view-header">
        <div>
          <h1 className="view-title">Create Issue</h1>
          <p className="view-subtitle">Report a new bug, feature request, or task</p>
        </div>
        <button className="btn-back" onClick={onBack}>← Back</button>
      </div>

      <div className="form-card">
        <div className="form-group">
          <label>Issue Title</label>
          <input type="text" placeholder="Short, clear description of the issue..."
            value={form.title} onChange={e => update("title", e.target.value)}
            className={errors.title ? "error" : ""} />
          {errors.title && <div className="field-error">⚠ {errors.title}</div>}
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Detailed explanation — steps to reproduce, expected vs actual behavior..."
            value={form.description} onChange={e => update("description", e.target.value)}
            className={errors.description ? "error" : ""} rows={5} />
          {errors.description && <div className="field-error">⚠ {errors.description}</div>}
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label>Priority</label>
            <select value={form.priority} onChange={e => update("priority", e.target.value)}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div className="form-group">
            <label>Category</label>
            <select value={form.category} onChange={e => update("category", e.target.value)}>
              <option value="bug">Bug</option>
              <option value="feature">Feature</option>
              <option value="enhancement">Enhancement</option>
              <option value="docs">Docs</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Assignee</label>
          <input type="text" placeholder="Name of the person responsible..."
            value={form.assignee} onChange={e => update("assignee", e.target.value)}
            className={errors.assignee ? "error" : ""} />
          {errors.assignee && <div className="field-error">⚠ {errors.assignee}</div>}
        </div>

        <div className="preview-bar">
          <span className="font-mono text-dim text-xs">Preview:</span>
          <PriorityBadge priority={form.priority} />
          <span className="font-mono text-dim text-xs">{form.category}</span>
          <StatusBadge status="open" />
        </div>

        <button type="button" className="btn-primary" disabled={loading} onClick={handleSubmit}>
          {loading ? <><span className="spinner" />Creating issue...</> : "Create Issue →"}
        </button>
      </div>
    </div>
  );
}
