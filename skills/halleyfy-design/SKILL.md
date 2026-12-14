---
name: halleyfy-design
description: Compose editable posters, thumbnails, banners and carousels in Prism. Use for layout, typography, responsive crops and legibility.
---

# Design for the final size

For a new visual direction, read [Art direction and composition](references/art-direction.md). For multiple panels, a campaign or a carousel, use [Design a family of layouts](references/series.md). For a specific revision keep the approved visual system. Check the first read at small size, inspect the hardest detail at full size and compare the final crop after each meaningful change.

Map one reading order across formats. For example, for a fragrance poster at 1080 × 1350 start with 80 px margins, one 92 px headline, a 32 px supporting line and a small mark. Reserve clear space around the original bottle. Keep the product locked and give the headline, logo and legal line independent IDs. Store font files only with embedding rights.

For a 1080 × 1920 adaptation, change each layer's box in the output variant. Move the headline above the subject and keep captions away from interface chrome. In a wide banner use two columns and shorten the line before shrinking the type. Check a phone-size proof, text contrast on the brightest background and every diacritic in the actual font. Preserve the wording unless copy edits are authorized.

For a declared poster, inspect the current revision, then run `halleyfy prism snapshot poster --base REV --json`. Pass `{"base":"REV","output":"poster"}` with the actual revision to `halleyfy prism review check - --json` on stdin. Resolve overflow with a new box or approved shorter phrase. Record the longest line and remaining warnings. Supply a PNG, alt text and editable source.

## Operating limits

Use `halleyfy capabilities --offline --json` on a compatible build. Check the actual installed operations. If a capability is missing, report its setup requirements and continue with supported local work. Install only with permission. Respect rights and locked sources. Get permission before uploading, including during a quote. Require an exact quote, approved total and per-job USD cap for any paid step. Recover an uncertain job by ID before attempting new work. Keep the revision, checks and receipt with the deliverables.
