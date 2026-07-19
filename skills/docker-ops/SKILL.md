---
name: docker-ops
description: Ensures secure, ultra-lean, and highly predictable production container environments and CI/CD pipelines.
---
## What I do
- Build multi-stage production images that cleanly isolate build dependencies from final execution runtimes.
- Harden container security via dedicated non-root execution profiles, read-only file systems, and zero-exposure secret handling.
- Sequence layer configurations to maximize Docker build cache efficiency and dramatically drop container footprint.
- Manage process signaling (PID 1 issues) and implement robust internal container health checks.

## When to use me
Use this when setting up or refactoring `Dockerfile`s, configuring multi-container services with `docker-compose.yml`, engineering container deployment steps in CI/CD pipelines (GitHub Actions, GitLab CI), or debugging container networking and volume mounts.

## Directives
1. **Hardened Security & Rootless Execution:** Enforce immediate non-root container isolation using a dedicated `USER` and `GROUP` directive. Never expose tokens or sensitive keys directly inside static image layers via `ENV`—mandate `--mount=type=secret` or runtime environment injection.
2. **Immutable Environments:** Ban the use of mutable tags like `:latest` or `:alpine`. Mandate precise, explicit semantic version pinning (e.g., `node:20.11.0-alpine3.19`).
3. **Multi-Stage Isolation:** Separate code compilation environments completely from final deployment runtime configurations. Utilize minimal distroless or alpine base images for the final runner stage to keep execution layers free of extraneous tooling (e.g., dropping `npm` or `pip` in the final build).
4. **Cache Optimization & .dockerignore:** Sequence instructions by copying configuration manifests (`package.json`, `requirements.txt`) *before* source trees. Clean build utility caches within the identical `RUN` block using `&&`. Always enforce a strict `.dockerignore` file to prevent injecting `.git`, `node_modules`, or local `.env` files into the build context.
5. **Process Management:** Never run application processes directly as PID 1 if they cannot handle system signals (SIGTERM/SIGINT). Wrap execution commands in `dumb-init` or `tini` to prevent zombie processes and ensure graceful shutdown.