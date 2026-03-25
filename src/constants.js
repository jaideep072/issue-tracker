// ─────────────────────────────────────────────────────────────────────────────
// constants.js  —  Shared data, configs, and seed issues
// ─────────────────────────────────────────────────────────────────────────────

// ── Seed issues loaded on first render ───────────────────────────────────────
export const SEED_ISSUES = [
  {
    id:          "ISS-048",
    title:       "Login page breaks on Safari 16",
    description: "Users on Safari 16.x see a white screen after submitting credentials. The auth token is set but the redirect does not fire. Reproduced on macOS Ventura + Safari 16.",
    status:      "open",
    priority:    "critical",
    category:    "bug",
    assignee:    "Sarah K.",
    createdAt:   "2025-02-28",
    updatedAt:   "2025-02-28",
  },
  {
    id:          "ISS-047",
    title:       "Dashboard charts don't load on first visit",
    description: "Chart components render empty on first navigation. A manual refresh fixes it. Likely a race condition with the data fetch.",
    status:      "in-progress",
    priority:    "high",
    category:    "bug",
    assignee:    "Raj M.",
    createdAt:   "2025-02-27",
    updatedAt:   "2025-02-28",
  },
  {
    id:          "ISS-046",
    title:       "Add dark mode toggle to settings page",
    description: "Users have requested a dark/light mode toggle. Should persist preference in localStorage and apply a data-theme attribute to the root element.",
    status:      "open",
    priority:    "medium",
    category:    "feature",
    assignee:    "Liu W.",
    createdAt:   "2025-02-26",
    updatedAt:   "2025-02-26",
  },
  {
    id:          "ISS-045",
    title:       "Export CSV fails for large datasets",
    description: "Exporting more than 5 000 rows freezes the browser tab. The export logic blocks the main thread and needs to move to a Web Worker.",
    status:      "in-progress",
    priority:    "high",
    category:    "bug",
    assignee:    "Priya S.",
    createdAt:   "2025-02-24",
    updatedAt:   "2025-02-27",
  },
  {
    id:          "ISS-044",
    title:       "Pagination resets on filter change",
    description: "Applying a filter does not reset the page number to 1, leaving users on an empty page.",
    status:      "resolved",
    priority:    "medium",
    category:    "bug",
    assignee:    "Tom A.",
    createdAt:   "2025-02-22",
    updatedAt:   "2025-02-25",
  },
  {
    id:          "ISS-043",
    title:       "Update API docs for v2 endpoints",
    description: "Public docs still reference v1 paths. All /api/v2 routes need correct request/response schemas and auth headers.",
    status:      "open",
    priority:    "low",
    category:    "docs",
    assignee:    "Neha R.",
    createdAt:   "2025-02-21",
    updatedAt:   "2025-02-21",
  },
  {
    id:          "ISS-042",
    title:       "Notification emails sent twice on signup",
    description: "New users receive two welcome emails. A duplicate event-emitter call in the onboarding service is the likely cause.",
    status:      "resolved",
    priority:    "high",
    category:    "bug",
    assignee:    "Sarah K.",
    createdAt:   "2025-02-20",
    updatedAt:   "2025-02-23",
  },
  {
    id:          "ISS-041",
    title:       "Search bar slow on long issue lists",
    description: "Search input lags with 500+ issues. Filtering runs on every keystroke without debounce.",
    status:      "closed",
    priority:    "medium",
    category:    "enhancement",
    assignee:    "Raj M.",
    createdAt:   "2025-02-18",
    updatedAt:   "2025-02-22",
  },
  {
    id:          "ISS-040",
    title:       "Add keyboard shortcuts for status change",
    description: "Power users want keyboard shortcuts: P = in-progress, R = resolved, C = closed. Needs an accessible tooltip legend.",
    status:      "open",
    priority:    "low",
    category:    "feature",
    assignee:    "Liu W.",
    createdAt:   "2025-02-17",
    updatedAt:   "2025-02-17",
  },
  {
    id:          "ISS-039",
    title:       "Mobile layout overflows on issue detail",
    description: "On screens below 375 px the issue detail page has horizontal overflow. The two-column meta grid must collapse to a single column on mobile.",
    status:      "closed",
    priority:    "medium",
    category:    "bug",
    assignee:    "Tom A.",
    createdAt:   "2025-02-14",
    updatedAt:   "2025-02-19",
  },
];

// ── Status configuration ──────────────────────────────────────────────────────
export const STATUS_CFG = {
  "open":        { label: "To Be Solved", color: "#92400e", bg: "#fef3c7", border: "#fcd34d" },
  "in-progress": { label: "In Progress",  color: "#1d4ed8", bg: "#eff6ff", border: "#bfdbfe" },
  "resolved":    { label: "Solved",       color: "#065f46", bg: "#ecfdf5", border: "#6ee7b7" },
  "closed":      { label: "Closed",       color: "#4b5563", bg: "#f3f4f6", border: "#d1d5db" },
};

// ── Priority configuration ────────────────────────────────────────────────────
export const PRIORITY_CFG = {
  "critical": { label: "Critical", color: "#be123c", bg: "#fff1f2", border: "#fda4af" },
  "high":     { label: "High",     color: "#c2410c", bg: "#fff7ed", border: "#fdba74" },
  "medium":   { label: "Medium",   color: "#92400e", bg: "#fffbeb", border: "#fcd34d" },
  "low":      { label: "Low",      color: "#4b5563", bg: "#f3f4f6", border: "#d1d5db" },
};

// ── Status flow (linear pipeline) ────────────────────────────────────────────
export const NEXT_STATUS = {
  "open":        "in-progress",
  "in-progress": "resolved",
  "resolved":    "closed",
  "closed":      null,
};

export const NEXT_BTN_LABEL = {
  "open":        "Start Progress",
  "in-progress": "Mark Resolved",
  "resolved":    "Close Issue",
};
