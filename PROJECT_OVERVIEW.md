# PrepTracker — Placement & Internship Prep Tracker (Project Overview)

> Shareable technical and functional summary of what has been built in **PrepTracker** (`e:\Projects\Progress tracker 2`).

---

## 1. High-Level Overview

**PrepTracker** is a responsive, single-user placement and engineering preparation web application built with a custom **Navy (`#14233B`) / Cream (`#F4EEE3`) / Coral (`#F2685B`)** editorial design system (Warm Cream light mode + Dark Navy dark mode).

It unifies **DSA problem solving, Full-Stack Development milestones, AI & Agentic Systems roadmaps, CS Fundamentals, Flagship Projects, Internship/Drive tracking, a Pomodoro/Focus Timer, a Timestamped Daily Activity Log, a GitHub-style Contribution Heatmap, and Excel/CSV/JSON exports** with real-time **Firebase Firestore + LocalStorage** hybrid persistence.

---

## 2. Tech Stack & Architecture

- **Frontend**: React 18, TypeScript, Vite 6 (`src/`)
- **Styling**: Tailwind CSS 3, Lucide React icons, Framer Motion
- **Routing**: React Router v6 (`src/App.tsx`)
- **State Management**: Zustand 5
  - `src/store/useAppStore.ts` — App progress, readiness weights, streak/heatmap selectors, focus companion drawer state, study analytics, daily log queries
  - `src/store/useTimerStore.ts` — Live Pomodoro/Stopwatch state, completion chime, custom duration persistence, Document Picture-in-Picture window lifecycle
- **Charts & Spreadsheets**:
  - `recharts` — Readiness ring gauge and weekly activity velocity bar chart
  - `xlsx` (SheetJS) — Browser-side multi-sheet `.xlsx` and `.csv` generation (`src/lib/exportUtils.ts`)
- **Persistence Layer**: `HybridProgressRepo` (`src/lib/storage.ts`)
  - Instant offline cache in `localStorage` (`placement_prep_tracker_v4_tracked`)
  - Real-time cloud sync via Firebase Firestore `onSnapshot` / `setDoc(..., { merge: true })` (`placement_tracker/user_progress`, configured in `src/lib/firebase.ts`)

---

## 3. Navigation & Pages (`src/App.tsx`)

| Route | Page Component | Purpose |
| :--- | :--- | :--- |
| `/` | `DashboardPage` | Hero banner, Streak & GitHub Activity Heatmap, Weighted Readiness Ring & Core Pillar Queue, 6 Focus Track cards, Study Hours & Focus Timer, Daily Activity Timeline, Internship spotlight, Weekly Velocity chart |
| `/activity` | `ActivityLogPage` | Full timestamped preparation journal grouped by Date + Day (`?date=YYYY-MM-DD` filter support, search, area filters, Extra Logs filter, Excel/CSV export) |
| `/dsa` | `DsaPage` | Hierarchical DSA syllabus matrix across 2 tracks, search/status filters, smart auto-collapse of completed sections, CSV export, and manual Extra Log modal |
| `/development` | `DevelopmentPage` | 5-milestone Full-Stack Engineering roadmap with concept checkboxes & Proof-of-Work deliverables |
| `/ai-tools` | `AiToolsPage` | 5-milestone AI & Agentic Systems roadmap with concept checkboxes & Proof-of-Work deliverables |
| `/cs-fundamentals` | `CsFundamentalsPage` | Searchable checklist across OS, DBMS, CN, OOP, and System Design |
| `/projects` | `ProjectsPage` | Flagship portfolio project tracker (`Planning`, `In Progress`, `Completed`) |
| `/internships` | `InternshipsPage` | Curated internship/hackathon drives roadmap + personal Job Applications tracker |
| `/settings` | `SettingsPage` | Firebase Firestore cloud sync config, Light/Dark theme switcher, Excel (`.xlsx`), CSV (`.csv`), JSON backup import/export, and Reset |

---

## 4. Curated Syllabus & Tracked Datasets

1. **DSA Problem Matrix (`src/data/dsa.json`, 682 total items)**:
   - **Main DSA Course** (`track-main`): 17 sections, 267 problems & theory topics
   - **Advance DSA (Zero to Hero)** (`track-advance`): 18 sections, 415 problems & theory topics
   - Each item includes practice links (LeetCode, GFG, Code360), YouTube video links, editorial article links, difficulty badges (`Easy`, `Medium`, `Hard`), theory indicators, completion date badges, and personal notes.
2. **Development Roadmap (`src/data/development.ts`)**: 5 milestones, 36 concepts, tech-stack tags, and Proof-of-Work specs (35% DSA / 25% Dev / 20% AI / 10% CS / 5% Projects / 5% Internships weighted readiness score).
3. **AI & AI Tools Roadmap (`src/data/aiTools.ts`)**: 5 milestones, 29 concepts covering LLM internals, APIs & tool calling, Embeddings & RAG, AI Agents & MCP, and Evals & Production.
4. **CS Fundamentals (`src/data/csFundamentals.ts`)**: 26 core interview/exam topics across OS, DBMS, CN, OOP, and System Design.
5. **Internships & Recruitment Drives (`src/data/internshipPrograms.ts`)**: 26 curated programs and hackathons.

---

## 5. Key Features Implemented

### A. DSA Focus Companion Drawer (`src/components/dsa/DsaFocusDrawer.tsx`)
Clicking **Video**, **LeetCode / GFG / Code360**, **Article**, or a problem title opens a slide-over workspace instead of blindly crediting clicks:
- **Embedded YouTube Player**: Plays tutorial/theory videos directly inside the drawer (`getYouTubeEmbedUrl` in `src/lib/dateUtils.ts`).
- **Side-by-Side External Practice Launcher**: Opens LeetCode / GFG / Code360 in a right-half desktop popup window (`launchSidePopup`) or new tab while keeping PrepTracker open beside it; detects tab return (`visibilitychange` / `focus`) to prompt progress updates.
- **Built-in Attempt Stopwatch & Approach Notes**: Tracks elapsed attempt time (`timeSpentSeconds`) and saves complexity/edge-case notes.
- **Honest Exit Controls**:
  - **Mark Completed**: Sets status `completed`, records `completedAt` + duration, logs to `dailyLogs`, and awards `+1` Heatmap & Streak credit.
  - **Save In Progress (+Effort)**: Sets status `in_progress`, logs `Attempted / In Progress` with duration, and awards `+1` **Attempt Effort** credit (capped at once per item per day) so genuinely struggling on tough problems still protects your streak without faking syllabus completion.
  - **Just Looking (Cancel)**: Closes with zero status, log, or heatmap side effects.
  - **Log Revision** (for solved problems): Tracks `revisionCount`, `lastReviewedAt`, and logs a `dsa_revision` entry.

### B. Full-Journey GitHub-Style Activity Heatmap (`src/components/dashboard/ActivityHeatmap.tsx`)
- **Anchored History (`Since Nov '26`)**: Renders a 7-row weekly GitHub contribution grid starting from **November 1, 2026** (or earliest recorded activity) so 6–12+ months of preparation stay visible and scrollable.
- **View Modes**: Switch between **`Since Nov '26`**, calendar **Year tabs** (`2026`, `2027`, ...), and **`30 Days`**.
- **Visual Effort Distinction**:
  - **Amber squares**: Days with **Attempt Effort** only (tried tough problems, not solved yet).
  - **Coral intensity scale**: Days with solved problems, milestones, or study timer sessions.
- **Idempotent Revert Accounting (`src/lib/storage.ts`)**: Uses `creditedAttemptDate` and `creditedCompletionDate` per DSA item so toggling statuses does not double-count, and unchecking a completed/attempted item cleanly decrements `activityLogs` on the credited date.
- **Click-a-Day Inspector**: Clicking any heatmap cell displays total efforts, attempts, revisions, and study minutes, with a **`View Day Log →`** link to `/activity?date=YYYY-MM-DD`.

### C. Always-on-Top Pomodoro & Study Center (`src/components/dashboard/StudyTimeTracker.tsx`, `src/components/timer/PictureInPictureManager.tsx`)
- **Focus Presets + Custom Time**: `25m Focus`, `50m Deep`, `5m Break`, `Stopwatch`, plus a customizable minute preset (quick chips `10m`–`120m` or manual `1–360m` input persisted in `localStorage`).
- **Always-on-Top Document Picture-in-Picture**: Uses `window.documentPictureInPicture` (`PictureInPictureManager.tsx`) with synced dark/light styling so the live timer stays floating above other windows even when Chrome is minimized.
- **Study Logs & Breakdown**: Logs timed or manual study sessions per category (`DSA`, `Development`, `AI & Tools`, `CS Fundamentals`, `Projects`, `General`) and feeds the heatmap + study breakdown bars.

### D. Timestamped Daily Activity Log & Manual Extra Logger (`src/components/dashboard/DailyLogWidget.tsx`, `src/components/activity/LogExtraActivityModal.tsx`)
- **Auto-Tracking**: Records local `Date` (`YYYY-MM-DD`), `Day` (`Monday`, etc.), `Time` (`hh:mm AM/PM`), and ISO `timestamp` for DSA completions/attempts/revisions, Development & AI milestone concepts/proofs, CS topics, project additions/launches, internship updates, and study sessions.
- **Manual Extra Logger (`Log Extra DSA / Video`)**: Allows logging off-syllabus LeetCode/Codeforces questions, external YouTube videos, or learned topics with optional URL, date picker (including past dates), and notes—updating both `dailyLogs` and the heatmap.

### E. Multi-Format Data Export (`src/lib/exportUtils.ts`)
- **Excel Workbook (`.xlsx`)** with 7 formatted sheets:
  1. `Daily Activity Log` (Date, Day, Time, Area, Type, Action, Title, Source, Link, Notes, Entry Mode, ISO Timestamp)
  2. `DSA Problems` (with `Completed Date`, `Started Date`, Practice/Video/Article links, Notes)
  3. `Development` (with `Completed Date` and tech stack)
  4. `AI Tools` (with `Completed Date` and tech stack)
  5. `Study Hours`
  6. `CS Fundamentals`
  7. `Job Applications`
- **CSV Export (`.csv`)**: Combined flat export of Daily Activity Log entries + syllabus items + study sessions (available in Settings and `/dsa` and `/activity`).
- **JSON Backup**: Full state export/import in Settings.

---

## 6. Key Project Files

```text
src/
├── App.tsx                                       # Routes & layout wrapper
├── types/index.ts                                # TypeScript interfaces (AppStateData, DailyLogEntry, etc.)
├── store/
│   ├── useAppStore.ts                            # Main app store & selectors (readiness, streak, GitHub heatmap)
│   └── useTimerStore.ts                          # Pomodoro / Stopwatch & Document PiP window store
├── lib/
│   ├── firebase.ts                               # Firebase initialization & config override support
│   ├── storage.ts                                # HybridProgressRepo (LocalStorage + Firestore real-time sync)
│   ├── exportUtils.ts                            # 7-sheet Excel (.xlsx) & CSV exporters
│   └── dateUtils.ts                              # Local YYYY-MM-DD helpers & YouTube embed URL parser
├── data/
│   ├── dsa.json                                  # 682 DSA problems & theory items across 2 tracks
│   ├── development.ts                            # 5 Full-Stack milestones (36 concepts)
│   ├── aiTools.ts                                # 5 AI & Agentic milestones (29 concepts)
│   ├── csFundamentals.ts                         # 26 OS/DBMS/CN/OOP/System Design topics
│   └── internshipPrograms.ts                     # 26 target internships & hackathons
├── pages/
│   ├── DashboardPage.tsx
│   ├── ActivityLogPage.tsx
│   ├── DsaPage.tsx
│   ├── DevelopmentPage.tsx
│   ├── AiToolsPage.tsx
│   ├── CsFundamentalsPage.tsx
│   ├── ProjectsPage.tsx
│   ├── InternshipsPage.tsx
│   └── SettingsPage.tsx
└── components/
    ├── activity/LogExtraActivityModal.tsx        # Manual extra DSA/video/topic logger
    ├── dashboard/
    │   ├── ActivityHeatmap.tsx                   # GitHub-style journey/year/30d heatmap + day inspector
    │   ├── ContinueCard.tsx                      # Active Core Pillars (DSA, Dev, AI Tools) + upcoming queue
    │   ├── DailyLogWidget.tsx                    # Dashboard today/recent activity feed
    │   ├── ReadinessRing.tsx                     # Weighted readiness breakdown gauge
    │   ├── StreakWidget.tsx                      # Daily consistency streak counter
    │   └── StudyTimeTracker.tsx                  # Study hours breakdown, recent sessions & focus timer
    ├── dsa/
    │   ├── DsaFocusDrawer.tsx                    # Slide-over video/practice workspace & effort controls
    │   ├── DsaItemRow.tsx                        # Problem row with resource triggers & inline notes
    │   ├── DsaSectionAccordion.tsx
    │   └── DsaSubsectionAccordion.tsx
    ├── layout/
    │   ├── AppLayout.tsx
    │   ├── Header.tsx
    │   ├── MobileNav.tsx
    │   └── Sidebar.tsx
    └── timer/PictureInPictureManager.tsx         # Always-on-Top Chrome Document PiP portal
```

---

## 7. Known Constraints / Architecture Notes

- **Single-User Model**: Currently designed for one personal user (`placement_tracker/user_progress` in Firestore) with no authentication layer; converting to multi-user requires scoping storage by `uid`.
- **Browser Iframe Restrictions**: External coding judges (LeetCode, GeeksforGeeks, Code360) block `<iframe>` embedding via `X-Frame-Options` / `CSP`, which is why the Focus Companion Drawer pairs an embedded YouTube player with a side-by-side popup launcher and return check-in prompt for coding problems.
