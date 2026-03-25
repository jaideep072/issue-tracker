// ─────────────────────────────────────────────────────────────────────────────
// pages/SignupPage.jsx  —  Create account page
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { GoogleIcon, GitHubIcon, USERS_DB, saveUsers } from "../auth.jsx";
import { AccountPicker } from "../components/AccountPicker.jsx";

export default function SignupPage({ onLogin, onGoLogin }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [globalErr, setGlobalErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [picker, setPicker] = useState(null);

  function update(field, val) {
    setForm(f => ({ ...f, [field]: val }));
    setErrors(e => ({ ...e, [field]: "" }));
    setGlobalErr("");
  }

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 8) e.password = "At least 8 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  }

  async function handleSignup() {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    if (USERS_DB.find(u => u.email.toLowerCase() === form.email.toLowerCase())) {
      setGlobalErr("An account with this email already exists.");
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);

    const newUser = { email: form.email, password: form.password, name: form.name };
    USERS_DB.push(newUser);
    saveUsers(USERS_DB);
    onLogin(newUser);
  }

  function handleAccountSelected(account) {
    setPicker(null);
    onLogin({ email: account.email, name: account.name });
  }

  return (
    <div className="auth-shell">
      {picker && (
        <AccountPicker provider={picker} onSelect={handleAccountSelected} onCancel={() => setPicker(null)} />
      )}

      <div className="auth-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="account-avatar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <div>
            <div className="font-display font-bold text-xl">issue <span className="text-accent">tracker</span></div>
            <div className="text-sm text-muted">Create your account</div>
          </div>
        </div>

        <div className="auth-sso-row">
          <button className="auth-sso-btn" disabled={loading} onClick={() => setPicker("google")}> 
            <GoogleIcon />
            Google
          </button>
          <button className="auth-sso-btn" disabled={loading} onClick={() => setPicker("github")}> 
            <GitHubIcon />
            GitHub
          </button>
        </div>

        <div className="auth-divider">
          <div className="auth-divider-line" />
          <div className="auth-divider-text">or register with email</div>
          <div className="auth-divider-line" />
        </div>

        {globalErr && <div className="auth-error-box">⚠ {globalErr}</div>}

        <div className="auth-field">
          <label className="auth-label">Full Name</label>
          <input
            className={`auth-input ${errors.name ? "has-error" : ""}`}
            type="text"
            placeholder="Ada Lovelace"
            value={form.name}
            onChange={e => update("name", e.target.value)}
          />
          {errors.name && <div className="auth-field-error">⚠ {errors.name}</div>}
        </div>

        <div className="auth-field">
          <label className="auth-label">Email</label>
          <input
            className={`auth-input ${errors.email ? "has-error" : ""}`}
            type="email"
            placeholder="ada@company.com"
            value={form.email}
            onChange={e => update("email", e.target.value)}
          />
          {errors.email && <div className="auth-field-error">⚠ {errors.email}</div>}
        </div>

        <div className="auth-field">
          <label className="auth-label">Password</label>
          <div className="auth-pw-wrap">
            <input
              className={`auth-input ${errors.password ? "has-error" : ""}`}
              type={showPw ? "text" : "password"}
              placeholder="Min. 8 characters"
              value={form.password}
              onChange={e => update("password", e.target.value)}
            />
            <button type="button" className="auth-pw-toggle" onClick={() => setShowPw(v => !v)}>
              {showPw ? "🙈" : "👁"}
            </button>
          </div>
          {errors.password && <div className="auth-field-error">⚠ {errors.password}</div>}
        </div>

        <div className="auth-field">
          <label className="auth-label">Confirm Password</label>
          <input
            className={`auth-input ${errors.confirm ? "has-error" : ""}`}
            type="password"
            placeholder="Repeat your password"
            value={form.confirm}
            onChange={e => update("confirm", e.target.value)}
          />
          {errors.confirm && <div className="auth-field-error">⚠ {errors.confirm}</div>}
        </div>

        <button className="auth-submit-btn" disabled={loading} onClick={handleSignup}>
          {loading ? "Creating account…" : "Create Account →"}
        </button>

        <div className="auth-switch">
          Already have an account?{' '}
          <button className="auth-switch-btn" onClick={onGoLogin}>
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
}
