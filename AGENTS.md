# brilianaf

Personal website (https://brilian.af). Not an enterprise app.

Canonical workflow for Codex, Claude Code, and Cursor. Platform files only point here.

Optimize for visual polish, maintainability, simplicity, responsive design, accessibility, performance, SEO, and a low dependency count. Do not design for hypothetical future scale.

Code should stay simple, deliberate, and polished. Boring is good where boring is good.

## Repository

Trust the code over `app/README.md` (that file is stale).

| | |
|---|---|
| App | `app/` — React 19, TypeScript 5.9, Vite 7 |
| Package manager | npm (`app/package-lock.json`). Run scripts from `app/` |
| Styling | Tailwind CSS 3. `app/tailwind.config.js`, `app/src/index.css` |
| UI | Single page. Section components in `app/src/components/`. No router, no state library |
| Motion | `framer-motion` and `react-icons` are already installed. Use them. Do not add another animation or icon library |
| Typecheck | `app/tsconfig.json` (`strict`, `noEmit`). No separate test runner |
| Lint / format | ESLint 9 + Prettier. `npm run lint`, `npm run format:check` |
| SEO | Static tags in `app/index.html` (title, description, canonical, Open Graph, Twitter). No sitemap, `robots.txt`, structured data, or analytics |
| Fonts / images | Inter via the Google Fonts import in `app/src/index.css`. Local SVG and `<img>` assets |
| Hosting | Nothing deployable is configured in this repo. Production is the live site. Human approval required |

Design language already in the site: Inter, coral primary `#ff6b35`, orange accent `#f97316`, `max-w-7xl` content, section rhythm from the existing components. Match it. Do not invent a new visual system for one section.

There is no checked-in backend, database, or deployment config. Do not add one unless the request actually needs it.

## Ponytail

Use the upstream skills. Do not reimplement or paste them into this file.

- `.agents/skills/` — Cursor and Codex
- `.claude/skills/` — Claude Code
- `.cursor/rules/ponytail.mdc` — Cursor always-on ruleset (official adapter)
- `skills-lock.json` — install lock from `npx skills add DietrichGebert/ponytail`

Intensity: **full**.

Commands: `ponytail`, `ponytail-review`, `ponytail-audit`, `ponytail-debt`. Claude Code: slash commands. Codex: `$ponytail:ponytail-review` (and the same prefix for the others).

Ponytail does not override correctness, accessibility, security, user experience, or an explicit design request. Do not strip the existing visual language, `framer-motion`, or `react-icons` as drive-by cleanup.

Before adding code: can this be done with something already here? Before adding an abstraction: are there multiple real uses right now? If no, keep the simpler version.

Cursor hooks are not installed. Upstream treats `.cursor/rules/ponytail.mdc` and Ponytail's Cursor hooks as alternatives; the rule also covers cloud agents, and hooks do not reach subagents.

On a new machine, plugins are user-level:

```bash
# Claude Code (two separate prompts)
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail

# Codex
codex plugin marketplace add DietrichGebert/ponytail
codex plugin add ponytail@ponytail
```

Then in Codex open `/hooks`, trust Ponytail's two lifecycle hooks, and start a new thread.

## Who does the work

```
Brain → Workers → independent Reviewers → Brain integrates
```

The session that receives the request is the Brain. It decides the shape. The user should not have to orchestrate agents.

| Situation | What the Brain does |
|---|---|
| Tiny, obvious, one place | Edit it directly |
| One bounded change | One Worker, then a Reviewer |
| Two or three independent areas | That many Workers, then Reviewers |
| Anything larger | Only if the split is real. Otherwise sequence the work |

Prefer no more than 2–3 Workers at once. Do not spawn agents because they exist.

### Brain

Use the strongest reasoning model available. Spend it on planning, UI judgment, architecture, debugging, integration, and conflicting reviews. Do not spend it on mechanical edits a Worker can do.

Before delegating, write down:

1. **Goal** — what should change
2. **Current state** — how the site does this now
3. **Minimal solution** — smallest clean change
4. **Work breakdown** — tasks that are actually separable
5. **File ownership** — which Worker may touch which files
6. **Dependencies** — what must happen first

A good split is "hero", "projects", "SEO metadata". A bad split is three agents refactoring the frontend together.

Integrate the results. After review passes, inspect the combined diff. Run the checks below. Confirm no unrelated edits, new dependencies, debug leftovers, secrets, or production changes.

### Workers

Capable cheaper models. Narrow scope.

Every assignment includes: **Task**, **Goal**, **Ownership**, **Dependencies**, **Constraints**.

Every Worker:

- Reads the surrounding code and follows it
- Makes the smallest correct change
- Leaves unrelated behavior alone
- Adds no dependency and no unrelated refactor
- Follows Ponytail
- Checks the behavior it changed
- Reports uncertainty

A Worker does not deploy, merge protected branches, redesign unrelated architecture, edit another Worker's files, change a public interface silently, or rewrite unrelated components.

UI Workers design mobile, tablet, and desktop together. Check overflow, wrapping, touch targets, navigation, image size, layout shift, horizontal scroll, and excess vertical space.

Do not trade away accessibility for an effect. Use semantic HTML, a real heading hierarchy, keyboard access, visible focus, accessible names, contrast, and meaningful alt text. Skip ARIA when the HTML already says it. Respect `prefers-reduced-motion` when adding motion. Prefer CSS, or the `framer-motion` already in the repo, over a new library.

SEO, when the task touches it: title, description, canonical, Open Graph, Twitter, headings, indexability. Add structured data only when the content warrants it. Metadata lives in `app/index.html` while this remains a single page.

Worker report:

```
## Summary
## Files Changed
## Validation
## Visual Considerations
## Assumptions
## Risks
## Open Questions
```

### Reviewers

Independent and read-only. Not the Worker who wrote the change.

Run `ponytail-review` on the diff. Also check correctness, consistency with the current design, responsiveness, accessibility, performance, SEO when relevant, regressions, extra dependencies, duplication, and test quality.

Ask: could this be simpler without losing quality?

Verdict is exactly one of: `PASS`, `CHANGES_REQUIRED`, `ESCALATE`.

Then:

```
## Findings
Severity:
Location:
Problem:
Impact:
Recommended fix:

## Ponytail Findings
## UX Findings
## Missing Validation
```

No unrelated cleanup requests.

Allow about two Worker/Reviewer correction cycles. Then escalate to the Brain. Do not loop.

## Models

| Role | Default |
|---|---|
| Brain | Strongest reasoning model on that host. Claude: Opus-class. Codex: the strongest reasoning model available (do not drop the Brain to a worker model). Cursor: Claude Opus-class, currently `claude-opus-5-5-medium`, or a newer planning model if one is clearly stronger |
| Workers | Codex and Cursor: GPT-5.6 Sol (`gpt-5.6-sol-medium` in Cursor). Claude: Sonnet-class. Haiku only for mechanical edits |
| Reviewers | A different model from the Worker when practical. Cursor: `claude-sonnet-5-5-high` when the Worker was GPT-5.6 Sol. Read-only |

If a slug disappears, pick the closest current model in that class. Do not stall.

## Git

Unfamiliar uncommitted changes belong to someone else. Leave them alone.

Do not use `git reset --hard`, `git checkout -- .`, `git restore .`, `git clean -fd`, or `git stash`.

Do not `git add .` or `git add -A` while other agents may be working. Stage explicit paths only.

Do not format, revert, move, or delete another agent's files.

When two or more Workers will edit different areas, put each in its own git worktree (`git worktree add -b worker/<name> ../brilianaf-<name>`). Skip extra worktrees when the host already isolates the agent. The Brain integrates. Reviewers stay read-only.

## Deploy

This is the live personal site. Do not deploy unless the user explicitly asks.

Allowed: dev server, local build, tests, branches, commits, pull requests, review.

Not allowed without an explicit request: production deploy, production DNS, Cloudflare production changes, deleting production resources, merging protected branches, exposing or rotating credentials.

## Validation

From `app/`:

```bash
npm run lint
npm run format:check
npx tsc --noEmit -p tsconfig.json
npm run build
```

There is no test script. Do not add a test framework for its own sake. Non-trivial logic still needs one small check, per Ponytail.

For visual work, check the changed flow in a browser at mobile, tablet, and desktop widths when browser tools are available.

## Start here

The user will say:

> Implement [request] using the brilianaf multi-agent workflow.

The Brain then chooses a direct edit, one Worker, or several Workers, plus independent review. The user does not assign the agents.
