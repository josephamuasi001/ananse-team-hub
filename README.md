# ANANSE Team Hub

The shared progress board for the five members of the DCIT 313 **ANANSE** project: an agent that takes one cassava or maize leaf photo and diagnoses it (with a sourced guidance card), asks for a retake, or refers the farmer to an extension officer.

The hub shows each member's part of ANANSE, their checklist with step-by-step guides, their study videos and Git record, the roadmap and milestones up to the viva, the handbook requirements, and a "How it works" page with the project's real results. It also has **notifications for deadlines and meetings**, a **team chat with announcements** and a **built-in video meeting room**. Everyone sees the same progress, saved in MongoDB.

It is a fork of the team's Choply hub (same engine), with ANANSE's content: the problem pitch, the roadmap and build guide (28 Nov 2026) and the DCIT 313 handbook.

## Who owns what

| Member | Role (roadmap) | Owns |
|---|---|---|
| Joseph Amuasi | Team lead | Decision rules + logger (`agent.py`, `logger.py`), notebook 06, M3/M4 hand-ins, the report, submission |
| Roland Yeboah Tenkorang | ML & backend lead | Notebooks 02–04: baseline, fine-tuning, calibration, threshold, TFLite |
| Antwi Gladys Anobea | Data & research lead | Notebook 01, the split, the datasheet, `guidance.json` and its sources, the literature |
| Wendy Afi Adeti | UI/UX & frontend | `app.py`, the result cards, phone testing, slides, the demo video |
| Sadiq Moro Ayariga | Testing | `quality.py`, the tests, the evaluation tables, the field check, reviewing every PR |

**What the checklists ask for.** The code, model and results already exist in the ANANSE repo: `model-v1.0` is frozen and the test set has been used once. So nobody retrains or re-tunes anything. Each member *owns* their part instead: they re-run or check it themselves, do the roadmap items still open (spot-check, guidance check against sources, field check, notebook 06, slides, demo video), rewrite their report sections in their own words, write their own row in the contribution log, and practise defending it alone at the viva. Every member has both **code** and **writing** tasks; the seed refuses a checklist without both.

Six milestones: **M1** set up and own your part (13 Dec) · **M2** M3 handed in (17 Dec) · **M3** checked and field-tested (3 Jan) · **M4** M4 handed in (8 Jan) · **M5** report, slides and video (12 Jan) · **M6** submitted and defended (14–15 Jan).

## For teammates: how to register

Open the hub and click **Log in** at the top right, then **Create an account**. Enter your name, an email, a password of at least 8 characters and **your 8-digit student ID**, and pick your own name from the list. The student ID must match the name you pick. You can then tick your own tasks, watch your study videos in the hub, and post in the Chat. Anyone with the link can view the hub; the controls stay locked until you log in. Everyone can see every dashboard, but only the owner can change it.

## Tasks ticked from GitHub

The hub reads the ANANSE repo (`josephamuasi001/Ananse-----`) every 5 minutes, and straight away when someone opens it after a quiet spell. Anyone logged in can press **Check now**.

- **Task codes.** Every task shows a short code such as `RY-7KQ` (click to copy). Put `Done: RY-7KQ` in the description of the PR that finishes it. When the PR is **merged**, the task ticks itself and links to the PR. Only the PR's author can tick their own tasks this way.
- **Automatic tasks** (marked *auto*): "Open your code PR", "Open your writing PR", "Review and merge a teammate's PR" and "Link your Git email" tick themselves.
- **Code or writing.** A commit or PR counts as *writing* when every file it changes is under `docs/`, a `*.md` file or slides; otherwise it counts as *code*. Targets per member: 5 commits (at least 2 code and 2 writing), 2 PRs opened, 1 teammate PR merged.
- **By hand.** Tasks with no trace in a PR (Kaggle runs, checks against sources, photos, uploads, meetings, the viva) are ticked by hand.
- GitHub usernames are in `server/src/seed/data.ts`. **Sadiq's is still missing:** add `github:"<username>"` to his entry and run `npm run seed`.
- **Set-up:** add `GITHUB_TOKEN` on Render (Environment): a GitHub token that can read the ANANSE repo. Without it, everything is ticked by hand. To preview a check without changing anything: `GITHUB_TOKEN=... npm run github:check --prefix server`.

## Stack

- **client/**: React, Vite, TypeScript and React Router.
- **server/**: Node, Express, TypeScript and Mongoose (MongoDB Atlas), JWT auth (bcrypt passwords), Socket.IO for the meeting room (calls are browser to browser over WebRTC).
- In production Express serves `client/dist` and returns `index.html` for every route outside `/api`. It deploys to Render as one web service (`render.yaml`).

## Run it locally

```bash
cp server/.env.example server/.env   # then fill in MONGODB_URI (database /ananse-hub) and JWT_SECRET
npm run build                        # installs and builds client and server
npm run seed                         # loads the team data (safe to rerun)
npm run dev                          # API on :4000, React on http://localhost:5173 (proxies /api)
```

| Script | What it does |
|---|---|
| `npm run build` | Installs and builds the client, then compiles the server |
| `npm start` | Runs `server/dist/index.js` (the API and the built client) |
| `npm run dev` | Runs the server and Vite together |
| `npm run seed` | Reloads members, tasks (with guides), videos, requirements, settings and the deadline events from `server/src/seed/data.ts` and `guides.ts`. **Progress, accounts, chat and member-added events are kept.** To start progress from zero: `npm run seed -- -- --reset-progress`; to also delete all accounts: `npm run seed -- -- --reset-users`. |

### Environment variables (`server/.env`, never committed)

| Name | Purpose |
|---|---|
| `MONGODB_URI` | Atlas connection string, including the database name (`/ananse-hub`) |
| `JWT_SECRET` | A long random string used to sign login tokens |
| `GITHUB_TOKEN` | Read access to the ANANSE repo, so merged PRs tick tasks and Git records count themselves |
| `PORT` | Port for Express (defaults to 4000; Render sets it) |
| `CLOUDFLARE_TURN_KEY_ID`, `CLOUDFLARE_TURN_API_TOKEN` | Meeting relay (TURN) for members on mobile data or strict Wi-Fi (alternatives in API.md) |

## Deploy on Render

1. Push this folder to its own GitHub repo (e.g. `ananse-team-hub`).
2. Render → **New → Blueprint** → pick the repo. `render.yaml` sets the build, start and health check.
3. In the service's **Environment**, set `MONGODB_URI` (same Atlas cluster as Choply is fine, with database name `/ananse-hub`) and, optionally, `GITHUB_TOKEN` and the TURN keys.
4. After the first deploy, open the Render **Shell** and run `npm run seed` once (or run it locally against the same `MONGODB_URI`).

## Changing the content

Everything team-specific is in `server/src/seed/`: `data.ts` (members, tasks with their milestone and code/writing flag, milestones, deadlines, requirements, study topics, Git targets, events) and `guides.ts` (the steps for every task and milestone). Edit, then run `npm run seed`; ticks are matched by member and task text, so changing a task's text resets that one task.

See [API.md](API.md) for every route.
