// ─── ISSUE DETAIL VIEW ────────────────────────────────────────────────────────
import { useState, useEffect } from "react";
import { StatusBadge, PriorityBadge } from "../components/Badges.jsx";
import { STATUS_CFG, NEXT_STATUS, NEXT_BTN_LABEL } from "../constants.js";

export default function IssueDetailView({ issue, onBack, onStatusChange }) {
  const [current, setCurrent]   = useState(issue);
  const [updating, setUpdating] = useState(false);

  useEffect(() => { setCurrent(issue); }, [issue]);

  async function handleStatusAdvance() {
    const next = NEXT_STATUS[current.status];
    if (!next) return;
    setUpdating(true);
    await new Promise(r => setTimeout(r, 1200));
    const updated = { ...current, status: next, updatedAt: new Date().toISOString().slice(0, 10) };
    setUpdating(false);
    setCurrent(updated);
    onStatusChange(updated);
  }

  const nextStatus = NEXT_STATUS[current.status];
  const nextLabel  = NEXT_BTN_LABEL[current.status];

  return (
    <div className="view">
      <div className="view-header">
        <div>
          <div className="status-sequence">
            <span className="font-mono text-dim text-xs">{current.id}</span>
            <StatusBadge status={current.status} />
            <PriorityBadge priority={current.priority} />
            <span className="status-chip">{current.category}</span>
          </div>
          <h1 className="view-title">{current.title}</h1>
        </div>
        <button className="btn-back" onClick={onBack}>← Back to Issues</button>
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          <div className="detail-card">
            <div className="detail-section-title">Description</div>
            <p className="detail-text">{current.description}</p>
          </div>

          <div className="detail-card">
            <div className="detail-section-title">Status Transition</div>
            <div className="status-sequence">
              {["open","in-progress","resolved","closed"].map((s, idx) => {
                const cfg = STATUS_CFG[s];
                const isDone = ["open","in-progress","resolved","closed"].indexOf(current.status) >= idx;
                return (
                  <div key={s} className="status-step">
                    <div className={`status-chip ${isDone ? "done" : ""}`}>{cfg.label}</div>
                    {idx < 3 && <span className="status-arrow">→</span>}
                  </div>
                );
              })}
            </div>

            {nextStatus ? (
              <button className="btn-primary sm" onClick={handleStatusAdvance} disabled={updating}>
                {updating ? <><span className="spinner" />Updating status...</> : `${nextLabel} →`}
              </button>
            ) : (
              <div className="detail-note">
                This issue is closed. No further transitions available.
              </div>
            )}
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="detail-card">
            <div className="detail-section-title">Details</div>
            <div className="detail-meta">
              <div className="meta-row">
                <span className="meta-key">Assignee</span>
                <span className="meta-val">{current.assignee}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Category</span>
                <span className="meta-val meta-val--capitalize">{current.category}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Priority</span>
                <span className="meta-val"><PriorityBadge priority={current.priority} /></span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Status</span>
                <span className="meta-val"><StatusBadge status={current.status} /></span>
              </div>
              <div className="meta-separator" />
              <div className="meta-row">
                <span className="meta-key">Created</span>
                <span className="meta-val meta-val--mono">{current.createdAt}</span>
              </div>
              <div className="meta-row">
                <span className="meta-key">Updated</span>
                <span className="meta-val meta-val--mono">{current.updatedAt}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
