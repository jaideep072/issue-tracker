import { useState } from "react";
import { GoogleIcon, GitHubIcon } from "../auth.jsx";

const GOOGLE_ACCOUNTS = [
  { id: "g1", name: "Jai",   email: "jaideep@gmail.com",               avatar: "J", color: "#00aeff" },
  { id: "g2", name: "Dega",  email: "jaswanthsaidega@gmail.com",       avatar: "DJ", color: "#4285F4" },
  { id: "g3", name: "Tarun", email: "tarun@gmail.com",                 avatar: "T",  color: "#EA4335" },
];

const GITHUB_ACCOUNTS = [
  { id: "gh1", name: "Jai",   email: "jaideep@users.noreply.github.com",               avatar: "J",  color: "#1a1a2e" },
  { id: "gh2", name: "Dega",  email: "jaswanth.sai.dega@users.noreply.github.com",   avatar: "DJ", color: "#24292f" },
  { id: "gh3", name: "Tarun", email: "tarun@users.noreply.github.com",              avatar: "T",  color: "#24292f" },
];

export function AccountPicker({ provider, onSelect, onCancel }) {
  const isGoogle = provider === "google";
  const accounts = isGoogle ? GOOGLE_ACCOUNTS : GITHUB_ACCOUNTS;
  const [loading, setLoading] = useState(null);

  async function handleSelect(account) {
    setLoading(account.id);
    await new Promise(r => setTimeout(r, 1400));
    onSelect(account);
  }

  return (
    <div className="oauth-overlay" onClick={onCancel}>
      <div className="oauth-box" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 mb-6">
          <div
            className="account-avatar"
            style={{ "--avatar-bg": isGoogle ? "#4285F4" : "#24292f" }}
          >
            {isGoogle ? <GoogleIcon /> : <GitHubIcon />}
          </div>
          <div>
            <div className="oauth-title">
              {isGoogle ? "Continue with Google" : "Continue with GitHub"}
            </div>
            <div className="oauth-message">Choose an account to link</div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {accounts.map(account => (
            <button
              key={account.id}
              type="button"
              disabled={!!loading}
              className={`account-option ${loading === account.id ? "loading" : ""}`}
              onClick={() => handleSelect(account)}
            >
              <div className="account-avatar" style={{ "--avatar-bg": account.color }}>
                {loading === account.id ? <span className="spinner" /> : account.avatar}
              </div>
              <div className="account-info">
                <div className="account-name">{account.name}</div>
                <div className="account-email">{account.email}</div>
              </div>
              {loading === account.id && (
                <div className="text-xs text-accent font-semibold">Signing in…</div>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/30 text-sm text-muted">
          <div className="flex-1">
            {isGoogle ? "Accounts from this device" : "GitHub accounts"}
          </div>
          <button className="btn btn-ghost" onClick={onCancel} type="button">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
