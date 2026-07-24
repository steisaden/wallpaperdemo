# Unquiet Walls — Design System

## Direction

The interface behaves like printed matter waking into architecture. It begins as a quiet field of fibrous ivory, gathers engraved linework and saturated pigment as the visitor advances, and resolves in an emerald-lacquered room. The film remains dominant; the interface acts as registration marks, marginal notes, seam gauges, and a compact editorial colophon.

The replacement world rejects generic luxury black-and-gold, translucent dashboard panels, decorative gradients, rounded card grids, and detached product mockups.

## Visitor Mode

Experience first, persuade second. The opening viewport makes the film and proposition immediately legible. Chapter copy proves material thinking. The final transformation holds three honest demo actions: explore the collection, stage a sample request, and begin a project inquiry.

## Color Strategy

Full palette, used as large physical fields rather than scattered accents:

- Paper ivory is the reading and fallback surface.
- Deep emerald is the architectural ground and primary dark field.
- Coral is the main pigment and action color.
- Magenta is a rare registration accent.
- Burnished gold is reserved for hairlines, progress, and material metadata.
- Charcoal is ink, never pure black.

All neutrals are tinted toward the film palette. Coral and emerald may occupy large regions because they are literal materials in the supplied film; gold remains restrained.

## Typography

- Display: Italiana, upright only. Its high-contrast construction echoes engraved linework and formal interior-editorial titles without using italic display styling.
- Text: Afacad, a compact humanist sans that remains clear over motion and in forms.
- Technical metadata: Afacad with tabular numerals and tracked caps, not a costume monospace.

Headlines stay under six words where possible. Chapter titles use sentence case. Small labels are reserved for genuinely sequential stages and material specifications.

## Composition

The page uses a Narrative Workflow structure:

1. Material — near-macro film, sparse lower-left copy.
2. Illustration — copy shifts to the right as the crane rises.
3. The World Within — the film receives the widest, least-obstructed field.
4. Installation — a paper seam and specification ledger share the viewport.
5. Transformation — the room reveal resolves into the portfolio CTA and inquiry form.

One fixed film spans the workflow. Copy positions respond to the subject’s negative space rather than alternating mechanically. The chapter rail behaves like print registration, and the navigation morphs from a full-width rule into a compact floating strip after the opening.

## Surfaces and Components

- Buttons are narrow editorial lozenges or underlined text actions, never generic filled pills.
- Chapter panels are unboxed type fields with a single hairline; no decorative cards.
- Form controls use a continuous ruled baseline, visible labels, and direct recovery copy.
- Specifications use aligned rows and tabular numerals.
- Offline views resemble a proof sheet awaiting ink: ivory ground, charcoal type, coral registration mark.
- The footer is a mast-headed horizontal band with one statement, route links, and explicit demo disclosure.

## Motion

Motion follows the camera’s measured forward travel:

- Scroll-film seeking uses exponential damping and no speed ramps.
- The navigation has one 520 ms morph with a single exponential ease-out.
- Chapter entrances use a restrained registration sweep and opacity shift.
- Continuous decorative motion is absent.
- Reduced motion disables Lenis, guided auto-travel, parallax, and sweeping entrances while keeping direct chapter links and native video poster content.

## Responsive Behavior

Desktop preserves cinematic negative space and alternating copy anchors. Mobile keeps the film full-bleed, moves chapter copy into legible lower-third fields, and reserves a deliberate bottom stack: status, compact progress rail, then tour/offline controls. Every CTA remains on one line. Layouts are verified at 320, 375, 414, and 768 pixels with no horizontal scroll.

## Accessibility and PWA

Body text meets 4.5:1 contrast and large display text meets 3:1 across each chapter field. Focus rings appear instantly in coral or ivory according to the surface. Status updates use live regions without stealing focus. Cached full documents and HTMX fragments preserve the same voice, palette, typography hierarchy, and CTA path when offline.

## Direction Contract

**THESIS:** Wallpaper is revealed as a designed world that can reorganize a room; the page refuses the standard portfolio gallery and lets one continuous material journey do the proof.

**OWN WORLD:** Fibrous ivory, coral pigment, emerald lacquer, magenta registration, gold rules, engraved display type, seam gauges, and unboxed editorial controls.

**STORY:** See the grain, meet the illustration, enter the repeat, understand the installation, then change the room’s character.

**FIRST VIEWPORT:** Full-bleed moving fiber with the brand at top, one short proposition in the lower left, chapter registration at the edge, and the guided-tour control available without competing with the film.

**FORM:** Narrative Workflow, selected because the supplied film and copy define five real sequential transformations. The pinned user direction replaces concept seeding.
