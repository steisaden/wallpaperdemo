---
target: commercial landing page
total_score: 21
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 2
timestamp: 2026-07-24T17-49-53Z
slug: src-client-main-ts
---
Method: dual-agent (A: impeccable_assessment_a · B: impeccable_assessment_b)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---:|---|
| 1 | Visibility of System Status | 3 | Film, tour, copy, form, network, and offline-save states are represented; the mobile stack obscures some feedback. |
| 2 | Match System / Real World | 3 | Material language is excellent; the reconstruction archive intentionally changes from client voice to technical documentation. |
| 3 | User Control and Freedom | 2 | Manual input pauses the tour, but local HTMX swaps currently trigger a global focus reset. |
| 4 | Consistency and Standards | 3 | Strong palette, type, and registration system; filled controls and opaque chapter fields occasionally contradict the documented unboxed vocabulary. |
| 5 | Error Prevention | 2 | Form validation is thoughtful; the offline-film action should disclose its 15.3 MB size before starting. |
| 6 | Recognition Rather Than Recall | 2 | Archive and Save film require interpretation, and mobile hides the two secondary route labels. |
| 7 | Flexibility and Efficiency | n/a | Experience/Persuade surface. |
| 8 | Aesthetic and Minimalist Design | 3 | The opening composition is excellent; mobile control collisions and repeated heavy chapter fields compete with the film. |
| 9 | Error Recovery | 3 | Specific server-rendered errors preserve values, but response focus does not yet land on the relevant local result. |
| 10 | Help and Documentation | n/a | Experience/Persuade surface. |
| **Total** | | **21/32** | **Acceptable, with a highly distinctive visual foundation.** |

## Design Specificity Verdict

### LLM assessment

Highly authored premise, unevenly authored execution. Grain → line → wilderness → seam → room is a product-specific argument about wallpaper, not a cosmetic scroll effect. The cellulose/coral/emerald palette, engraved type, registration rail, and supplied film make the surface unmistakably Unquiet Walls. Specificity weakens where three persistent pill controls and repeated opaque chapter panels overrule the harder promise that the interface should yield to the film.

### Deterministic scan

The isolated detector ran exactly once against the landing markup scope and returned `[]` with exit code 0: zero primary findings and zero advisory findings. The scan therefore supports the implementation’s product-specific structure and absence of known generic-pattern violations, while rendered inspection still exposes issues outside the detector’s rule set.

### Visual evidence

Fresh landing and archive renders were reviewed at 1440×900 and 375×812. No browser backend was available inside either isolated reviewer, so no mutation preflight, live overlay, or browser-console detector evidence exists. The first desktop archive capture was taken before layout settled and appeared clipped; a settled production re-check measured the heading fully inside the viewport (`left 590.6`, `right 1210.7` at 1440px) and showed the complete navigation, so that item is classified as a false visual signal. The reported service-worker failure was likewise session-specific: the production re-check returned `/sw.js` as HTTP 200 with the required root scope and no-cache headers.

## Overall Impression

The first viewport has a real thesis: wallpaper is treated as matter becoming architecture. The single biggest opportunity is subtraction—allow the film’s visual peak to own more of the viewport while moving controls and status into a deliberate responsive stack.

## What’s Working

- The film, chapter progression, typography, and pigment-derived palette form a coherent world that could not be reused unchanged for another portfolio.
- The server-rendered architecture preserves chapter copy, navigation, form behavior, and offline fallbacks without relying on a client-rendered application.
- Accessibility intent is strong: semantic landmarks, film description, live regions, labeled controls, reduced-motion handling, and specific server-side form errors are already present.

## Priority Issues

### [P1] Mobile lower-third controls collide

**Why it matters:** At 375px, the guided-tour cluster, chapter rail, and transient film status occupy the same region. The film’s primary CTA and progress cues compete during the most immersive moment.

**Fix:** Reserve a single responsive stack: status above the rail, rail above the controls. Keep labels on one line, disclose the offline film size, and verify 320, 375, 414, and 768px.

**Suggested command:** `$impeccable adapt`

### [P1] Local HTMX swaps reset focus to the whole main region

**Why it matters:** Expanding a chapter note or submitting the inquiry teleports keyboard and screen-reader users away from the action they just took.

**Fix:** Focus `#main-content` only after document-shell navigation. Keep chapter-note focus local; send inquiry errors to a focusable summary or first invalid field and success to the success region.

**Suggested command:** `$impeccable audit`

### [P2] Chapter fields flatten the cinematic progression

**Why it matters:** Five similarly opaque emerald panels make grain, wilderness, registration, and room feel mechanically equivalent.

**Fix:** Reduce panel opacity and shadow, use edge scrims/rules, and give World Within the clearest film field while keeping text contrast reliable.

**Suggested command:** `$impeccable layout`

### [P2] Commercial demo expectations need one more honest cue

**Why it matters:** “Start a project” leads to a deliberately non-transmitting form. The existing note is accurate, but the success state can still feel like a failed real inquiry.

**Fix:** Keep the CTA requested by the brief, label it as a portfolio-demo inquiry before submission, and make the success state offer two useful next paths: return to the film and inspect build notes.

**Suggested command:** `$impeccable clarify`

### [P2] The mobile archive loses route recognition

**Why it matters:** Film and Archive labels disappear, leaving only the wordmark and project CTA; the archive can feel like a terminal branch.

**Fix:** Preserve one compact labeled Film/Archive route control on small screens without crowding the primary CTA.

**Suggested command:** `$impeccable adapt`

## Persona Red Flags

**Jordan (First-Timer):** Archive does not explain its technical contents; film controls appear before their value is clear; the demo inquiry’s non-transmitting outcome could be mistaken for failure.

**Riley (Stress Tester):** Specific errors preserve inputs, but global focus recovery is incorrect; Save film does not state size before download; the archive’s filesystem source reference needs explicit archival framing.

**Casey (Distracted Mobile User):** Lower controls and progress overlap at 375px; secondary route labels vanish; the 15.3 MB offline action needs a data-cost cue.

**Prospective design client:** The aesthetic point of view is persuasive, but the demo boundary should be visible before the primary form action.

**Interior specifier:** Repeat dimensions, production status, and fulfillment are correctly not fabricated, but they should remain clearly marked as client-supplied production data rather than implied omissions.

## Minor Observations

- The tour-speed change currently pauses playback, which is surprising.
- “Save film” should include the 15 MB size in its visible label or adjacent copy.
- The archive textarea visually resembles an input task even though it is a readonly documentation artifact.
- The focus color is strong on emerald but needs measured confirmation against paper ivory.
- The chapter rail’s five indices read as decorative before scroll establishes an active state.

## Questions to Consider

- If the film is the proof, which controls can disappear until the visitor asks for them?
- Should technical reconstruction remain one archive, or gain a compact client/specifier contents index?
- What would change if “the interface yields as paper becomes a room” were enforced as a hard composition rule?

Questions skipped: the user already requested all critique, audit, and polish phases, and the priority fixes are concrete without another product decision.
