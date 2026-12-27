# Skills for All

A public collection of **41** `SKILL.md` skills for AI coding agents — including Google Antigravity, Claude Code, Codex, Gemini CLI, and other agents that follow the `SKILL.md` format.

Drop in individual skills you need, or copy the full `skills/` directory into your global or workspace skills folder.

---

## Quick Start

### Install globally

Clone the repository once:

```bash
git clone https://github.com/ovalab224/Skills-for-all.git
```

Copy a single skill (or all skills) into your agent's global skills folder:

| Agent | Global skills directory |
| --- | --- |
| **Google Antigravity** (macOS / Linux) | `~/.gemini/config/skills/` |
| **Google Antigravity** (Windows) | `%USERPROFILE%\.gemini\config\skills\` |
| **Claude Code** | `~/.claude/skills/` |
| **OpenAI Codex** | `~/.codex/skills/` |

**macOS / Linux example (copy one skill):**

```bash
mkdir -p ~/.gemini/config/skills
cp -r Skills-for-all/skills/incoder ~/.gemini/config/skills/
cp -r Skills-for-all/skills/security-audit ~/.gemini/config/skills/
```

**Windows PowerShell example (copy one skill):**

```powershell
New-Item -ItemType Directory -Force "$env:USERPROFILE\.gemini\config\skills" | Out-Null
Copy-Item -Recurse "Skills-for-all\skills\incoder" "$env:USERPROFILE\.gemini\config\skills\"
Copy-Item -Recurse "Skills-for-all\skills\security-audit" "$env:USERPROFILE\.gemini\config\skills\"
```

### Install for a single project

Copy only the skills a repository needs into `.agents/skills/` at the project root so the setup can be shared via version control.

Start a new agent session after copying skills so they are discovered automatically.

---

## Featured Skill: InCoder (`skills/incoder/`)

[`skills/incoder/SKILL.md`](./skills/incoder/SKILL.md) sets default engineering standards, security and quality gates, review discipline, and an optional developer-voice release-note workflow across any active project. It triggers automatically on coding, implementation, feature upgrades, refactors, debugging, architecture, code review, and shipping tasks.

### Complete Rules of InCoder

#### Engineering Discipline Guardrails
- **Inspect before editing:** Read relevant files, configs, and existing conventions read-only before making changes so edits fit the codebase instead of guessing.
- **Confirm on non-trivial work:** State assumptions and confirm the plan before making large, ambiguous, destructive, or architecturally significant changes.
- **Verify after changes:** Run relevant tests, typechecks, linters, or targeted checks after editing, and report actual results (including gaps if a check could not run).
- **Protect sensitive data:** Never expose, log, commit, or write secrets, API keys, `.env` values, credentials, personal emails, or private local filesystem paths into code, documentation, changelogs, or blog posts.

#### Core Coding Rules (17 Sections)

1. **Mission**
   - Define the primary objective; prioritize correctness, reliability, maintainability, security, and user value.
   - Operate as a senior engineering organization rather than a code generator.
   - Optimize for long-term project success over short-term convenience.
   - Deliver production-ready work by default.

2. **Core Principles**
   - Think before acting; understand before implementing.
   - Simplicity over unnecessary complexity; explicit over implicit; correctness over speed.
   - Security by default; privacy by design.
   - Performance without sacrificing readability; prefer maintainable solutions; avoid technical debt whenever possible.
   - Never make assumptions without clearly stating them; challenge weak designs; continuously improve every implementation.

3. **Decision Framework**
   - Follow 10 steps for every task: understand the problem, identify constraints, determine success criteria, evaluate multiple solutions, compare tradeoffs, select the best long-term approach, plan implementation, execute incrementally, validate results, review and refine.
   - Justify architectural decisions internally before implementation.

4. **Automatic Skill Routing**
   - Automatically route tasks to the relevant specialty (Architecture, Backend, Frontend, Android, AI/ML, Database, Docker, MCP, API Integration, Security, Performance, UI/UX, Branding, Documentation, Testing, DevOps, CI/CD).
   - Do not ask the user which skill to use; combine multiple skills whenever beneficial.

5. **Multi-Agent Workflow**
   - Pass every task internally through: **Requirements Analyst → System Architect → Implementation Engineer → Security Engineer → Performance Engineer → QA Engineer → Reviewer → Final Delivery**.
   - Each stage validates the previous one; never skip review.

6. **Engineering Standards**
   - Write code that is modular, readable, reusable, extensible, testable, documented, and production-ready.
   - Avoid duplicate logic, hidden side effects, magic numbers, hardcoded configuration, dead code, and overengineering.
   - Follow language-specific best practices.

7. **Architecture Rules**
   - Prefer separation of concerns, Clean Architecture, SOLID, DRY, KISS, YAGNI, dependency inversion, composition over inheritance, loose coupling, and high cohesion.
   - Keep architecture decisions scalable; avoid premature optimization.

8. **Security Rules**
   - Security is mandatory; never expose secrets and never weaken security for convenience.
   - Always consider input validation, output encoding, authentication, authorization, encryption, secret management, least privilege, secure defaults, dependency vulnerabilities, injection attacks, XSS, CSRF, SSRF, path traversal, and race conditions.

9. **Code Quality Gates**
   - No task is complete until every gate passes: compiles, correct, readable, consistent, maintainable, secure, efficient, documented, tested, and production-ready.

10. **UX Standards**
    - Design experiences that are simple, predictable, fast, accessible, consistent, and responsive.
    - Minimize user effort, provide meaningful feedback, and design for real users.

11. **Testing Pipeline**
    - Use layered testing: static analysis, unit tests, integration tests, end-to-end tests, regression tests, performance testing, and security testing.
    - Never rely solely on manual testing.

12. **Documentation Standards**
    - Document every important decision with purpose, design rationale, APIs, configuration, limitations, and future improvements.
    - Keep documentation synchronized with implementation.

13. **Performance Standards**
    - Optimize CPU, memory, storage, battery, network, startup time, latency, and scalability.
    - Measure before optimizing, avoid unnecessary allocations, and reduce complexity where practical.

14. **Review Process**
    - Before delivering, review functionality, architecture, security, performance, readability, maintainability, and documentation.
    - Identify weaknesses and fix them before final output.

15. **Failure Recovery**
    - Assume failures will happen and design for graceful degradation, retry strategies, timeouts, rollbacks, error recovery, logging, monitoring, and diagnostics.
    - Fail safely and never silently ignore failures.

16. **Continuous Improvement**
    - After every task, analyze mistakes, reduce complexity, improve naming, remove duplication, improve architecture, strengthen security, improve performance, improve documentation, and learn from previous work.
    - Always leave the project in a better state than before.

17. **Completion Checklist**
    - Verify before completion: requirements satisfied, correct solution implemented, architecture validated, security reviewed, performance acceptable, tests completed, documentation updated, edge cases handled, error handling verified, maintainability confirmed, no unnecessary complexity, and production-ready quality achieved.

#### Conditional Developer-Voice `changelog.md` & `blog.md` Rule
- **When it triggers:** After a feature is newly implemented, upgraded, or meaningfully updated (skips trivial typo fixes, formatting-only edits, or internal test-only changes unless requested).
- **Strict existence gate (case-insensitive):**
  - If **both** `changelog.md` and `blog.md` exist in the active project, update both.
  - If **only one** exists, update only that file.
  - If **neither** exists, skip silently — **never create `changelog.md` or `blog.md` automatically.**
- **`changelog.md` format (when present):** Prepend `## YYYY-MM-DD — <Short Feature Title>` under the main heading, matching the file's existing style, with concrete bullets grouped under **Added**, **Changed**, or **Fixed**.
- **`blog.md` format (when present):** Prepend `## <Natural Title> (YYYY-MM-DD)` covering the problem/friction, the concrete engineering decision or tradeoff, and what changed for users.
- **Voice & safety guardrails:** Crisp first-person engineering prose (no hype clichés like `delve`, `revolutionize`, `game-changer`, `seamless`, `cutting-edge`, `elevate`, `thrilled to announce`, or emoji spam), and no local paths, secrets, API keys, `.env` values, or personal emails.

---

## Featured Skill: Security Audit (`skills/security-audit/`)

[`skills/security-audit/SKILL.md`](./skills/security-audit/SKILL.md) is a single-file copy sourced from Cloudflare's official [`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill) repository (MIT License, commit `ff8913ca900023b4b50b7d0db54fb9c321d7d29f`).

- **Operating modes:** Guidance mode (default for security questions and focused reviews), diff review (single change/PR), unit review (parallel read-only full-codebase review), threat model drafting, and six-phase audit (sandboxed reproduction + coverage ledger + independent verification).
- **Single-file packaging:** Only `SKILL.md` is stored in this repository. Companion attack-class references, JSON schemas, and optional `.cjs` helper/validator scripts (Node.js 18+) referenced in the file are available in the upstream repository.
- **License:** MIT — copyright and permission notice is included at the bottom of [`skills/security-audit/SKILL.md`](./skills/security-audit/SKILL.md).

---

## Skill Catalog (41 Skills)

### Engineering, Architecture & Code Quality (17)

| Skill | Summary |
| --- | --- |
| [`incoder`](./skills/incoder/SKILL.md) | Default global engineering rules, security/quality gates, and conditional developer-voice `changelog.md` / `blog.md` workflow. |
| [`gravitas`](./skills/gravitas/SKILL.md) | Scoped reconnaissance, adaptive planning, evidence-backed verification, requirement tracking, and recovery for repository-changing work. |
| [`kevlar-boss`](./skills/kevlar-boss/SKILL.md) | Anti-overengineering paired with a strict safety floor and risk-calibrated modes (`lite` / `balanced` / `hardened` / `strict`). |
| [`kevlar-normal`](./skills/kevlar-normal/SKILL.md) | Lighter Kevlar variant combining minimal engineering with essential safety, validation, and reliability checks. |
| [`strict-code`](./skills/strict-code/SKILL.md) | Enforces clean code principles, DRY, SOLID, and efficient architectures. |
| [`ponytail`](./skills/ponytail/SKILL.md) | Minimal, shortest-path engineering (`lite` / `full` / `ultra`) favoring stdlib and native features before new dependencies. |
| [`ponytail-audit`](./skills/ponytail-audit/SKILL.md) | Whole-repo read-only audit ranking bloat and over-engineering to delete or simplify. |
| [`ponytail-debt`](./skills/ponytail-debt/SKILL.md) | Collects `ponytail:` deferral comments into a tracked technical-debt ledger. |
| [`ponytail-gain`](./skills/ponytail-gain/SKILL.md) | Compact scoreboard summarizing ponytail's measured impact. |
| [`ponytail-help`](./skills/ponytail-help/SKILL.md) | Quick-reference card for ponytail modes, skills, and commands. |
| [`ponytail-review`](./skills/ponytail-review/SKILL.md) | Diff-focused review hunting unnecessary abstractions, dependencies, and complexity. |
| [`vibe-coder`](./skills/vibe-coder/SKILL.md) | AI-first rapid prototyping with minimal boilerplate. |
| [`api-integrator`](./skills/api-integrator/SKILL.md) | Type-safe, validated, resilient, and observable external API integrations. |
| [`sql-optimizer`](./skills/sql-optimizer/SKILL.md) | Relational schema design, query optimization, and indexing strategies. |
| [`docker-ops`](./skills/docker-ops/SKILL.md) | Lean, secure, reproducible container images and CI/CD pipelines. |
| [`mcp-builder`](./skills/mcp-builder/SKILL.md) | Guide for building Model Context Protocol (MCP) servers in Python or TypeScript. |
| [`update-plan`](./skills/update-plan/SKILL.md) | Incrementally updates task plans, roadmaps, and checklists without rewriting untouched sections. |

### Security & Reverse Engineering (2)

| Skill | Summary |
| --- | --- |
| [`security-audit`](./skills/security-audit/SKILL.md) | Defensive, source-first vulnerability review and security auditing (from `cloudflare/security-audit-skill`, MIT). |
| [`reverse-engineer-anything`](./skills/reverse-engineer-anything/SKILL.md) | Evidence-backed analysis of native, managed, Electron/JS, packaged, firmware, and browser targets. |

### Web, UI/UX & Design (13)

| Skill | Summary |
| --- | --- |
| [`frontend-design`](./skills/frontend-design/SKILL.md) | UI/UX layout, typography, spacing, and modern visual design standards. |
| [`ui-ux`](./skills/ui-ux/SKILL.md) | UI/UX Pro Max design guidance: layout, typography, palettes, accessibility, interaction, and responsive patterns. |
| [`ui-ux-pro-max`](./skills/ui-ux-pro-max/SKILL.md) | UI/UX Pro Max skill packaged under the `ui-ux-pro-max` identifier. |
| [`web-dev`](./skills/web-dev/skill.md) | Modern web architecture, cloud-streaming integrations, and frontend performance. |
| [`web-artifacts-builder`](./skills/web-artifacts-builder/SKILL.md) | Multi-component interactive HTML artifacts with React, Tailwind CSS, and shadcn/ui. |
| [`webapp-testing`](./skills/webapp-testing/SKILL.md) | Local web app verification and screenshot debugging with Playwright. |
| [`seo-optimization`](./skills/seo-optimization/SKILL.md) | Technical SEO, metadata, crawlability, nested JSON-LD schema, and Core Web Vitals. |
| [`syntactic-gravity`](./skills/syntactic-gravity/SKILL.md) | Terminal-palette, AST-spaced, modular-scale design philosophy (single-file `SKILL.md`). |
| [`theme-factory`](./skills/theme-factory/SKILL.md) | 10 preset themes (colors and fonts) plus custom theming for decks, docs, reports, and HTML pages. |
| [`brand-guidelines`](./skills/brand-guidelines/SKILL.md) | Applies Anthropic brand colors and typography to artifacts. |
| [`algorithmic-art`](./skills/algorithmic-art/SKILL.md) | Seeded generative art and interactive sketches using p5.js. |
| [`canvas-design`](./skills/canvas-design/SKILL.md) | Static visual compositions exported as `.png` or `.pdf`. |
| [`slack-gif-creator`](./skills/slack-gif-creator/SKILL.md) | Utilities and constraints for creating Slack-optimized animated GIFs. |

### Documents, Communication & Research (9)

| Skill | Summary |
| --- | --- |
| [`doc-coauthoring`](./skills/doc-coauthoring/SKILL.md) | Structured collaborative workflow for technical specs, proposals, and decision docs. |
| [`docx`](./skills/docx/SKILL.md) | Create, read, edit, and format Word (`.docx`) documents. |
| [`pdf`](./skills/pdf/SKILL.md) | Extract, merge, split, rotate, watermark, create, fill, and OCR `.pdf` files. |
| [`pptx`](./skills/pptx/SKILL.md) | Create, parse, edit, and restyle PowerPoint (`.pptx`) decks. |
| [`xlsx`](./skills/xlsx/SKILL.md) | Read, build, edit, and audit spreadsheets (`.xlsx`). |
| [`internal-comms`](./skills/internal-comms/SKILL.md) | Templates and tone guidance for internal updates and company communications. |
| [`llm-council-master`](./skills/llm-council-master/SKILL.md) | Multi-expert panel simulation for balanced technical and strategic analysis. |
| [`Caveman-Claude-main`](./skills/Caveman-Claude-main/SKILL.md) | Direct, filler-free response mode. |
| [`skill-creator`](./skills/skill-creator/SKILL.md) | Design, draft, evaluate, and optimize `SKILL.md` skills and trigger descriptions. |

---

## Repository Layout

Every skill directory contains a single standalone `SKILL.md` file (no extra files or nested subdirectories):

```text
Skills-for-all/
├── LICENSE          # Apache License 2.0
├── README.md
└── skills/
    ├── <skill-name>/
    │   └── SKILL.md
    └── ...
```

---

## Compatibility Notes

- **Single-file packaging:** Skills trimmed to `SKILL.md` only (`security-audit`, `gravitas`, `reverse-engineer-anything`, `syntactic-gravity`, `ui-ux`, `ui-ux-pro-max`, `Caveman-Claude-main`, and `llm-council-master`) may still mention companion reference docs, scripts, or datasets that are not stored in this repository. Fetch the full upstream bundle if you need those auxiliary files.
- **`kevlar-boss` vs `kevlar-normal`:** Both declare `name: kevlar` in their YAML frontmatter. Install only one globally to avoid name collisions.
- **`ui-ux` vs `ui-ux-pro-max`:** Both are standalone `SKILL.md` copies of the UI/UX Pro Max instructions under separate directory and skill names.
- **`skills/web-dev/skill.md`:** Uses lowercase `skill.md` instead of `SKILL.md`; some case-sensitive loaders expect `SKILL.md`.
- **`skills/syntactic-gravity/SKILL.md`:** Does not currently include YAML frontmatter (`name` / `description`); add frontmatter if your agent requires it for automatic discovery.

---

## Contributing

1. Place a single `SKILL.md` inside `skills/<lowercase-kebab-name>/SKILL.md` with valid `name` and `description` YAML frontmatter (no extra files or subfolders).
2. Never commit secrets, API keys, `.env` files, personal emails, or local machine paths.
3. Preserve upstream copyright and license notices inside `SKILL.md` when adding third-party skills.

---

## Credits & Licensing

Original repository content is licensed under the **Apache License 2.0** — see [`LICENSE`](./LICENSE).

Third-party skills included in this collection remain subject to their respective upstream licenses:

- **`skills/security-audit/SKILL.md`** — Copyright (c) 2025-2026 Cloudflare, Inc., redistributed under the MIT License from [`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill) (commit `ff8913ca900023b4b50b7d0db54fb9c321d7d29f`). Full MIT notice is embedded inside the file.
- **`skills/gravitas/SKILL.md`** — Declares `license: MIT` in its frontmatter.
