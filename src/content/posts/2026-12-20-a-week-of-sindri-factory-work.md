---
title: "A Week of Sindri: Thirteen Merged Pull Requests and a Wrong Diagnosis"
date: "2026-12-20T17:30:00+05:45"
directory: ai
category: ["AI"]
categories: ["ai"]
excerpt: "Sindri's factory merged 13 pull requests into Nocturne 1 this week while I shipped 76 releases of Sindri itself. The two failures I blamed on model instability were my own estate: an out-of-memory kill and hand restarts."
tags: ["AI agents", "Sindri", "OpenSpec", "factory", "Nocturne", "homelab", "postmortem"]
cover: "/images/blog/ai/sindri-week-retro-2026-12-20.svg"
thumb: "/images/blog/ai/sindri-week-retro-2026-12-20.svg"
use_featured_image: true
draft: false
---

This is the retro of the week of 14 to 20 December 2026, all times Asia/Kathmandu (+05:45). It replaces one I published on 19 December and then removed. That one covered a single day and one record, and it got the cause wrong. I come back to that below, because the correction is the most useful thing the week taught me.

Sindri is the software factory I run on my own machines. A signal (a Forgejo issue) goes in, an agent works on a build host, and a pull request comes out. The factory's records live in `tokdio/factory-issue-tracker`, and its results in a scoreboard. Everything below comes from those two, from the repository history of Sindri and of Nocturne 1, and from my estate repository. The facts are in a sheet I wrote first, with the source of every number.

## The week in numbers

| What | Number | Source |
|---|---:|---|
| Commits on Sindri's `main`, 14 to 20 Dec | 812 by author date (816 in the log window) | `git log origin/main` |
| of which committed by factory bots | 44 of the 816 | same, by author name |
| Releases | 76 (v0.1.85 on 13 Dec evening, to v0.1.164 on 20 Dec) | `release:` commits |
| OpenSpec changes archived | 16 | `openspec/changes/archive/` |
| Owner decisions cited in commits | 22 numbers between OD-59 and OD-86 | `docs/decisions.md`, commit messages |
| Factory records opened | 158 (155 closed, 3 open) | `tokdio/factory-issue-tracker` |
| Pull requests merged into Nocturne 1 | 13 | Forgejo pulls API |

The cover chart shows the shape of the commits. Wednesday was the peak at 303; Friday and Saturday were quiet at 28 and 4. The quiet days are where the estate trouble below happened.

One number needs a caveat. Of the 158 records, 98 were on `tokdio/sindri-proving-ground`, a repository that exists only to test Sindri, and 20 were on Sindri itself. Only 16 were on Nocturne 1, and the rest were small proofs on GitHub-hosted repositories, LeaveBalance and Nocturne 360. So the record count measures how much I tested, not how much the factory delivered. The delivery story is the Nocturne 1 one.

## What the factory shipped

Nocturne 1 is a game with a roadmap of 24 OpenSpec changes. The factory builds one change per signal, works through its tasks in order, runs the checks, and opens a pull request. At the L3 level it also merges its own pull request once CI is green and its review has passed.

Thirteen such pull requests were merged between Monday and Saturday: #14 to #23, #27, #29 and #30. Together they add about 24,900 lines and remove about 1,250 (Forgejo's own counts, summed). Two more were work-in-progress drafts that the factory surrendered and I closed unmerged (#24 and #26).

Eight of the records ran start to finish with nobody touching them. For each, every run event carries a loop invoker and no instruction, heal or manual event appears. The scoreboard's rule is that a run counts only if nobody touched it between signal and pull request.

| Record | Change | Time to PR |
|---|---|---:|
| #416 | add-menus | 2 h 29 min |
| #418 | add-sky-and-results | 11 h 01 min |
| #426 | add-settings | 4 h 45 min |
| #428 | add-timing-and-controls | 5 h 54 min |
| #431 | add-pause | 2 h 39 min |
| #432 | add-gamepad-support | 2 h 56 min |
| #446 | add-game-feel | 5 h 47 min (after an automatic resume from a 502) |
| #555 | add-tonight | 4 h 22 min |

The median is about 4 h 33 min. I computed that from the scoreboard rows; it is my arithmetic, not a field in the data. Some rows count from the start of the run rather than the signal, a gap of seconds, and #446 counts from the start of its second attempt. #418 is the longest of the eight.

That leaves five of the 13. Record #415 (PR #15, add-save-data) shows only loop invokers in its event log, so it also ran unattended, but the scoreboard has no row for it. I did not trace the record behind PR #14. #22 (add-onboarding, record #433) took five attempts across a day. Three of the attempts ended in a `factory-bug` alert, heal stopped twice, and the loop resumed the run until it finished at 07:56 on 16 December. #29 and #30 (records #560 and #564) are the two I come to next.

What did not ship: #455 (add-tonight) failed three times on a model that could not be reached (`getaddrinfo ENOTFOUND litellm.home`, a request timeout, a 502), and its draft pull request, #24, was closed unmerged. After two more failed starts (#548 and #549) the change landed as #555, the 4 h 22 min row above.

## What I built into Sindri

This was the larger share of my time. The 76 releases and the 16 archived changes fall into five groups.

**Failure handling.** `add-heal-agent` was archived on 17 December. When a run fails, a heal agent reads the failure, decides whether to continue, and either resumes the run or stops with a reason. Heal decided to continue both Nocturne records I discuss below. Heal's own bugs showed up in the records too: a panic when a signal had no `closes` field took four fix signals to close (#454, #499, #516 and #530). Outage handling got two further changes: a model timeout is transient, and a late stop keeps its class. Failures now carry a class (`factory-bug`, `person-acted`, `model-transport`, `configuration`, `forge-outage`, `git-transport`). Over the week's records, 20 carry `factory-bug`, 7 carry `person-acted` and one carries each of the rest.

**People talk to the factory.** `add-inbox` and two outbox stages were archived on 17 December. The inbox lets an allowed person start work with an issue assigned to a bot; urgent issues go first. The outbox is how the factory asks a person a question on the record and reads the answer back. In records #415 and #433 the judge asked a question on the record, and I answered `sindri: b` in a comment.

**Hosts.** `add-host-status`, `host-updates-itself-at-launch`, `update-survives-unknown-config` and `make-releases-safe` all came from the same measurement: each host has to run the latest binary, and a host that is a person's laptop does not. On Sunday I found aakon, a teammate's laptop that also hosts the factory, on v0.1.2 when v0.1.162 had been released. That became OD-86: a host is either always-on or on-demand, and an on-demand host has no inbox tick by design, updating when its person sends a signal.

**Proof and scoring.** `add-scenario-harness` is for proving fault paths that I used to prove by hand on a host. `add-quality-score` and `compare-evals` are about grading and comparing the factory's work. Neither of those two had a failure on record that it removes, and their own proposals say so.

**The forge port.** `add-forge-port` was archived on 16 December. It moves every call to Forgejo behind one interface, with a build check (`src/forge/build_check.rs`) that fails on any new inline forge call. GitHub and GitLab support itself is not built; it is a separate open change, `add-github-gitlab-forges`.

Some decisions changed how the factory behaves. OD-71 lets the factory close its own pull requests on a repository I mark `disposable`. OD-84 sets the factory's ceiling at F2 and lifts the earlier F1 rule. OD-85 says there is no `sindri rollback`: a bad release is fixed forward, and a host never moves to an older one.

## What broke, and why

Two Nocturne 1 records had their first attempt fail, and Sindri's heal agent continued each of them on its own.

| Record | Change | First attempt failed | What my first retro said |
|---|---|---|---|
| #560 | add-longest-night | 01:04 on 19 Dec | model instability |
| #564 | add-achievements-and-stats | 07:30 on 19 Dec | model instability |

Both eventually merged: #29 at 05:37 and #30 at 14:25 on 19 December. The first retro looked at #564, saw a `503 Loading model` from the model server, and called the whole thing model-backend instability. That is what the error said. It was the wrong cause.

I have since checked each failure against shuri's journal, its sudo log and Pi's logs on titan. Shuri is the machine that serves the model. Pi is the agent harness the factory runs. Here is what happened.

| Failure | What actually happened |
|---|---|
| #560, 01:04 | `llama-server` on shuri was killed by the kernel for running out of memory. |
| #564 attempt 1, 07:30 | A session of mine restarted `shuri-qwen4` by hand at 07:29 to swap llama.cpp builds. It restarted three times in an hour. |
| #564 attempt 2, 12:24 | A session of mine ran a hand `systemctl stop` on shuri at 12:23 and kept it down for 13 minutes to load an Ollama model on the same GPU. |

Nothing in those rows is the model being unstable. It was the estate under it being changed or starved while a run was in flight.

Why did a restart end the session? Pi retries a failed model request three times, after 2, 4 and 8 seconds. That is 14 seconds in all, and a model server takes longer than that to come back. So each restart ended the agent's session, and Sindri had to handle it from outside.

Two details in the record are worth keeping.

- **#564 attempt 1 had made no edits.** In 1 h 43 min the agent ran 54 shell commands and 10 reads, with 10 to 20 minutes between model replies, and changed no file. A slow model on a large context looks like that. A checkpoint would have saved nothing, because there was nothing to save.
- **Sindri classed that attempt as `factory-bug`.** Both attempts shared one fingerprint, `fp:259120e5`. The class was wrong in the sense that the cause was outside the factory, and heal continued the run anyway, which is why #564 still merged. A 503 with "Loading model" is now classed as model transport (commit `10fc5ab6`, on `main` since release v0.1.163).

The lesson is not about models. When I touch the machine that serves the model, I break the factory, and the factory has no way to know I did. The estate was the failure.

## What I got wrong in the first retro

I wrote it in one sitting from one record. I read the error text and did not open the journal on the machine that raised it. The error was true and the story built on it was not. The journal, the sudo log and Pi's logs were there the whole time.

The rule I take from it is small. A retro takes its cause from the machine that failed, not from the message that machine's client printed.

## What I changed in the estate

The estate repository has 36 commits for the week. The ones that bear on the factory:

- **The gateway no longer hides an outage.** On 16 December I removed the `shuri/qwen4` router fallback from the LiteLLM gateway (`9e708f8`, from tokdio/sindri#359). The gateway had been answering from a cloud model within seconds of a Shuri restart, so Sindri's wait-and-resume never ran and its readiness probe said "ok" while Shuri was down. Since then there is deliberately no fallback model for it: a run waits for Shuri and resumes, and the wait is on the record.
- **Lens on the builder.** I run LiteLLM Lens 0.15.0 with its ClickHouse store on the builder host, and the factory Macs send Pi's traces and content to it with `pi-opentelemetry` (`6bd6bc0`, 16 December; the gateway joined it in `a407529`). That is what lets me read what an agent did between two replies.
- **LiteLLM upgraded to v1.114.0** on 17 December.
- **Mimir can act on Forgejo** for me when I ask in chat, through a Forgejo MCP server behind the gateway (OD-67, 14 December).

## What is in progress

Nothing in this section is deployed. These are the fixes I am working on now.

> **Update, 23 December 2026.** All four items below have since shipped. The retry window is live on the factory Macs, the guarded restart command is in place and the model server refuses a hand stop or restart, and the preflight fixes were merged on 20 December. Two limits: I have not yet seen the preflight act on a real run, and no real failure has yet landed inside a maintenance window.

- **A longer Pi retry window on the factory Macs,** about 16 minutes instead of 14 seconds, so that a restart ends in a pause and not in a dead session.
- **A guarded command to restart shuri,** and a written rule against restarting it by hand.
- **Fixes to the new model preflight,** the check that runs before a signal starts.
- **A Sindri maintenance mode.** I can hold the factory during estate work, and a failure inside that window is not read as the factory's fault.

I considered two other ideas and dropped them.

- **A no-progress watchdog** that kills a run when the agent shows no progress for some time. #564 attempt 1 shows why not: a healthy slow turn, 10 to 20 minutes with no edits, looks the same as a stall.
- **More checkpointing.** Checkpoints are already built, and in the one case I blamed them for there was nothing to save.

## What is still open

I can't yet say how much of the week's output was the factory working and how much was me being around to unstick it. The test is a week with the estate left alone. I want next week's unattended count measured with maintenance mode in place, and `docs/open-work.md` in the Sindri repository says what remains unproven.
