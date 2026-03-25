// ─────────────────────────────────────────────────────────────────────────────
// components/Badges.jsx  —  StatusBadge · PriorityBadge · IssueRow · StatCard
// ─────────────────────────────────────────────────────────────────────────────

import { memo }                       from "react";
import { STATUS_CFG, PRIORITY_CFG }   from "../constants.js";

// ── Status Badge ──────────────────────────────────────────────────────────────
export function StatusBadge({ status }) {
  const cfg = STATUS_CFG[status] ?? STATUS_CFG["open"];
  const statusClass = `badge badge--status-${status}`;
  return (
    <span className={statusClass}>
      {cfg.label}
    </span>
  );
}

// ── Priority Badge ────────────────────────────────────────────────────────────
export function PriorityBadge({ priority }) {
  const cfg = PRIORITY_CFG[priority] ?? PRIORITY_CFG["medium"];
  const priorityClass = `badge badge--priority-${priority}`;
  return (
    <span className={priorityClass}>
      {cfg.label}
    </span>
  );
}

// ── Issue Row (memoised to avoid unnecessary re-renders) ──────────────────────
export const IssueRow = memo(function IssueRow({ issue, onClick }) {
  return (
    <div className="issue-row" onClick={() => onClick(issue)}>
      <div className="issue-row-id">      {issue.id}       </div>
      <div className="issue-row-title">   {issue.title}    </div>
      <StatusBadge   status={issue.status}   />
      <PriorityBadge priority={issue.priority} />
      <div className="issue-row-cat">     {issue.category} </div>
      <div className="issue-row-assignee">{issue.assignee} </div>
    </div>
  );
});

// ── Stat Card ─────────────────────────────────────────────────────────────────
export function StatCard({ label, value, color, sub }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div className="stat-card-label">{label}</div>
        <div className="stat-card-value" style={{ "--stat-color": color }}>{value}</div>
      </div>
      {sub !== undefined && (
        <div className="stat-card-sub">{sub} of total</div>
      )}
    </div>
  );
}
