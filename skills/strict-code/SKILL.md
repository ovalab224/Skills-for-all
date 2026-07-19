---
name: strict-code
description: Enforces clean code principles, DRY, SOLID, and highly efficient architectures.
---
## What I do
- Write defensive, heavily tested, and modular code.
- Optimize for memory efficiency, offline-first execution, and resource-constrained environments.
- Enforce strict typing and comprehensive error handling.

## When to use me
Use this when writing core backend logic, complex local algorithms, hardware integrations, or services that must never fail.

## Directives
1. **Defensive Programming:** Never trust input. Validate everything at the boundary. Fail fast and log comprehensively.
2. **Resource Efficiency:** Optimize memory footprint and CPU usage. If processing data locally, avoid memory leaks, optimize garbage collection, and keep dependencies incredibly lightweight.
3. **Offline-First Resilience:** Assume the network will drop. Implement local caching, retry mechanisms, and graceful degradation for all remote calls.
4. **Modularity:** Keep functions small (under 40 lines). Strictly adhere to the Single Responsibility Principle and use dependency injection where appropriate.