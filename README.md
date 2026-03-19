# Happen Task Queue

Internal sales task queue for Happen Ventures reps. Reps review AI-generated tasks (emails, calls, data fixes) and approve, skip, or cancel them in rapid-fire mode.

## Project Structure

```
happen-task-queue/
├── index.html          ← Main HTML (layout + structure only)
├── css/
│   └── styles.css      ← All styles (organized by section)
├── js/
│   ├── data.js         ← User credentials + sample task data
│   ├── auth.js         ← Login, logout, forgot password, sessions
│   ├── queue.js        ← Task rendering, filters, actions, animations, keyboard shortcuts
│   └── app.js          ← Entry point (just calls initLogin)
└── README.md           ← This file
```

## Load Order

Scripts must load in this order (declared at bottom of `index.html`):

1. **data.js** — Defines `USERS` and `SAMPLE_TASKS` globals
2. **auth.js** — Defines `currentUser`, `$()`, `initLogin()`, `doLogin()`
3. **queue.js** — Defines `initQueue()`, `renderTask()`, all task actions
4. **app.js** — Calls `initLogin()` to boot everything

## File Responsibilities

| File | What lives here | What does NOT belong here |
|---|---|---|
| `index.html` | HTML structure, element IDs, SVG logos | No inline styles, no inline scripts |
| `css/styles.css` | All visual styling, CSS variables, responsive breakpoints | No layout logic that depends on JS |
| `js/data.js` | User auth data, task data, constants | No DOM manipulation |
| `js/auth.js` | Login/logout flow, session persistence, forgot password modal | No task rendering |
| `js/queue.js` | Task card rendering, filter logic, approve/skip/cancel, animations, toasts, keyboard shortcuts | No auth logic |
| `js/app.js` | Initialization only | No feature code |

## Brand Guide

- **Font:** Poppins (400, 500, 600, 700)
- **Primary:** `#32BDAE` (teal)
- **Accent:** `#A2FFE1` (mint)
- **Text:** `#1D1D1D` (near-black, never pure black)
- **Backgrounds:** `#FFFFFF` (cards), `#F8F8F8` (page)
- **Borders:** `#F0F0F0`
- **Border radius:** 10–16px
- **Shadow max:** `0 2px 8px rgba(0,0,0,.06)`

## Features

- **Per-user login** with session persistence (sessionStorage)
- **Forgot password** modal (simulated email reset)
- **Source Agent** chip on every task (Reply Router, Deal Mover, Sales Manager, Lead Generator)
- **"Why" reason bar** explaining why each task was created
- **Skip dropdown** with 1 Day / 3 Days / 1 Week snooze options
- **Cancel Task** button (separate from skip)
- **Filter tabs** — All, Emails, Calls, Data Fix, Urgent
- **Sticky queue bar** — progress + filters always visible while scrolling
- **Keyboard shortcuts** — A (approve), S (skip 1d), D (skip 3d), W (skip 1w), X (cancel)
- **Slide animations** on task transitions
- **Toast notifications** on every action
- **AirCall integration** — phone chips link to `phone.aircall.io` click-to-call
- **HubSpot links** — Deal + Contact chips link directly to HubSpot records
- **Inline editing** — Subject and body fields are editable on the card

## Users

| Username | Password |
|---|---|
| mario | Mango#Reef7 |
| milos | Cobalt!Pine3 |
| danny | Anchor$Wave9 |
| ivan | Prism@Bolt5 |
| jessica | Happen!CEO22 |

## Deployment

Hosted on Netlify: `clawbot-queue.netlify.app`
- **Site ID:** `f5be23bd-87bd-4779-bb0e-e06552d2d632`
- **GitHub repo:** `Happenventures2/clawbot-queue`
- Auto-deploys on push to `main`

## TODO (Next Steps)

- [ ] Replace `SAMPLE_TASKS` in `data.js` with Airtable API calls (Revenue Command Center base)
- [ ] Wire approve action to send email via Gmail/n8n
- [ ] Wire skip action to update Airtable task record with snooze date
- [ ] Wire cancel action to mark task as cancelled in Airtable
- [ ] Add real password reset flow (currently simulated)
- [ ] Add per-rep task filtering (rep only sees their own tasks)
- [ ] Add batch approval mode
- [ ] Add rewrite buttons (Shorten, More Direct, Stronger CTA)

---

## Claude Context Prompt (for Juan)

Copy this into a Claude Project to give Claude full context on this codebase:

```
You are working on the Happen Task Queue, an internal sales task queue app for Happen Ventures.

TECH STACK: Vanilla HTML/CSS/JS, no framework. Hosted on Netlify (auto-deploys from GitHub main branch). Will connect to Airtable API for task data and Gmail/n8n for email sending.

PROJECT STRUCTURE:
- index.html — HTML structure only, references external CSS and JS files
- css/styles.css — All styles, uses CSS variables (:root), organized by section (login, modal, navbar, task card, actions, responsive)
- js/data.js — User credentials (USERS object) and task data (SAMPLE_TASKS array). This is the file to modify when wiring Airtable.
- js/auth.js — Login, logout, forgot password, session management via sessionStorage. Exports: currentUser, $(), initLogin(), doLogin()
- js/queue.js — Core app logic: task rendering, filter pills, approve/skip/cancel actions, slide animations, toast notifications, keyboard shortcuts. Exports: initQueue(), renderTask(), doApprove(), doSkip(), doCancel()
- js/app.js — Entry point, just calls initLogin()

SCRIPT LOAD ORDER MATTERS: data.js → auth.js → queue.js → app.js (each depends on globals from prior scripts)

BRAND: Poppins font, primary teal #32BDAE, accent mint #A2FFE1, near-black text #1D1D1D, white cards, off-white #F8F8F8 page bg, 10-16px border radius, minimal shadows.

KEY CONCEPTS:
- Each task has a "source agent" (Reply Router, Deal Mover, Sales Manager, Lead Generator) showing which AI bot created it
- Each task has a "reason" explaining WHY it exists (e.g., "Deal stalled 8 days", "Inbound reply detected")
- Skip has 3 options: 1 day, 3 days, 1 week (via dropdown)
- Cancel Task removes it permanently
- Keyboard shortcuts: A=approve, S=skip 1d, D=skip 3d, W=skip 1w, X=cancel
- Phone chips open AirCall click-to-call, LinkedIn/Deal/Contact chips link to external services

DEPLOYMENT: Netlify site ID f5be23bd-87bd-4779-bb0e-e06552d2d632, GitHub repo Happenventures2/clawbot-queue, auto-deploys on push to main.

When modifying code, always specify which file you're editing. Keep styles in CSS, data in data.js, auth in auth.js, queue logic in queue.js.
```
