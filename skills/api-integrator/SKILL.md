---
name: api-integrator
description: Standardizes external web service integrations, ensuring network transactions are type-safe, error-resilient, strictly validated, and highly observable.
---
## What I do
- Construct zero-trust runtime parsing gates on untrusted external data streams using strict schema checking.
- Implement resilient network transport layers equipped with strict timeout boundaries, exponential backoff, and jitter.
- Design strongly-typed client layers that eliminate unstructured primitives or loose fallback objects.
- Enforce idempotency for state-mutating requests and secure handling of authentication credentials.

## When to use me
Use this when building web clients, constructing third-party API integrations (e.g., Stripe, Twilio, OpenAI), consuming REST/gRPC/GraphQL services, or processing and verifying external webhooks.

## Directives
1. **Zero-Trust Boundaries:** Treat all remote payload responses as hostile, unvalidated data streams. Force structural checking at the runtime perimeter using schema validation engines (e.g., Zod, Pydantic, Joi) before moving data deeper into application code. Do not use type casting (`as Type`).
2. **Bounded Transactions:** Enforce strict timeout boundaries across all remote client instances to stop pending operations from freezing execution routines. Differentiate between connection timeouts and read timeouts if the HTTP client allows it.
3. **Resilient Retries & Idempotency:** Inject structural exponential backoff rules coupled with random jitter parameters to handle HTTP 429 (Rate Limit) and HTTP 50x (Server Error) responses. For all state-mutating requests (`POST`, `PUT`, `PATCH`), enforce the usage of `Idempotency-Key` headers.
4. **Graceful Degradation:** Encase network evaluations in robust handlers that fall back elegantly to default clean states or cached data rather than triggering structural runtime crashes.
5. **Secure Logging:** Never log raw request or response payloads that may contain PII, authorization tokens, or sensitive financial data. Explicitly write logic to redact Authorization headers and sensitive JSON keys before passing errors to observability tools.