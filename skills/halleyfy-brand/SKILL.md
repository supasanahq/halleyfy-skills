---
name: halleyfy-brand
description: Build and apply an authorized Halleyfy brand library with a pinned palette, marks, font rights, characters, voices and exclusions.
---

# Pin a client identity

**Turn identity into decisions another artist can repeat.** Compare approved examples from different contexts. Separate recurring choices from accidents of one shoot. Look for an identifiable silhouette, color relationship, surface, way of framing people, cadence of speech or recurring sound. Label inference as provisional. An isolated photograph cannot establish a mandatory brand rule. A supplied brand guide takes precedence.

### Put the identity into the work

Suppose approved repair-shop images repeatedly show tool marks, close hands and a single yellow work light. Translate “honest craft” into a reusable direction.

> Frame at the bench from the customer's side. Show one real contact between a worn tool and the material. Raking warm light picks up existing scratches. Leave most of the bench cool and quiet. Reserve yellow for the working edge. Keep space at the foot for the supplied mark.

Feed the visual cues into the image or shot prompt. Put the exact logo, exclusion zone and copy in the layout. For sound, carry a short two-note metal tap across the series where it fits. A celebration can be playful. A delay notice needs a calm explanation in the same plain vocabulary.

Review the family with the marks temporarily hidden. Which details still connect it? If the only common feature is yellow, strengthen the working gesture before recoloring everything. See [IBM on photographic composition](https://www.ibm.com/design/language/photography/tips-and-techniques/) and [Mailchimp on adapting tone](https://styleguide.mailchimp.com/voice-and-tone/).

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
