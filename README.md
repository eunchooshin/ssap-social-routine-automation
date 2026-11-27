# SSAP Business & Social Routine Automation

Evidence project for SSAP AI challenge work on 2026-11-27.

## What is implemented

- ChatGPT recurring business briefing scheduled for 08:30 KST every day. Automation ID: `6b095d1f4770819083893994022836b8`.
- Four-stage social comment automation architecture:
  1. Agent Browser Skill: discover and normalize public post candidates.
  2. Subagent-driven stage: score relevance and draft non-duplicate comments.
  3. browser-use stage: prepare the approved interaction plan.
  4. Webapp Skill: render a reviewable HTML report.
- Spam guardrails: duplicate detection, one-comment-per-post, manual approval by default, no private/customer data.
- Windows Task Scheduler plan for a daily 00:00 KST dry-run.

## Verified local run

```json
{"ok":true,"discovered":3,"planned":3,"review":3,"mode":"dry-run","report":"output/report.html"}
{"ok":true,"tests":6,"items":3}
```

## Run

```bash
node run.mjs
node test.mjs
```

The default mode is `dry-run` so the generated plan can be reviewed before any external post. Challenge #42's five real replies are handled separately through the logged-in Threads UI and verified by readback.
