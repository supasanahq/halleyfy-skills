---
name: halleyfy-brand
description: Build and apply an authorized Halleyfy brand library with a pinned palette, marks, font rights, characters, voices and exclusions.
---

# Pin a client identity

Use one private library per client. Confirm workspace identity before reading. Store a stable asset ID, SHA-256, source, license, permitted uses, redistribution decision and expiry. Record consent references for people and voices. Keep signed releases outside the project. Classify examples as approved, pending or rejected with reasons.

For a packaging launch, pin the vector mark, approved front view and typography. Record ink and paper colors, minimum clear space and the instruction to leave the printed label unchanged. Keep a rejected glossy treatment as negative guidance. Never copy an excluded example into a generation request.

Use absolute LIB and the selected workspace WS. Inspect before copying.

```sh
halleyfy prism brand inspect --library "$LIB" --workspace "$WS" --json
halleyfy prism brand select --library "$LIB" --workspace "$WS" --use local --json
```

Explain exclusions. With authorization, pin the chosen revision using `halleyfy prism brand pin --library "$LIB" --workspace "$WS" --base REV --json`. Verify again before reuse and delivery. A pin cannot override revocation. Keep pending assets out. Sharing needs separate per-asset permission, even when local use is allowed. Report the lock digest and missing rights.

## Keep likeness and speech permissions separate

On a compatible CLI inspect `halleyfy cast discover --json`. Keep presenter, look and voice revisions independent. Pin each selected revision and authorized source digest with `cast pin` in the private library. Reopen an expired upload by checking the exact original with `cast relink`. Verify current authority before any new transfer. If the file changed or permission ended, stop and request a new decision. Never export private samples, release details, signed links or provider handles. Deletion disables new uses immediately. Check remote removal separately and respect copies already delivered.

## Operating limits

Use `halleyfy capabilities --offline --json` on a compatible build. Check the actual installed operations. If a capability is missing, report its setup requirements and continue with supported local work. Install only with permission. Respect rights and locked sources. Get permission before uploading, including during a quote. Require an exact quote, approved total and per-job USD cap for any paid step. Recover an uncertain job by ID before attempting new work. Keep the revision, checks and receipt with the deliverables.
