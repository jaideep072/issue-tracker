// ─── DASHBOARD VIEW ───────────────────────────────────────────────────────────
import { StatCard, IssueRow } from "../components/Badges.jsx";
import { PRIORITY_CFG } from "../constants.js";

export default function DashboardView({ issues, onViewIssue, onNavigate }) {
  const total         = issues.length;
  const openCount     = issues.filter(i => i.status === "open").length;
  const inProgCount   = issues.filter(i => i.status === "in-progress").length;
  const resolvedCount = issues.filter(i => i.status === "resolved").length;
  const closedCount   = issues.filter(i => i.status === "closed").length;

  const recentIssues = [...issues]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 6);

  return (
    <div className="view">
      <div className="view-header">
        <div>
          <h1 className="view-title">Dashboard</h1>
          <p className="view-subtitle">Overview of all issues and recent activity</p>
        </div>
        <button className="btn-create" onClick={() => onNavigate("create")}>
          + New Issue
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <StatCard label="Total Issues"  value={total}         color="var(--text)" />
        <StatCard label="To Be Solved"  value={openCount}     color="var(--yellow)" sub={`${Math.round(openCount/total*100)}%`} />
        <StatCard label="In Progress"   value={inProgCount}   color="var(--accent)" sub={`${Math.round(inProgCount/total*100)}%`} />
        <StatCard label="Solved"        value={resolvedCount} color="var(--green)"  sub={`${Math.round(resolvedCount/total*100)}%`} />
        <StatCard label="Closed"        value={closedCount}   color="var(--text-muted)" sub={`${Math.round(closedCount/total*100)}%`} />
      </div>

      {/* Priority breakdown */}
      <div className="priority-breakdown">
        <div className="section-header">
          <h2 className="section-title">Priority Breakdown</h2>
        </div>
        <div className="priority-row">
          {["critical","high","medium","low"].map(p => {
            const count = issues.filter(i => i.priority === p).length;
            const pct   = Math.round(count / total * 100);
            const cfg   = PRIORITY_CFG[p];
            return (
              <div key={p} className="priority-card">
                <div className="priority-label">{p}</div>
                <div className="priority-bar">
                  <div className="priority-filled" style={{ "--pct": `${pct}%`, "--priority-color": cfg.color }} />
                </div>
                <div className="priority-row-bottom">
                  <span className="priority-count" style={{ "--priority-color": cfg.color }}>{count}</span>
                  <span className="priority-pct">{pct}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent issues table */}
      <div className="section-header">
        <h2 className="section-title">Recent Activity</h2>
      </div>
      <div className="issues-table">
        <div className="table-head">
          <div>ID</div><div>Title</div><div>Status</div><div>Priority</div><div>Category</div><div>Assignee</div>
        </div>
        {recentIssues.map(issue => (
          <IssueRow key={issue.id} issue={issue} onClick={onViewIssue} />
        ))}
      </div>
    </div>
  );
}
