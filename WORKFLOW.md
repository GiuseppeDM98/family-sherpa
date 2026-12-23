# Workflow — standing instructions

> **Standing instructions for any AI agent working on this repo.** They are not suggestions and not
> per-session: they hold until this file says otherwise.
>
> **They live in the repo, not in agent memory**: memory is per machine and per install, so the
> rules drift apart; a tracked file travels with the clone. An agent with persistent memory saves
> one pointer to this file, not the rules. If the owner states a new rule, it is added *here*, in that session's commit: to section 3 if it holds
> for this repo only; if it holds for every repo, ask the owner, because it enters the standard
> first (`claude-config/prompts/WORKFLOW_STANDARD.md`) and reaches the repos from there.
>
> Sections 1-2 are the portable standard, identical across every repo that adopts it. Section 3 is
> the only project-specific part: it says what "automate it yourself" and "show the
> before and the after" concretely mean *here*.

---

## 1. Session and collaboration rules

1. **Never commit without explicit approval.** Do not run `git commit` (nor `--amend`) until the
   owner gives the OK for that session's work. Finish it, show the artifact of section 2 (or, for a
   change of documents alone, summarise the diff), then ask. Branches and edits need no approval.
   **That one OK closes the session** (2026-12-17): commit, push, pull request, merge into the
   integration branch, session branch deleted, as far as section 3 goes. «Ok, solo commit» stops
   at the commit. Production is not part of it: it starts only on a yes of the owner that names it
   (2026-12-23), also given beforehand or by naming the production branch. The session then does it,
   following section 3: it waits for the deploy, looks at the live site and records it in the
   documents with a docs-only commit of its own, as is a fix asked or found after the OK: rule 3
   holds up to the OK. Only the steps that need a secret of the owner, or that the machine's
   permissions reserve to the owner, stay the owner's.

2. **One branch per session.** Before starting implementation work, create a new branch from the
   branch that is active at the start of the session, or from the integration branch (section 3) if that
   one belongs to an earlier session. Check which one it is; never assume `master`/`main`.

3. **One commit per session.** Everything from a session is squashed into a single commit.

4. **Always answer in Italian** when working on this repo. This applies to the conversational
   channel; code, identifiers and comments stay in English. **Every tracked document is written in
   the repo's documentation language** (2026-11-01): English in the open repos, Italian where the
   repo's documentation is Italian (its WORKFLOW.md says which). In an English-language repo, Italian
   is reserved for the UI text a document quotes, page and feature names and the owner's own words, quoted as such. A guide still in the
   other language is rewritten when a session rewrites it anyway, never in a session of its own.

5. **Questions and proposals are asked interactively** (2026-09-11). A decision that is the owner's —
   which layers to build, on which surfaces, a wording — goes through the agent's interactive
   question tool, in groups of four, one topic at a time, multi-select where the options are not
   exclusive, the recommended option first; never a numbered list of questions in prose. Each option
   says what it entails: a step left to the owner, a cost, what will be seen.

6. **Figures in tests are invented and round, never the owner's** (2026-10-12). A unit-test
   fixture, an E2E decoy or a seed carries amounts like 2500, 1120, 50: the owner's real data never
   enters the repo, not even as an expected value. A copy of real data that § 3 provides for the
   captures serves them only, and phase G removes it.
   **Nothing of the owner's real data in a tracked file or a commit message** (2026-09-20, 2026-10-15; code comments
   too since 2026-11-15): a draft, comment, critique, screenshot, fixture or example sentence takes
   invented figures and generic names, never an amount, holding, account, start date or family
   detail from the real data. A public repo has no exception; a private one may waive or narrow it
   only in § 3, with the owner's decision and its date. Public data that is not the owner's (a
   listed company's published accounts) is not the owner's data.

7. **After an audit or an analysis, stop and wait for the owner's go-ahead** (2026-10-19). An audit,
   a review or an analysis ends with the findings; no file changes until the owner has chosen which
   fixes to apply and in what order (through rule 5). The independent reading of section 2 is not
   such an audit: its fixes belong to the session.

8. **Dependencies: compare at session start, upgrade in a session of their own** (2026-10-26). If
   the repo has a lockfile, a session first installs from it with every server stopped (`npm ci`,
   `pnpm install --frozen-lockfile`; 2026-11-17: the audit reads the lock),
   then runs the package manager's audit and compares it with
   `doc/guide/dipendenze.md`, which records the date of the last audit, the framework version and
   every open advisory with the owner's decision. The answer is one line: «dipendenze: invariate
   dal <data>» or «N avvisi nuovi: …». A new advisory is written into the guide with its decision,
   asked through rule 5; nothing is upgraded in that session. An upgrade is a session on its own
   branch with its own verification; never `audit fix --force` or the command an advisory suggests:
   the version is chosen and installed by hand, preferring a release at least a few days old. A
   missing guide is created by the session that notices it (`TEMPLATES.md`). A repo without a
   lockfile skips this rule.

9. **`SESSION_NOTES.md` is the session's temporary container** (2026-10-26). A working file in the
   repo root, created at the start of the session and never committed. Before the documents step it
   ends with one block per thing learned: *Cosa* (what was done), *Perché* (the decision behind
   it), *Nota* (traps and measurements, dated), *Dove va a fine sessione* (`AGENTS.md`
   if it holds for the whole repo · `doc/guide/<tema>.md` if a domain lesson · `WORKFLOW.md` if a
   session rule · `CLAUDE.md` if project state · a comment at the right line if it is the why of one
   line). The documents step, which comes before the gates, writes every entry into its
   destination and deletes the file; a note that names no destination is lost. A `SESSION_NOTES.md` still on the
   remote means a session was not closed.

10. **The commit's «Model: … · effort …» line is never asked** (2026-11-18, 2026-12-17). A session
    that implements a spec writes its own model and the effort the spec names; without a spec it writes its
    own model, and the effort only if it knows it. The owner says so if they changed either.

---

## 2. Verification (*collaudo*)

The session that writes a change verifies it whole, before its single commit (2026-12-17). **Every
phase, A to G, is the agent's.** The owner reads one artifact at the end and answers: OK, or what to
change. This section says what must be true; the `collaudo` skill (`~/.claude/skills/collaudo/`)
holds the scripts and the page. Where the skill is missing (a cloud session), say so and follow this
section by hand.

### Five obligations

1. **You prepare the test data.** A throwaway script, never tracked, plants **decoy words** that
   exist nowhere else in the data (*fenicottero*, *ornitorinco*). Where a list changes: zero, one
   and many rows.

2. **Run the phases in a row**, without waiting for a go between them. Stop only for a step of the
   closed list in obligation 4: one step per message, with the exact command or page and its
   expected outcome.

3. **State the expected outcome before running, not after**: otherwise the reading bends to fit what
   happened.

4. **Automate every check.** Drive a real browser with a test identity, and verify against the
   database or the HTTP response, never the look of the page alone. See a new check fail once before
   you trust it. A guard takes the pair: one's own resource accepted, someone else's refused, same
   shape. **Only these steps are the owner's**: the yes to production, and those of its steps that
   need a secret of the owner · a real login (OAuth, MFA, a protected preview) · a real phone or
   device · a call to a paid model or service · paper · hardware or secrets. A spec names the step
   and its reason. A text that asks more of the owner is out of date: this list wins, and the
   session corrects it in the files it edits anyway.

5. **Show the before and the after in one artifact, then ask for the OK.** Before the first
   edit, capture on the starting code every screen that will change. At the end, capture them again
   with the same script, data, clock and widths. Use the copy of real data § 3 names, or fixtures
   when that copy lacks the state to show. With nothing visible, the pair is a measure or an answer,
   before and after. Captures of real data live only in the scratchpad and in the private artifact,
   never in a tracked file.

### The phases

| | Phase | What it establishes |
| --- | --- | --- |
| **A** | Invarianza | What worked before still works |
| **B** | Cambio di contesto | The new role or state is really active |
| **C** | Comportamento nuovo | It does what it must, and not what it must not |
| **D** | Sotto la UI | The same rules hold when the route is called directly |
| **E** | Casi negativi | Someone without rights is refused, with the right error |
| **F** | Prima e dopo | It looks, answers and reads right to the person who uses it |
| **G** | Ripristino | Configuration restored, fixtures and scripts removed |

Skip a phase that has no object, and say so. What a phase finds becomes a test. Phase F is three
checks:
- **Look**: open every pair yourself, beside probes for overflow, widths and console errors.
- **Use**: real clicks and keys on every control that changed. It answers, or says beside itself why
  it is off; a field keeps a long and a decimal value; the page holds still while content arrives;
  the time from click to answer is compared with the before.
- **Read**: list every new word, label and figure with what it counts. Recalculate each new figure
  from the raw data, not with the app's code. An agent that has not read the spec says what it
  understands. A rule of the owner's that the spec does not state becomes a question in the artifact,
  with the figure beside it: two at most.

**An anomaly blocks the commit**, even seen once: a wrong figure, a lost write, a control that does
not answer. Explain it and fix it, or put it at the top of the artifact for the owner to decide.
Never file it as a blind spot.

### The independent reading

After the last change to the code, read-only agents that have not seen the conversation compare the
diff with every criterion, decision and shared contract of the spec, and look for who else reads the
data it changes. Another agent tries to refute each finding. Fix what stands, with its test, and have
the fixes read again, until a round finds no runtime defect; after three rounds, what is left goes to
the owner. The same commit moves what is still true into the guides and deletes the spec: no later
session retires it. A step left to production stays in the series index until it is done.

### The suite and every long run

**Documents first, suite last** (2026-11-22). Finish every edit, documents included, before the
gates. Change nothing in the repo while the suite runs; if a file changes after, run it again.
**One launcher, one waiter** (2026-12-17): the skill's `corsa.mjs` runs it in view in the Terminal
panel, output not redirected; its wait, in the background, ends when the run ends, dies, goes silent
or loses a service. Write no other wait. Reds that follow a dead service are not results.
**A browser suite on a shared backend gives each worker its own data** (2026-11-26): a database,
project or tenant picked by the worker's index and seeded alike. Specs name no backend or session by
literal (one helper does), read nothing another file wrote, wait on conditions and not on time; the
trace is kept only on a retry; the whole run uses a production build. The worker count is measured,
and a test green only at its retry is read like a red. § 3 carries the line `Browser tests: workers <N> ·
isolation <mechanism> · whole run <wall> on <date> (<tests> tests)`; `workers 1` gives its reason.
Nothing else runs on the machine while the suite is measured or gated.

### The artifact

One private page in plain words, checked at 1280 and 390 before it is shown, its link in the last
message. In this order: what is asked of the owner and what could go wrong · what changes, for whom
and from when · what needs the owner's eye (words, figures, look) · the pairs, most important first,
identical ones counted in one line · the defects found · the phases · **what was not covered, and who
covers it** · the steps left to the owner. If the owner asks for a change, capture again the pairs it
touches and update the same page: the capture and seeding scripts stay in the scratchpad until the commit.

### Closing

`node ~/.claude/processi-collaudo.mjs` is the first gate (2026-11-09): zero, or none starts. Close
only what this session started; another session's processes are never touched, unknown ones only on
the owner's yes. The outcome is one line in `CLAUDE.md`; the signals, with one line on the defects
found and by whom, go in the commit message. *A verification that was not recorded counts as not
done.*

---

## 3. What this means in THIS repo

The rules above are the standard. This section is the local translation of obligations 4 and 5: it
changes from repo to repo and is the only part to rewrite when the tooling changes.

Project conventions stay where they are and are not repeated here: `CLAUDE.md` (its own *Rules* 1-5,
project conventions, the map of what exists, the status), `AGENTS.md` (environment and tooling
gotchas, most of them Windows-specific), `SETUP.md` (from a fresh clone to a running dev server),
`PRODUCT.md` / `DESIGN.md` (product and visual system), `DEVELOPMENT_GUIDELINES.md` and
`COMMENTS.md` (code and comment standards).

### How far the «ok» goes here: the pull request, not the merge (2026-12-17)

- `main` is the only branch: default, integration and production at once (`git branch -a`: `main`
  and `origin/main`, plus pull-request branches). The app is deployed on Vercel (`README.md`) by
  Git-triggered deploys (`.vercelignore`; seen in GitHub's deployments on 2026-12-17), so **a merge into
  `main` publishes to production**.
- So the owner's «ok» is: commit, push, a pull request to `main`, CI green on it. **The
  merge is production**: the session does it when the owner writes «ok, unisci» (2026-12-23).
  It ends with the PR link and green CI; the next session deletes the merged branch.
- CI (`.github/workflows/ci.yml`) runs the four checks below on every push and pull request to `main`.

### Data: a public repo, and a dev `.env` that is not a throwaway

- The GitHub repo is **public** (AGPL-3.0): rule 6 applies with no exception. Nothing of the
  owner's family enters a tracked file, screenshots included (`docs/assets/` and `public/landing/`
  must come from the demo seed only).
- The dev `.env` points `TURSO_DATABASE_URL` at a **cloud Turso database** (`libsql://…`), which
  may hold the owner's real family alongside the demo one (`AGENTS.md`, "Server Actions can't be
  driven with curl"). A verification never writes to it and never reads unscoped from it. Every
  fixture, decoy and test identity lives in a **throwaway SQLite file** instead (below). There is no
  copy of real data for the captures: they use the demo seed.
- `local.db` and `ci.db` in the root are empty, gitignored files: `ci.db` is the CI's
  (`ci.yml` sets `TURSO_DATABASE_URL: file:ci.db`), `local.db` is the fallback of
  `drizzle.config.ts` when no URL is set. Neither is migrated, and neither is the dev database.

### The gates, in this order

- Package manager: **pnpm** (`pnpm-lock.yaml`; CI uses pnpm 11 and Node 22; this machine has
  Node 24). If `pnpm` is missing, `npm install -g pnpm` (`AGENTS.md`, not corepack).
- **First gate: `node ~/.claude/processi-collaudo.mjs --radice .` must say 0** (collaudo scripts and
  services alive in the repo, § 2; `--chiudi` closes this session's). Zero, or the gates below do not start.
- The four checks, from `package.json`, all required by `SETUP.md` §7 and run by CI:
  - `pnpm lint` → `eslint .`
  - `pnpm typecheck` → `tsc --noEmit`
  - `pnpm test` → `vitest run` (unit tests only, `environment: "node"`, 22 `*.test.ts` files under
    `src/lib/`; a test that imports anything touching `env` uses `TEST_ENV` from
    `src/test/env-fixture.ts`, `AGENTS.md`)
  - `pnpm build` → `next build --webpack`, the only check that walks the client bundle graph
    (`node:crypto` leaking into a `"use client"` file passes lint and typecheck and fails here).
- `pnpm test` and `pnpm build` run through `corsa.mjs` (§ 2), with no `--porte`: they need no service.

Browser tests: none. There is no E2E suite (checked 2026-12-17).

No Playwright or Cypress in `package.json`; `playwright` appears in the lockfile only as an optional
peer of Vitest. Adding a real dependency is the owner's decision (rules 5 and 8); the minimum for a
proper suite would be `@playwright/test` as a devDependency, a `globalSetup` that migrates and seeds a
throwaway file DB and signs in once, and a parked `storageState`.

### The isolated environment and the test identities

There is no docker-compose and no emulator; isolation is a throwaway SQLite file, overriding the env
vars **before** the command (an already-set variable wins over `.env`). From `AGENTS.md`
("Verifying the AI pipeline…", "Screenshots / headless browser"), in Git Bash:

```bash
rm -f verify.db*
TURSO_DATABASE_URL="file:verify.db" TURSO_AUTH_TOKEN="dummy" pnpm drizzle-kit migrate
TURSO_DATABASE_URL="file:verify.db" TURSO_AUTH_TOKEN="dummy" pnpm db:seed
```

- `drizzle-kit` rejects an empty auth token even for a `file:` URL: any non-empty dummy works.
  `*.db` files are gitignored.
- `pnpm db:seed` (re)creates "Famiglia Demo" and its user `demo@familysherpa.dev` (role `admin`,
  dates anchored to today, so the dashboard, deadlines and meds screens are not empty). The demo
  user has **no `password_hash` by design**: to sign in, a scratch script sets a bcrypt hash on the
  throwaway DB only; a new `pnpm db:seed` wipes and recreates the user.
- A second identity (for the negative half of a guard, or a second family member) is a scratch
  script that inserts a user with a bcrypt hash and its own family, or joins the demo family with
  its invite code. Sign-up through `/signup` is gated by `AUTH_ALLOWED_EMAILS`, which the dev `.env`
  sets.
- Roles: `family_members.role` is `admin` | `member`, but today it is only displayed (Settings); no
  code path authorizes on it. **Phase E here is another family's data**: the cross-tenant pair (own
  family must succeed, other family must fail) needs two users in two families on the throwaway DB.
- Scratch scripts must live **inside** the repo, or `tsx` cannot resolve `node_modules`
  (`AGENTS.md`), and run with `pnpm tsx --env-file=.env <script>` after the overrides above. There
  is **no gitignored scratch folder yet**: until one is added to `.gitignore` (the owner's call),
  a scratch script is deleted in phase G and checked with `git status`.

### Obligation 5: how to photograph the before and the after

- **The server**: `TURSO_DATABASE_URL="file:verify.db" TURSO_AUTH_TOKEN="dummy" PORT=3100 pnpm dev`
  (`next dev --webpack`), started with `run_in_background`, checked with a `curl` on
  `http://localhost:3100`, stopped by PID in phase G. Never the plain `pnpm dev` on :3000: it uses the
  cloud DB.
- **Getting in**: email and password on `/signin` (Credentials provider, JWT sessions; no OAuth, no
  MFA). In the plan, `accesso` is the form itself, with the password set on the throwaway DB:
  `{ "url": "/signin", "passi": [["scrivi", "Email", "demo@familysherpa.dev"], ["scrivi", "Password", "<temporary>"], ["clic", "Accedi"]] }`.
  A script without a browser gets the same session cookie from `/api/auth/csrf` +
  `POST /api/auth/callback/credentials` (`AGENTS.md`, "Server Actions can't be driven with curl").
- **So the screen is not empty**: `pnpm db:seed` on the throwaway DB, then the invented rows the
  change needs. The seed anchors its dates to today: freeze the plan's clock after seeding, and seed
  again before the after if the day has changed.
- **The pages**: logged out, `/` rewrites to the public `/welcome` landing; signed in, `/` is the
  dashboard. Then `/deadlines`, `/inbox`, `/assets` (`/assets/<id>?tab=costi`), `/meds`, `/settings`.
- **Playwright is not in this repo**: the captures take it from a nearby repo (skill `collaudo`). A
  throwaway script that needs it here adds and removes it as in `AGENTS.md` ("Screenshots / headless
  browser").
- **Recharts renders blank in a full-page screenshot** (`AGENTS.md`): the dashboard charts are
  captured in the viewport, scrolled to the chart, never with `intera: true`.
- **Anything about web push or the installed PWA** needs `pnpm build` + `pnpm start` (same overrides
  and port), with `AUTH_TRUST_HOST=true`, already set in the dev `.env`: the service worker is
  disabled in `next dev` (`AGENTS.md`, "Testing web push locally").
- **Out of reach of a capture, and what is measured instead**: a Telegram conversation and a push
  notification on a device. In their place: materialization of an invented `parse_result` (no model call)
  by a scratch script on the throwaway DB (`AGENTS.md`, "Verifying the AI pipeline…"), the rows it
  writes, and the JSON bodies of the cron endpoints (below).

### Obligation 4: automate it here

- Without a browser, server-rendered pages are checked with `curl -b` and the session cookie above,
  grepping the RSC flight payload for the props (`AGENTS.md`, "Verifying a dashboard/RSC page
  without a browser"). **Server Actions cannot be curled** (the action id is a build hash): drive them
  through a real browser, or replicate their Drizzle queries in a scratch script and say that this
  checks the logic, not the wiring.
- Cron endpoints (`/api/cron/daily`, `/api/cron/therapy`) are plain handlers gated by
  `Authorization: Bearer $CRON_SECRET`: call them with `curl`, or import `GET`/`POST` in a scratch
  script against the throwaway DB (`AGENTS.md`, "Testing web push locally").
- **Reading the real state back**: a scratch `tsx` script with Drizzle queries, always filtered by
  the family or user just created, never an unscoped `select()`; or `pnpm db:studio` with the same
  `TURSO_DATABASE_URL`/`TURSO_AUTH_TOKEN` overrides. `drizzle-kit` loads `.env` by itself, so a bare
  `pnpm db:studio` or `pnpm db:migrate` opens the cloud DB.
- **The owner's steps here** (§ 2, obligation 4): the yes to the merge into `main`, which is production;
  the migration of the production database (`pnpm db:migrate`, which reads `.env`: the cloud DB), before
  the merge when it adds a table or a column, after it when it drops one; production setup (Vercel environment variables, the cron-job.org schedule, `SETUP.md` §9); the real
  Telegram round-trip, because it needs a real bot and its secrets, a public tunnel (`cloudflared`,
  `SETUP.md` §6) and real Claude/Groq calls billed per message; a web-push notification shown on a
  real phone or device.

### Where things are recorded

- **`SESSION_NOTES.md`**: the session's working file in the root (rule 9). **Not in `.gitignore`**,
  by choice (2026-10-27): check `git status` before the commit. Before the documents step it ends
  with one block per thing learned or decided (*Cosa*, *Perché*, *Nota* with traps and measurements
  dated, *Dove va a fine sessione*), with these destinations in this repo:
  `AGENTS.md` (an environment or tooling lesson valid for the whole repo) · `doc/guide/<tema>.md`
  (a domain lesson; the folder exists since 2026-10-27 with `dipendenze.md`; `docs/` holds only
  the README screenshots) · `WORKFLOW.md` (a session rule) · `CLAUDE.md` ("What exists today"
  for the codebase map, "Current status" for project state) · `SETUP.md` (a setup or self-hosting
  step) · `PRODUCT.md` / `DESIGN.md` (a product or visual-system decision) · a comment at the right
  line (the why of one line). The documents step writes every entry into its destination, then
  deletes the file.
- **Verification outcome**: `CLAUDE.md` → `## Current status` → the `### Latest — <title> (<date>)`
  entry, replaced each session; what stays open goes in `### Known limits carried forward`. The
  signals (check results, test counts, defects found and by whom) go in the commit message.
- **Dependency guide**: `pnpm-lock.yaml` exists, so rule 8 applies (`pnpm audit --json`), compared
  with `doc/guide/dipendenze.md` (created 2026-10-27: audit date, framework versions, open
  advisories with the owner's decision).
- **`Draft Release Temp.md`**: not kept at the moment. It existed from the spec sessions until the
  v1.0 notes (deleted in `34fc3d7`, 2026-07-21); its last model (title `# Release notes — v1.0`,
  a short intro, then one section per product area) is in `git show cccd288:"Draft Release Temp.md"`.
  If a session brings it back, it follows that model and the standard rules: no private data (this
  repo is public), never that a spec was done.
