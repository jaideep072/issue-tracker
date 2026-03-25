// ─── HOME PAGE ────────────────────────────────────────────────────────────────
export default function HomePage({ currentUser, onNavigate }) {
  const features = [
    { icon: "🐛", bg: "#fff1f2", title: "Bug Tracking",          desc: "Log, categorise, and assign bugs the moment they're found. Never let a defect slip through the cracks again.", tag: "Core Feature" },
    { icon: "📋", bg: "#eff6ff", title: "Issue Management",      desc: "Create detailed issue reports with priority levels, categories, assignees, and full description history.", tag: "Core Feature" },
    { icon: "🔄", bg: "#f0fdf4", title: "Status Transitions",    desc: "Move issues through a clear pipeline — To Be Solved → In Progress → Solved → Closed — with a single click.", tag: "Workflow" },
    { icon: "🔍", bg: "#fefce8", title: "Smart Filtering",       desc: "Search by title, ID, or assignee. Filter by status tab or priority level. Find any issue in seconds.", tag: "Productivity" },
    { icon: "📊", bg: "#faf5ff", title: "Live Dashboard",        desc: "See your full issue health at a glance — total counts, priority breakdown bars, and recent activity.", tag: "Analytics" },
    { icon: "🏷️", bg: "#fff7ed", title: "Priority Levels",      desc: "Mark issues as Critical, High, Medium, or Low so your team always knows what needs attention first.", tag: "Organisation" },
    { icon: "👥", bg: "#ecfdf5", title: "Team Assignment",       desc: "Assign every issue to a specific team member. Ownership is clear, accountability is built in.", tag: "Collaboration" },
    { icon: "📁", bg: "#f0f9ff", title: "Category Tags",         desc: "Tag issues as Bug, Feature, Enhancement, or Docs so your backlog stays structured and easy to audit.", tag: "Organisation" },
    { icon: "✅", bg: "#f0fdf4", title: "Closed Issues Archive", desc: "Every resolved and closed issue is preserved. Review past fixes, track resolution time, and spot patterns.", tag: "History" },
  ];

  const steps = [
    { num: "01", title: "Create an Issue",  desc: "Click New Issue, fill in the title, description, priority, category, and assignee." },
    { num: "02", title: "Track Progress",   desc: "Issues move from To Be Solved → In Progress as your team picks them up." },
    { num: "03", title: "Mark as Solved",   desc: "Once fixed, advance the status to Solved for review and sign-off." },
    { num: "04", title: "Close & Archive",  desc: "Confirmed fixes are closed and stored in your permanent issues archive." },
  ];

  const firstName = currentUser?.name?.split(" ")[0] || "there";

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-10 px-4 py-10">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-pill">
            <span className="hero-pill-dot" />
            Issue Tracker — Your team's command centre
          </div>

          <h1 className="hero-title">
            Hey {firstName}, welcome
            <br />
            to <em>issue</em> tracker. 👋
          </h1>

          <p className="hero-copy">
            Everything your engineering team needs to report bugs, assign work, track progress, and ship fixes — all in one clean, fast interface.
          </p>

          <div className="cta-row">
            <button className="btn btn-primary" onClick={() => onNavigate("create") }>
              + Report an Issue
            </button>
            <button
              className="btn btn-secondary light"
              onClick={() => onNavigate("issues") }
            >
              View All Issues →
            </button>
          </div>

          <div className="home-stats">
            <div className="home-metric-card">
              <div className="text-2xl font-bold">9</div>
              <div className="text-xs text-muted uppercase tracking-wide mt-2">Features available</div>
            </div>
            <div className="home-metric-card">
              <div className="text-2xl font-bold">4</div>
              <div className="text-xs text-muted uppercase tracking-wide mt-2">Status stages</div>
            </div>
            <div className="home-metric-card">
              <div className="text-2xl font-bold">∞</div>
              <div className="text-xs text-muted uppercase tracking-wide mt-2">Issues you can track</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="flex flex-col gap-6">
        <div>
          <div className="uppercase text-xs text-accent font-semibold">What you can do</div>
          <h2 className="text-3xl font-bold mt-2">Everything in one place</h2>
          <p className="text-muted mt-3 home-copy">
            From logging your first bug to closing your hundredth, every tool you need is built right in — no integrations, no setup.
          </p>
        </div>

<div className="feature-grid">
            {features.map((f, i) => (
              <div
                key={i}
                className="feature-card"
                style={{ "--delay": `${i * 0.05}s` }}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="feature-icon" style={{ "--icon-bg": f.bg }}>
                    {f.icon}
                  </div>
                  <span className="feature-tag">{f.tag}</span>
                </div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>

        <div>
          <div className="uppercase text-xs text-accent font-semibold">How it works</div>
          <h2 className="text-3xl font-bold mt-2">Four steps to zero issues</h2>
          <p className="text-muted mt-3 home-copy">
            A predictable, repeatable process that keeps your whole team aligned.
          </p>
        </div>

        <div className="step-grid">
          {steps.map((s, i) => (
            <div key={i} className="step-card">
              <div className="text-sm font-semibold text-accent">{s.num}</div>
              <div className="font-bold text-lg mt-2">{s.title}</div>
              <div className="step-desc">{s.desc}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 bg-white border border-white/20 rounded-xl p-8">
          <div>
            <div className="text-2xl font-bold">Ready to get started?</div>
            <div className="text-muted mt-1 home-copy">
              Head to the dashboard for a full overview, or report your first issue right now.
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-primary" onClick={() => onNavigate("dashboard") }>
              Go to Dashboard
            </button>
            <button
              className="btn btn-secondary alt"
              onClick={() => onNavigate("create") }
            >
              + New Issue
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="home-footer">
        <div className="home-footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-brand-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="2" fill="none"/></svg>
              </div>
              <span className="footer-brand-title">
                <span className="accent">issue</span> <span>tracker</span>
              </span>
            </div>
            <p className="footer-text">
              A powerful, lightweight issue tracking platform built for teams who move fast and ship quality software.
            </p>

            <div className="footer-links">
              <div>
                <div className="footer-section-title">Platform</div>
                {['Dashboard', 'All Issues', 'New Issue'].map(label => (
                  <div key={label} className="footer-item">
                    <span
                      className="footer-link"
                      onClick={() => onNavigate(label === 'Dashboard' ? 'dashboard' : label === 'All Issues' ? 'issues' : 'create')}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <div className="footer-section-title">Company</div>
                <div className="footer-item">
                  <span
                    className="footer-link"
                    onClick={() => onNavigate('about')}
                  >
                    About Us
                  </span>
                </div>
                <div className="footer-item">
                  <span
                    className="footer-link"
                    onClick={() => onNavigate('contact')}
                  >
                    Contact Us
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-note">© 2026 Issue Tracker. All rights reserved.</span>
            <div className="footer-links-small">
              <span className="footer-link" onClick={() => onNavigate('about')}>About Us</span>
              <span className="footer-link" onClick={() => onNavigate('contact')}>Contact Us</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
