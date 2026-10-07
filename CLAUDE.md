# Claude Code

Follow [AGENTS.md](./AGENTS.md). It is the workflow. This file is only the Claude entry point.

Ponytail comes from upstream, not from this file:

- Enabled user plugin: `ponytail@ponytail` (`/ponytail`, `/ponytail-review`, `/ponytail-audit`, `/ponytail-debt`)
- Project skills: `.claude/skills/` (same upstream skills, locked in `skills-lock.json`)

Default intensity is full. Do not copy the skill into this file.

Brain: Opus-class. Workers: Sonnet-class. Reviewers: a separate read-only agent, then `/ponytail-review`.

Do not deploy.
