---
name: halleyfy-design
description: Compose editable posters, thumbnails, banners and carousels in Prism. Use for layout, typography, responsive crops and legibility.
---

# Design for the final size

**Compose a reading order before commissioning artwork.** Pick the first read, the supporting detail and the action, if any. Thumbnail the design as large light and dark shapes. Change area, alignment, spacing or contrast until those shapes lead in the intended order. Group related facts by proximity. Repeat an edge to connect distant elements. [Adobe's layout principles](https://www.adobe.com/learn/illustrator/web/layout-basics) give useful examples.

### Translate a layout into an image prompt

For a recital poster, suppose the date matters more than the performer's name. Keep the date and booking line editable. Ask the image to create their space.

> Vertical two-ink illustration on cream paper. A deep blue cello curves in from the lower right. Its neck points toward the upper left and ends below an empty band occupying the top quarter. The left edge stays quiet from the top to halfway down. One small orange bridge, no lettering.

Set the date in the top band, align the name and booking line to the left edge and inspect the smallest crop. If viewers read the orange bridge first, reduce that accent or give the date more area. If the photograph cuts through the text, recompose the image or use a separate field. For a wide version, move the instrument to the right and build a text column. Preserve the reading order as the aspect changes.

For a new visual direction, read [Art direction and composition](references/art-direction.md). For multiple panels, a campaign or a carousel, use [Design a family of layouts](references/series.md). For a specific revision keep the approved visual system. Check the first read at small size, inspect the hardest detail at full size and compare the final crop after each meaningful change.

Map one reading order across formats. For example, for a fragrance poster at 1080 × 1350 start with 80 px margins, one 92 px headline, a 32 px supporting line and a small mark. Reserve clear space around the original bottle. Keep the product locked and give the headline, logo and legal line independent IDs. Store font files only with embedding rights.

For a 1080 × 1920 adaptation, change each layer's box in the output variant. Move the headline above the subject and keep captions away from interface chrome. In a wide banner use two columns and shorten the line before shrinking the type. Check a phone-size proof, text contrast on the brightest background and every diacritic in the actual font. Preserve the wording unless copy edits are authorized.

For a declared poster, inspect the current revision, then run `halleyfy prism snapshot poster --base REV --json`. Pass `{"base":"REV","output":"poster"}` with the actual revision to `halleyfy prism review check - --json` on stdin. Resolve overflow with a new box or approved shorter phrase. Record the longest line and remaining warnings. Supply a PNG, alt text and editable source.

## Operating limits

Use `halleyfy capabilities --offline --json` on a compatible build. Check the actual installed operations. If a capability is missing, report its setup requirements and continue with supported local work. Install only with permission. Respect rights and locked sources. Get permission before uploading, including during a quote. Require an exact quote, approved total and per-job USD cap for any paid step. Recover an uncertain job by ID before attempting new work. Keep the revision, checks and receipt with the deliverables.
