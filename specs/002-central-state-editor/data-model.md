# Editorial data model v1 — design

- Chapter: safe lowercase hyphenated slug, server-controlled repository, explicit allowed collections articles/news/events, enabled=false by default, exact portal origin. West Bengal only; existing state inputs unchanged.
- Registry wire shape: `{schema_version:1,mainRepository,chapters:[{slug,name,repository,enabled?,collections,editorOrigin}]}`. Closed objects; no main/state repository overlap or duplicate slug/repository. The shared validator defaults omitted enabled to false and never enables pilot routes itself.
- Grant: positive immutable GitHub ID, role state_editor/national_editor/owner, exact state required only for state_editor, active flag and audit timestamps. Unique identity/role/state tuple. No login-only grants, no implicit owner and no production grant copy. Every mutation rechecks grants without cache and fresh repository write permissions.
- Content: stable safe ID (3–80 lowercase alphanumeric/single hyphens), schema version, state, collection, title, body, draft/date and asset refs. Max 256 KiB. Path derived server-side; no arbitrary paths/symlinks/workflow/settings writes.
- Approval: stable state/collection/item key; 40-hex source commit/blob; SHA-256 snapshot/asset hashes; authenticated reviewer ID/time; explicit homepage/national-list placements; approved/withdrawn status. Main-repository history is audit authority; D1 does not duplicate approval metadata.
- Snapshot: reviewed text and immutable captured assets, provenance, stable national URL. Max 100 assets and 50 MiB total assets. External mutable resources captured or rejected. National destination must not redirect to unapproved latest state content.
- Preview: signed, caller-bound, source/hash-bound, expires in ten minutes. Never replaces active national grant check.

Transitions: unapproved → reviewed A → approved A. State B leaves A unchanged. Replacement approval requires fresh preview/preconditions; withdrawal removes national output after successful release and preserves state/source history. Missing revision/assets reject candidate release; keep prior deployment. Stale saves never overwrite newer decisions.
