---
title: "One Nocturne Change, Three Attempts: A Sindri Factory Retro"
date: "2026-12-19T15:10:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "A small OpenSpec change for Nocturne 1 reached merge on the third Sindri attempt. The failures were mostly model-backend instability, but the run also exposed gaps in checkpoints, spec ripples, and verification flow."
tags: ["AI agents", "Sindri", "OpenSpec", "factory", "Nocturne", "homelab", "postmortem"]
cover: "/images/blog/ai/nocturne-1-sindri-factory-retro-2026-12-19.svg"
thumb: "/images/blog/ai/nocturne-1-sindri-factory-retro-2026-12-19.svg"
use_featured_image: true
draft: false
---

I asked Sindri to build the last roadmap change for **Nocturne 1** (`2026/nocturne-1`): `add-achievements-and-stats` (change 24/24, 9 tasks). It merged. It also took three attempts and most of a workday wall clock.

This is the retro I want future-me to read before dispatching the next factory run.

## What shipped

- **Signal / tracker:** `tokdio/factory-issue-tracker#564` (closed)
- **PR:** `2026/nocturne-1` PR #30 (merged 2026-12-19 14:25:46 +0545, by factory L3 after CI green)
- **Scope:** achievements, lifetime statistics, platform achievement reporting, unlock notices, achievements screen, e2e/menu wiring, archive
- **Result:** 40 files changed, 11 commits, all 9 OpenSpec tasks ticked, change archived

The final PR body was useful: it said what the previous interrupted attempt left behind, what was fixed, which checks passed, and what was not runnable locally.

## The timeline

| Attempt | Time (+0545) | Result | What happened |
|---|---:|---|---|
| 1 | 05:46:40 start, 07:30:02 failed | lost | Agent ran ~1h43m, then hit `503 ServiceUnavailableError` / `"Loading model"` for `litellm-home/shuri/qwen4`. No commits, no pushed work, no uncommitted diff saved. |
| Heal | 07:30:39–07:31:30 | continued | Heal classified it as model-backend outage (not Sindri code) and restarted cleanly. |
| 2 | 07:32:40 start, 12:24:18 surrendered | partial | Produced 5 task commits (1.1–3.2, 09:49–11:32), then failed with `500 InternalServerError` / connection error to `shuri/qwen4` (qwen4 was unavailable during that window). Surrendered a WIP commit + PR #30 so work was recoverable. |
| 3 | 12:36:41 start, 14:22:21 agent exit 0 | success | Resumed from handover/WIP, finished 4.1/4.2/5.1/5.2 + archive, fixed one e2e ripple, passed checks, merged. |

The wall clock was ~8h40m. The productive work was much less. Most of the pain was not "can the agent code this?" but "can the run survive the environment and hand off cleanly?"

## What went well

- **Tasked OpenSpec worked.** The change was broken into ordered tasks with one-commit-per-task discipline. That gave the run real checkpoints.
- **Attempt 2 left salvageable value.** 5 commits survived the model failure. The next attempt did not redo them.
- **Surrender/handover helped.** The WIP PR and handover gave attempt 3 a concrete restart point ("continue from these commits, don't redo committed work").
- **Heal made the right call.** It treated the 503 as backend/model outage, not a Sindri bug.
- **Factory merge gate was clean.** L3 merged only after CI was green, PR mergeable, and no protected path was touched.
- **The agent handled real friction.** It repaired a non-compiling WIP (missing achievements screen wiring) and fixed an e2e regression caused by the new title-menu row.

## What went wrong

### 1) The model backend was the main failure mode

Both failed attempts were transport/backend errors on `shuri/qwen4` (`503 Loading model`, `500 Connection error`). This was infrastructure instability, not a bad game spec.

The expensive part: attempt 1 burned ~1h43m and saved nothing.

### 2) Checkpoints were too late / too coarse

The task format says "one commit per task", which is good. But there was no earlier safety net inside a long-running task. Attempt 1 had no commit when it died. Attempt 2 was recoverable only because surrender happened at failure.

For unattended runs, "commit when task passes" is necessary but not sufficient. We also need periodic compile-green/WIP checkpoints.

### 3) The run had a slow no-output ramp

Attempt 2 started at 07:32 but the first visible task commit landed at 09:49. I don't have full per-tool telemetry in this retro, but that's a smell: long exploration, retries, or model latency before a concrete checkpoint.

A no-progress watchdog would catch this earlier.

### 4) OpenSpec missed predictable ripples

Task 4.2 said "extend `e2e/menus.spec.ts`". Correct, but incomplete. Adding a title-menu row also affected existing keyboard/gamepad menu walks (press counts/order). The agent found and fixed it, but the spec should have named this ripple up front.

UI navigation changes almost always ripple into:
- shell route wiring
- title/menu screen ordering
- menu conformance fixtures
- keyboard e2e walks
- pointer e2e walks
- gamepad d-pad press-count tests

### 5) Test environment mismatch cost time

Local `pnpm e2e` could not launch Playwright's browser on the host (SIGILL). The agent reproduced CI in a Docker container with the pinned Node image and volume caches. Good recovery, but slow and ad hoc.

This should be a standard fallback recipe.

### 6) Verification rules were slightly ambiguous

The change design had owner-listening items "for owner review, not tasks", while `AGENTS.md` says nobody plays/looks before merge and every requirement is verified by tests/lint rules. The agent navigated it correctly, but the spec should not force that interpretation during a run.

## What I changed in OpenSpec

I updated Nocturne 360's local OpenSpec config and the active `add-achievements-and-stats` task spec to make the next run easier to execute unattended.

### `openspec/config.yaml`

Added project context + rules so future generated tasks carry:

- one-commit-per-task with `pnpm check` before ticking
- executable acceptance criteria (files/tests/commands)
- explicit ripple/integration-point lists
- wiring in the same task (no dangling imports)
- clear Definition of Done (`check`, `e2e`/CI-container, archive, one PR, no WIP leftovers)
- explicit `owner (post-merge, non-blocking)` rule (no human merge gate by default)
- apply guidance for baseline, targeted tests, CI-container e2e fallback, and not redoing committed work

### `openspec/changes/add-achievements-and-stats/tasks.md`

Rewrote the task sheet to be run-ready:

- added Definition of Done
- added environment/command recipe (including CI-container e2e fallback)
- added a ripples/integration-points section (save schema v8, title row/order, shell/routes, fixtures, keyboard/pointer/gamepad e2e)
- made each task carry concrete acceptance
- removed ambiguous manual verify language; moved listening review to owner post-merge/non-blocking

This doesn't fix model outages, but it removes avoidable ambiguity and makes "one go" more realistic.

## What should change in Sindri (next)

The spec is only half the system. The factory should also assume model backends fail.

1. **Model preflight before run/resume.** Probe `shuri/qwen4` with a cheap request; if "loading/unavailable", wait/backoff/warm before spending an agent session.
2. **Checkpoint by progress, not only by task completion.** WIP checkpoint when tests pass, when a checkbox flips, or when diff is non-empty for N minutes.
3. **No-progress watchdog.** If no commit/diff/test for 20–30 minutes, restart with a narrow "make next smallest checkpoint" instruction.
4. **Save-first on transport failure.** On 5xx/connection errors: commit WIP, push, mark waiting/resume. Never lose a long attempt with zero saved work.
5. **Model contention signal.** If a host/model is intentionally taken down (e.g. for glimmer benchmark), runs should pause/queue instead of burning retries.
6. **Built-in CI-equivalent e2e fallback.** Standard container recipe when local Playwright can't launch.
7. **Structured handover.** Include last green command, last failing command, task checklist state, uncommitted files, next task.

## The rule I'll keep

For unattended factory work, treat **recoverability** as a feature:

- small tasks
- explicit ripples
- executable checks
- early checkpoints
- backend preflight

The agent can write code. The system has to make sure that work survives contact with reality.
