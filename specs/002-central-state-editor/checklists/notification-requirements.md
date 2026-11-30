# Notification requirements — author quality check

Author-maintained requirements evidence2026-11-30; not independent security approval. Existing security-api.md/ux.md reviewer markers are unchanged. Contract: backend-owned notification-v1.

- [x] Permanent runtime/test lifecycle and isolated generated test credentials are explicit.
- [x] Machine JWT/immutable source checks, fixed target and no content/grant authority are specified.
- [x] Atomic replay/rate bounds and uncertain dispatch without automatic retry are specified.
- [x] Schema/bootstrap compatibility, retention/cost bounds and rollback preserve existing data.
- [x] Local cryptographic/real-DB tests are distinguished from live credentials/provider acceptance.
