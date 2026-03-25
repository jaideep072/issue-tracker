// ─────────────────────────────────────────────────────────────────────────────
// App.jsx  —  Root component.  Owns all global state and page routing.
//
// Routing is state-based (no React Router needed):
//   view ∈ { "home" | "dashboard" | "issues" | "create" | "detail" | "about" | "contact" }
//
// Auth gate:  if currentUser === null  →  show Login / Signup
//             otherwise                →  show full app shell
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";

import { SEED_ISSUES, STATUS_CFG } from "./constants.js";

import Sidebar                 from "./components/Sidebar.jsx";

import LoginPage               from "./pages/LoginPage.jsx";
import SignupPage              from "./pages/SignupPage.jsx";
import HomePage                from "./pages/HomePage.jsx";
import DashboardView           from "./pages/DashboardView.jsx";
import IssuesView              from "./pages/IssuesView.jsx";
import CreateIssueView         from "./pages/CreateIssueView.jsx";
import IssueDetailView         from "./pages/IssueDetailView.jsx";
import { AboutPage, ContactPage } from "./pages/InfoPages.jsx";

export default function App() {
  // ── Auth state ─────────────────────────────────────────────────────────────
  const [authPage,     setAuthPage]     = useState("login");  // "login" | "signup"
  const [currentUser,  setCurrentUser]  = useState(null);     // null = not logged in

  // ── App state ──────────────────────────────────────────────────────────────
  const [issues,        setIssues]        = useState(SEED_ISSUES);
  const [view,          setView]          = useState("home");
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [toastMsg,      setToastMsg]      = useState("");

  // ── Auth gate ───────────────────────────────────────────────────────────────
  if (!currentUser) {
    return (
      <>
        {authPage === "signup" ? (
          <SignupPage
            onLogin={u => setCurrentUser(u)}
            onGoLogin={() => setAuthPage("login")}
          />
        ) : (
          <LoginPage
            onLogin={u => setCurrentUser(u)}
            onGoSignup={() => setAuthPage("signup")}
          />
        )}
      </>
    );
  }

  // ── Helpers ─────────────────────────────────────────────────────────────────
  function showToast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3500);
  }

  function navigate(v) {
    setView(v);
    if (v !== "detail") setSelectedIssue(null);
  }

  function handleViewIssue(issue) {
    setSelectedIssue(issue);
    setView("detail");
  }

  function handleCreateIssue(formData) {
    const newIssue = {
      id:        `ISS-${String(issues.length + 49).padStart(3, "0")}`,
      ...formData,
      status:    "open",
      createdAt: new Date().toISOString().slice(0, 10),
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setIssues(prev => [newIssue, ...prev]);
    showToast(`✓  Issue ${newIssue.id} created successfully!`);
    navigate("issues");
  }

  function handleStatusChange(updatedIssue) {
    setIssues(prev => prev.map(i => i.id === updatedIssue.id ? updatedIssue : i));
    setSelectedIssue(updatedIssue);
    showToast(`✓  ${updatedIssue.id} moved to "${STATUS_CFG[updatedIssue.status].label}"`);
  }

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <>
      <div className="app-shell">
        {/* Decorative orbs */}
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        {/* Sidebar */}
        <Sidebar
          currentView={view}
          onNavigate={navigate}
          issues={issues}
          onLogout={() => setCurrentUser(null)}
        />

        {/* Main content area */}
        <main className="main-content">

          {toastMsg && <div className="toast-success">{toastMsg}</div>}

          {view === "home" && (
            <HomePage
              currentUser={currentUser}
              onNavigate={navigate}
            />
          )}

          {view === "dashboard" && (
            <DashboardView
              issues={issues}
              onViewIssue={handleViewIssue}
              onNavigate={navigate}
            />
          )}

          {view === "issues" && (
            <IssuesView
              issues={issues}
              onViewIssue={handleViewIssue}
              onNavigate={navigate}
            />
          )}

          {view === "create" && (
            <CreateIssueView
              onSubmit={handleCreateIssue}
              onBack={() => navigate("issues")}
            />
          )}

          {view === "detail" && selectedIssue && (
            <IssueDetailView
              issue={selectedIssue}
              onBack={() => navigate("issues")}
              onStatusChange={handleStatusChange}
            />
          )}

          {view === "about" && (
            <AboutPage onNavigate={navigate} />
          )}

          {view === "contact" && (
            <ContactPage onNavigate={navigate} />
          )}

        </main>
      </div>
    </>
  );
}
