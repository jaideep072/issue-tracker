// ─────────────────────────────────────────────────────────────────────────────
// pages/LoginPage.jsx  —  Sign-in page (Google · GitHub · email/password)
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { GoogleIcon, GitHubIcon, USERS_DB } from "../auth.jsx";
import { AccountPicker } from "../components/AccountPicker.jsx";

// ── Main Component ────────────────────────────────────────────────────────────
export default function LoginPage({ onLogin, onGoSignup }) {
  const [email,        setEmail]        = useState("");
  const [password,     setPassword]     = useState("");
  const [showPw,       setShowPw]       = useState(false);
  const [errors,       setErrors]       = useState({});
  const [globalErr,    setGlobalErr]    = useState("");
  const [loading,      setLoading]      = useState(false);
  const [picker,       setPicker]       = useState(null); // "google" | "github" | null

  function validate() {
    const e = {};
    if (!email.trim())                    e.email    = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email    = "Enter a valid email";
    if (!password.trim())                 e.password = "Password is required";
    return e;
  }

  async function handleLogin() {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    const user = USERS_DB.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) { setGlobalErr("Incorrect email or password."); return; }
    onLogin(user);
  }

  function handleAccountSelected(account) {
    setPicker(null);
    onLogin({
      email: account.email,
      name:  account.name,
    });
  }

  return (
    <div className="auth-shell">
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      {/* Account picker overlay */}
      {picker && (
        <AccountPicker
          provider={picker}
          onSelect={handleAccountSelected}
          onCancel={() => setPicker(null)}
        />
      )}

      <div className="auth-card">

        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <div className="auth-logo-text">
            <span className="logo-issue">issue</span>{" "}
            <span className="logo-tracker">tracker</span>
          </div>
        </div>

        <div className="auth-heading">Welcome back</div>
        <div className="auth-subheading">Sign in to manage your issues</div>

        {/* SSO buttons */}
        <div className="auth-sso-row">
          <button className="auth-sso-btn" disabled={loading} onClick={() => setPicker("google")}>
            <GoogleIcon /> Google
          </button>
          <button className="auth-sso-btn" disabled={loading} onClick={() => setPicker("github")}>
            <GitHubIcon /> GitHub
          </button>
        </div>

        <div className="auth-divider">
          <div className="auth-divider-line" />
          <div className="auth-divider-text">or sign in with email</div>
          <div className="auth-divider-line" />
        </div>

        {globalErr && <div className="auth-error-box">⚠ {globalErr}</div>}

        {/* Email */}
        <div className="auth-field">
          <label className="auth-label">Email</label>
          <input
            className={`auth-input ${errors.email ? "has-error" : ""}`}
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={e => { setEmail(e.target.value); setErrors(v => ({ ...v, email: "" })); setGlobalErr(""); }}
          />
          {errors.email && <div className="auth-field-error">⚠ {errors.email}</div>}
        </div>

        {/* Password */}
        <div className="auth-field">
          <label className="auth-label">Password</label>
          <div className="auth-pw-wrap">
            <input
              className={`auth-input ${errors.password ? "has-error" : ""}`}
              type={showPw ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={e => { setPassword(e.target.value); setErrors(v => ({ ...v, password: "" })); setGlobalErr(""); }}
            />
            <button type="button" className="auth-pw-toggle" onClick={() => setShowPw(v => !v)}>
              {showPw ? "🙈" : "👁"}
            </button>
          </div>
          {errors.password && <div className="auth-field-error">⚠ {errors.password}</div>}
        </div>

        <button className="auth-submit-btn" disabled={loading} onClick={handleLogin}>
          {loading ? "Signing in…" : "Sign in →"}
        </button>

        <div className="auth-switch">
          No account yet?{" "}
          <button className="auth-switch-btn" onClick={onGoSignup}>Create one free</button>
        </div>

        {/* Demo hint */}
        <div className="auth-hint">
          <strong>Demo:</strong> demo@issuetracker.io / Demo1234!
        </div>

      </div>
    </div>
  );
}