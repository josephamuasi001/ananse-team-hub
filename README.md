# ANANSE Team Hub

The shared progress board for the five members of the DCIT 313 **ANANSE** project: an agent that takes one cassava or maize leaf photo and diagnoses it (with a sourced guidance card), asks for a retake, or refers the farmer to an extension officer.

The hub shows each member's part of ANANSE, their checklist with step-by-step guides, their study videos and Git record, the roadmap and milestones up to the viva, the handbook requirements, and a "How it works" page with the three actions and the targets from the pitch. It also has **notifications for deadlines and meetings**, a **team chat with announcements** and a **built-in video meeting room**. Everyone sees the same progress, saved in MongoDB.

It is a fork of the team's Choply hub (same engine), with ANANSE's content: the problem pitch, the roadmap and build guide (28 Nov 2026) and the DCIT 313 handbook.

## Who builds what

The team builds ANANSE **from scratch** in the team repo [DCIT313-AI-ANANSE/ananse](https://github.com/DCIT313-AI-ANANSE/ananse), each member building the part the roadmap (28 Nov 2026) gives them.

| Member | Role (roadmap) | Builds |
|---|---|---|
| Joseph Amuasi | Team lead & app UI | Repo set-up, `config.json`, `decide()` with the crop mask, the case logger, the Gradio app (`app.py`) and the three result cards, integration, M3/M4, the report, submission |
| Roland Yeboah Tenkorang | ML lead | Notebooks 02–03: baseline, fine-tuning, the training runs, tag `model-v1.0`, report §4 |
| Gladys Anobea Antwi | Data & research lead | Notebook 01: CCMT download, duplicates, the 70/15/15 split; the datasheet, `guidance.json` with sources, related work, error analysis |
| Wendy Afi Adeti | Backend | Notebook 04 (temperature calibration, the threshold), the TFLite export, `ananse/pipeline.py` (`predict()`: quality → model → decide() → log), the TFLite runtime, deployment, timing and phone testing, slides, the demo video |
| Sadiq Moro Ayariga | Testing | `quality.py`, the test plan and tests, the final evaluation, the field check, reviewing every PR |

**What the checklists ask for.** Each member's checklist follows the roadmap's tasks for their part, in build order, with a step-by-step guide for every task: build it on its own branch, open a PR, Sadiq reviews, a teammate merges. Rules: numbers in `config.json`, seed 42, the test set frozen before tuning and used once after the model freeze (27 Dec), no LLM, cited advice only, no personal data, and AI help logged. Every member has both **code** and **writing** tasks; the seed refuses a checklist without both.

Six milestones: **M1** set up and data split (9 Dec) · **M2** baseline, M3 handed in (17 Dec) · **M3** model frozen, agent built (27 Dec) · **M4** integrated, M4 handed in (8 Jan) · **M5** evaluated and written (12 Jan) · **M6** submitted and defended (14–15 Jan).

## For teammates: how to register

Open the hub and click **Log in** at the top right, then **Create an account**. Enter your name, an email, a password of at least 8 characters and **your 8-digit student ID**, and pick your own name from the list. The student ID must match the name you pick. You can then tick your own tasks, watch your study videos in the hub, and post in the Chat. Anyone with the link can view the hub; the controls stay locked until you log in. Everyone can see every dashboard, but only the owner can change it.

## Tasks ticked from GitHub

The hub reads the team repo (`DCIT313-AI-ANANSE/ananse`) every 5 minutes, and straight away when someone opens it after a quiet spell. Anyone logged in can press **Check now**.

- **Task codes.** Every task shows a short code such as `RY-7KQ` (click to copy). Put `Done: RY-7KQ` in the description of the PR that finishes it. When the PR is **merged**, the task ticks itself and links to the PR. Only the PR's author can tick their own tasks this way.
- **Automatic tasks** (marked *auto*): "Open your first code PR", "Open your writing PR", the two "Review and merge" tasks and "Link your Git email" tick themselves.
- **Code or writing.** A commit or PR counts as *writing* when every file it changes is under `docs/`, a `*.md` file or slides; otherwise it counts as *code*. Targets per member: 8 commits (at least 4 code and 2 writing), 3 PRs opened, 2 teammates' PRs merged.
- **By hand.** Tasks with no trace in a PR (set-up, checks against sources, photos, hand-ins, uploads, meetings, the viva) are ticked by hand.
- GitHub usernames are in `server/src/seed/data.ts`: josephamuasi001 (Joseph), Rolie-CODE (Roland), anobea (Gladys), Afi-1 (Wendy), DIQ7 (Sadiq).
- **Set-up:** add `GITHUB_TOKEN` on Render (Environment): a GitHub token that can read the team repo (it is public, so any token works; without one GitHub's rate limit is low). Without it, everything is ticked by hand. To preview a check without changing anything: `GITHUB_TOKEN=... npm run github:check --prefix server`.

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
