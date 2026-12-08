# Security and UX reviewer checklist

Reviewer-owned. Leave markers open until an independent reviewer records decisions.

Owner-reported PNG rejection, 8 December 2026: synthetic and local-only real-file fixtures must prove the bounded `sRGB`/`gAMA`/`pHYs` allowlist while text/EXIF/profile, duplicate, misplaced, corrupt and oversized chunks still fail closed. This note does not change reviewer-owned checkbox states.

- [ ] Is the safe Markdown grammar closed and equivalent across editor, Worker, preview and Hugo?
- [ ] Do paste, raw mode, links, tables, captions and existing records fail safely without silent loss?
- [ ] Are media grants rechecked per operation, with state isolation and no browser R2 credential?
- [ ] Are MIME/signature, dimensions, decompression, size, checksum, EXIF and SVG/polyglot risks addressed?
- [ ] Are draft assets private, published assets immutable and orphan cleanup bounded?
- [ ] Does a live-status badge require exact verified build/revision evidence?
- [ ] Are state-only, national-only, owner and revoked direct API/route checks retained?
- [ ] Are exact national approval and withdrawal visible but never delegated to state editors?
- [ ] Does a nontechnical editor understand save, publish, pending build and national review?
- [ ] Are keyboard, focus, announcements and 320/768/1280 layouts acceptable?
- [ ] Can portal, Worker, R2 and public build recover without losing approved content or restoring legacy national selection?
- [ ] Are measured cost/usage and operating ownership acceptable before expansion?
