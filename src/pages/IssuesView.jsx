// ─── ISSUES LIST VIEW ─────────────────────────────────────────────────────────
import { useState, useMemo } from "react";
import { IssueRow } from "../components/Badges.jsx";

export default function IssuesView({ issues, onViewIssue, onNavigate }) {
  const [search, setSearch]                 = useState("");
  const [statusFilter, setStatusFilter]     = useState("all-issues");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const filtered = useMemo(() => {
    return issues.filter(issue => {
      const q = search.toLowerCase();
      const matchSearch   = issue.title.toLowerCase().includes(q) || issue.id.toLowerCase().includes(q) || issue.assignee.toLowerCase().includes(q);
      const matchStatus   = statusFilter   === "all-issues" || issue.status   === statusFilter;
      const matchPriority = priorityFilter === "all"        || issue.priority === priorityFilter;
      return matchSearch && matchStatus && matchPriority;
    });
  }, [issues, search, statusFilter, priorityFilter]);

  return (
    <div className="view">
      <div className="view-header">
        <div>
          <h1 className="view-title">All Issues</h1>
          <p className="view-subtitle">{filtered.length} issue{filtered.length !== 1 ? "s" : ""} found</p>
        </div>
        <button className="btn-create" onClick={() => onNavigate("create")}>
          + New Issue
        </button>
      </div>

      <div className="filters-bar">
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by title, ID, or assignee..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select className="filter-select" value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
          <option value="all">All Priority</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="status-tabs">
        {[
          { key: "all-issues",  label: "All Issues"    },
          { key: "open",        label: "To Be Solved"  },
          { key: "in-progress", label: "In Progress"   },
          { key: "resolved",    label: "Solved"        },
          { key: "closed",      label: "Closed Issues" },
        ].map(tab => {
          const count = tab.key === "all-issues"
            ? issues.length
            : issues.filter(i => i.status === tab.key).length;
          return (
            <button
              key={tab.key}
              className={`status-tab ${statusFilter === tab.key ? "active" : ""}`}
              onClick={() => setStatusFilter(tab.key)}
            >
              {tab.label}
              <span className="tab-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="issues-table">
        <div className="table-head">
          <div>ID</div><div>Title</div><div>Status</div><div>Priority</div><div>Category</div><div>Assignee</div>
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state">No issues match your current filters.</div>
        ) : (
          filtered.map(issue => (
            <IssueRow key={issue.id} issue={issue} onClick={onViewIssue} />
          ))
        )}
      </div>
    </div>
  );
}
