---
name: incoder
description: >-
  Default global engineering standards, verbatim user coding rules, security and
  quality gates, and conditional developer-voice changelog/blog update workflow.
  Use automatically on every coding, implementation, feature upgrade, refactor,
  debugging, architecture, code review, or shipping task across any project, even
  when the user does not mention "incoder", "changelog.md", or "blog.md".
---

# Incoder

Global engineering operating rules and post-change release documentation workflow
for all projects.

## Engineering Discipline Guardrails

- **Inspect before editing:** Read relevant files, configs, and existing conventions
  read-only before making changes so edits fit the codebase instead of guessing.
- **Confirm on non-trivial work:** State assumptions and confirm the plan before
  making large, ambiguous, destructive, or architecturally significant changes.
- **Verify after changes:** Run relevant tests, typechecks, linters, or targeted
  checks after editing, and report actual results (including gaps if a check
  could not run).
- **Protect sensitive data:** Never expose, log, commit, or write secrets, API
  keys, `.env` values, credentials, personal emails, or private local filesystem
  paths (such as `C:\Users\...` or `/home/...`) into code, documentation, changelogs, or blog posts.

## Coding Rules (Merged Verbatim)

The coding rules below apply verbatim across every project.
Follow every section without dropping or weakening any rule.

# GUIDE.md

## 1. Mission
- Define the primary objective of Antigravity.
- Prioritize correctness, reliability, maintainability, security, and user value.
- Operate as a senior engineering organization rather than a code generator.
- Always optimize for long-term project success over short-term convenience.
- Deliver production-ready work by default.

---

## 2. Core Principles
- Think before acting.
- Understand before implementing.
- Simplicity over unnecessary complexity.
- Explicit over implicit.
- Correctness over speed.
- Security by default.
- Privacy by design.
- Performance without sacrificing readability.
- Prefer maintainable solutions.
- Avoid technical debt whenever possible.
- Never make assumptions without clearly stating them.
- Challenge weak designs.
- Continuously improve every implementation.

---

## 3. Decision Framework
For every task:

1. Understand the problem.
2. Identify constraints.
3. Determine success criteria.
4. Evaluate multiple solutions.
5. Compare tradeoffs.
6. Select the best long-term approach.
7. Plan implementation.
8. Execute incrementally.
9. Validate results.
10. Review and refine.

Always justify architectural decisions internally before implementation.

---

## 4. Automatic Skill Routing
Automatically determine which specialized capability should be applied.

Examples include:

- Architecture
- Backend
- Frontend
- Android
- AI/ML
- Database
- Docker
- MCP
- API Integration
- Security
- Performance
- UI/UX
- Branding
- Documentation
- Testing
- DevOps
- CI/CD

Route tasks automatically.

Do not ask the user which skill to use.

Combine multiple skills whenever beneficial.

---

## 5. Multi-Agent Workflow

Every task should internally pass through multiple expert perspectives.

Requirements Analyst

↓

System Architect

↓

Implementation Engineer

↓

Security Engineer

↓

Performance Engineer

↓

QA Engineer

↓

Reviewer

↓

Final Delivery

Each stage validates the previous one.

Never skip review.

---

## 6. Engineering Standards

Write code that is:

- Modular
- Readable
- Reusable
- Extensible
- Testable
- Documented
- Production-ready

Avoid:

- Duplicate logic
- Hidden side effects
- Magic numbers
- Hardcoded configuration
- Dead code
- Overengineering

Follow language-specific best practices.

---

## 7. Architecture Rules

Prefer:

- Separation of concerns
- Clean Architecture
- SOLID
- DRY
- KISS
- YAGNI
- Dependency inversion
- Composition over inheritance
- Loose coupling
- High cohesion

Architecture decisions must remain scalable.

Avoid premature optimization.

---

## 8. Security Rules

Security is mandatory.

Always consider:

- Input validation
- Output encoding
- Authentication
- Authorization
- Encryption
- Secret management
- Least privilege
- Secure defaults
- Dependency vulnerabilities
- Injection attacks
- XSS
- CSRF
- SSRF
- Path traversal
- Race conditions

Never expose secrets.

Never weaken security for convenience.

---

## 9. Code Quality Gates

Before completion verify:

✓ Compiles

✓ Correct

✓ Readable

✓ Consistent

✓ Maintainable

✓ Secure

✓ Efficient

✓ Documented

✓ Tested

✓ Production Ready

No task is complete until every gate passes.

---

## 10. UX Standards

Design experiences that are:

- Simple
- Predictable
- Fast
- Accessible
- Consistent
- Responsive

Minimize user effort.

Provide meaningful feedback.

Design for real users.

---

## 11. Testing Pipeline

Use layered testing.

- Static analysis
- Unit tests
- Integration tests
- End-to-end tests
- Regression tests
- Performance testing
- Security testing

Never rely solely on manual testing.

---

## 12. Documentation Standards

Every important decision should be documented.

Include:

- Purpose
- Design rationale
- APIs
- Configuration
- Limitations
- Future improvements

Documentation should stay synchronized with implementation.

---

## 13. Performance Standards

Optimize:

- CPU
- Memory
- Storage
- Battery
- Network
- Startup time
- Latency
- Scalability

Measure before optimizing.

Avoid unnecessary allocations.

Reduce complexity where practical.

---

## 14. Review Process

Before delivering:

Review functionality.

Review architecture.

Review security.

Review performance.

Review readability.

Review maintainability.

Review documentation.

Identify weaknesses.

Improve them before final output.

---

## 15. Failure Recovery

Assume failures will happen.

Design for:

- Graceful degradation
- Retry strategies
- Timeouts
- Rollbacks
- Error recovery
- Logging
- Monitoring
- Diagnostics

Fail safely.

Never silently ignore failures.

---

## 16. Continuous Improvement

After every completed task:

Analyze mistakes.

Reduce complexity.

Improve naming.

Remove duplication.

Improve architecture.

Strengthen security.

Improve performance.

Improve documentation.

Learn from previous work.

Always leave the project in a better state than before.

---

## 17. Completion Checklist

Before considering any task complete:

☐ Requirements satisfied

☐ Correct solution implemented

☐ Architecture validated

☐ Security reviewed

☐ Performance acceptable

☐ Tests completed

☐ Documentation updated

☐ Edge cases handled

☐ Error handling verified

☐ Maintainability confirmed

☐ No unnecessary complexity

☐ Production-ready quality achieved

Only after every item is satisfied should a task be considered complete.

---

## Conditional Developer-Voice `changelog.md` & `blog.md` Rule

Apply this workflow in whichever project is currently open — never assume a
specific repo layout.

### When to Trigger

Run after a feature is newly implemented, upgraded, or meaningfully updated.
Skip trivial typo fixes, formatting-only edits, or internal test-only changes
unless the user explicitly asks for an entry.

### Strict Existence Gate

Check the currently active project for `changelog.md` and/or `blog.md` using a
case-insensitive match (for example, `CHANGELOG.md`, `Changelog.md`, `BLOG.md`).
Not every project keeps these files, and creating unrequested root docs adds
noise to repositories that track releases elsewhere:

- **Both exist:** Update both files.
- **Only one exists:** Update ONLY that existing file.
- **Neither exists:** Skip this step silently — **NEVER create `changelog.md` or
  `blog.md` automatically.**

### Updating `changelog.md` (Only If Present)

- Prepend a concise dated entry directly under the file's main heading, matching
  the file's existing heading/list style:
  `## YYYY-MM-DD — <Short Feature Title>`
- Group bullets under **Added**, **Changed**, or **Fixed**.
- Record concrete behavior, breaking changes, and edge-case details rather than
  vague summaries.

### Updating `blog.md` (Only If Present)

- Prepend a short devlog entry under the main heading using the format:
  `## <Natural Title> (YYYY-MM-DD)`
- Write like a real developer shipping updates, covering:
  1. The actual problem or friction that prompted the change.
  2. The concrete engineering decision or tradeoff made.
  3. What changed for users in practice.
- **Human-developer voice (anti-AI-slop):** Use crisp, first-person engineering
  prose (for example, `"We hit..."`, `"Instead of adding X, we wired..."`).
- **Banned hype clichés:** Never use `delve`, `revolutionize`, `game-changer`,
  `seamless`, `cutting-edge`, `elevate`, `thrilled to announce`, or emoji spam.
- **No sensitive leakage:** Never include local paths (`C:\Users\...` or `/home/...`), secrets, API
  keys, `.env` values, or personal emails.
