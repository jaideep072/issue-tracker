// ─────────────────────────────────────────────────────────────────────────────
// components/Sidebar.jsx  —  Left navigation sidebar
// ─────────────────────────────────────────────────────────────────────────────

export default function Sidebar({ currentView, onNavigate, issues, onLogout }) {
  const openCount     = issues.filter(i => i.status === "open").length;
  const inProgCount   = issues.filter(i => i.status === "in-progress").length;
  const criticalCount = issues.filter(i => i.priority === "critical").length;

  const navItems = [
    { id: "home",      label: "Home",       icon: "⌂"             },
    { id: "dashboard", label: "Dashboard",  icon: "⊞"             },
    { id: "issues",    label: "All Issues", icon: "≡", badge: issues.length },
    { id: "create",    label: "New Issue",  icon: "+"             },
  ];

  return (
    <div className="sidebar">

      {/* ── Logo ─────────────────────────────────────────────────────────── */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="2" fill="none" />
          </svg>
        </div>
        <div className="logo-text">
          <span className="logo-issue">issue</span>{" "}
          <span className="logo-tracker">tracker</span>
        </div>
      </div>

      {/* ── Nav Items ────────────────────────────────────────────────────── */}
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${currentView === item.id ? "active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {item.badge !== undefined && (
              <span className="nav-badge">{item.badge}</span>
            )}
          </button>
        ))}

        {/* Log Out button */}
        <button className="nav-item sidebar-logout" onClick={onLogout}>
          <span className="nav-icon">⇥</span>
          <span className="nav-label">Log Out</span>
        </button>
      </nav>

      {/* ── Footer Stats ─────────────────────────────────────────────────── */}
      <div className="sidebar-footer">
        <div className="sidebar-stat-row">
          <span className="sidebar-stat-key">OPEN</span>
          <span className="sidebar-stat-val sidebar-stat-val--open">{openCount}</span>
        </div>
        <div className="sidebar-stat-row">
          <span className="sidebar-stat-key">IN PROGRESS</span>
          <span className="sidebar-stat-val sidebar-stat-val--in-progress">{inProgCount}</span>
        </div>
        <div className="sidebar-stat-row">
          <span className="sidebar-stat-key">CRITICAL</span>
          <span className="sidebar-stat-val sidebar-stat-val--critical">{criticalCount}</span>
        </div>
      </div>

    </div>
  );
}
