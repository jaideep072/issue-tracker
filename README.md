# Issue Tracker — React + Vite + SWC

A full-featured issue tracking app built with **React 18**, **Vite 5**, and the
**@vitejs/plugin-react-swc** compiler plugin (SWC replaces Babel for faster builds).

---

## Quick Start

```bash
# 1. Unzip / clone the project
cd issue-tracker

# 2. Install dependencies
npm install

# 3. Start the dev server  (http://localhost:5173)
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build locally
npm run preview
```

**Demo login:** `demo@issuetracker.io` / `Demo1234!`

---

## File Structure

```
issue-tracker/
│
├── index.html                  ← Vite HTML entry
├── vite.config.js              ← Vite + SWC plugin config
├── package.json                ← Dependencies & scripts
│
└── src/
    ├── main.jsx                ← React DOM root (createRoot)
    ├── App.jsx                 ← Root component — state & routing
    ├── styles.js               ← All global CSS (injected via <style>)
    ├── constants.js            ← SEED_ISSUES, STATUS_CFG, PRIORITY_CFG, etc.
    ├── auth.js                 ← GoogleIcon, GitHubIcon, USERS_DB helpers
    │
    ├── components/
    │   ├── Badges.jsx          ← StatusBadge, PriorityBadge, IssueRow, StatCard
    │   └── Sidebar.jsx         ← Left navigation sidebar
    │
    └── pages/
        ├── LoginPage.jsx       ← Sign-in  (Google · GitHub · email/password)
        ├── SignupPage.jsx      ← Create account
        ├── HomePage.jsx        ← Home: hero · features · steps · footer
        ├── DashboardView.jsx   ← Dashboard: stats · priority bars · recent activity
        ├── IssuesView.jsx      ← All issues: search · filter tabs · table
        ├── CreateIssueView.jsx ← New issue form
        ├── IssueDetailView.jsx ← Issue detail + status pipeline transition
        └── InfoPages.jsx       ← AboutPage + ContactPage (named exports)
```

---

## Page → File Map

| Page you see on screen | File                          | Export  |
|------------------------|-------------------------------|---------|
| Sign In                | `pages/LoginPage.jsx`         | default |
| Create Account         | `pages/SignupPage.jsx`        | default |
| Home                   | `pages/HomePage.jsx`          | default |
| Dashboard              | `pages/DashboardView.jsx`     | default |
| All Issues             | `pages/IssuesView.jsx`        | default |
| New Issue (form)       | `pages/CreateIssueView.jsx`   | default |
| Issue Detail           | `pages/IssueDetailView.jsx`   | default |
| About Us               | `pages/InfoPages.jsx`         | named → `AboutPage`   |
| Contact Us             | `pages/InfoPages.jsx`         | named → `ContactPage` |

---

## How Routing Works

There is no React Router. Routing is a simple `useState` in `App.jsx`:

```js
const [view, setView] = useState("home");
// view ∈ { "home" | "dashboard" | "issues" | "create" | "detail" | "about" | "contact" }
```

Each page receives `onNavigate(viewName)` as a prop and calls it to change the
active page. The `Sidebar` also calls `onNavigate`.

---

## Auth Flow

1. `currentUser === null` → render `LoginPage` or `SignupPage`
2. On successful login → `setCurrentUser(user)` → full app shell appears
3. "Log Out" in the sidebar → `setCurrentUser(null)` → back to login

Signups are stored in `localStorage` under the key `issuetracker_users` and
persist across page reloads during development.
