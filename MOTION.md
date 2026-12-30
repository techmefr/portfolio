# Motion catalog — CSS first

Catalog v0.1 · 2026-12-04

Normative reference: [DESIGN.md](DESIGN.md) v1.3. The catalog is a maintained implementation backlog, not a claim of completed or tested work. IDs are stable; add new IDs rather than recycling them. Status: P = planned; X = prototype (including inline examples); I = implemented source, not validated; V = validated with recorded evidence. Priorities: 1 = foundation/site launch; 2 = expanded library; 3 = optional/experimental. JS: 0 = no client script; N = native API or small isolated script when required; E = exceptional dependency after review. All items require both themes, responsive layout, FR/EN-safe labels, keyboard/touch operation when interactive, reduced-motion behavior where relevant, semantic markup and documented fallback. Do not introduce React by default. See the other catalogs: [Components](COMPONENTS.md), [Graphics](GRAPHICS.md), [Motion](MOTION.md), [Blocks](BLOCKS.md).

Motion must serve orientation, feedback, emphasis or navigation. Decision order: CSS, native APIs, then Anime.js only with documented necessity. Static content is visible before enhancements; @supports gates newer CSS; reduced motion disables nonessential animation, smooth scrolling and parallax. Proposed tokens from DESIGN.md: 0/120/200/360/600 ms, standard and ease-out curves. No scroll hijacking, global frame loop or mandatory library.

## Layout and scrolling

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| MO-001 | Stacked folders with persistent tabs | Sticky + offsets + anchors (0) | Visible clickable tabs, focus not obscured, normal list fallback | 1 | X |
| MO-002 | Stacked cards | Sticky CSS (0) | Natural scroll and readable cards; no trapped focus | 2 | P |
| MO-003 | Sticky split | Grid + sticky (0) | Content order and short viewport fallback | 1 | P |
| MO-004 | Sticky timeline | Sticky/grid (0) | Chronological reading order preserved | 1 | P |
| MO-005 | Horizontal gallery | Overflow + scroll snap (0) | Touch/keyboard, no forced scroll; preview | 1 | X |
| MO-006 | Scroll reveal | CSS view timeline (0) | Visible without support or motion | 1 | P |
| MO-007 | Staggered reveal | CSS delays or view timelines (0) | No delayed essential controls | 2 | P |
| MO-008 | Reading progress | CSS scroll timeline (0/N) | Useful fallback, actual article progress | 1 | P |
| MO-009 | Parallax / layered imagery | CSS scroll timeline (0) | Reduced motion static; no huge repaint | 2 | P |
| MO-010 | Expanding cards | Grid/flex transition (0) | Focus/touch equivalent, stable reading order | 2 | P |
| MO-011 | Overlapping editorial layers | CSS grid/positioning (0) | No obscured links or clipped text | 1 | P |
| MO-012 | Page transition | Native cross-document view transitions where supported (0) | Normal navigation fallback, preserve focus | 2 | P |

## Interaction and visual effects

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| MO-020 | Hover lift / focus emphasis | Transform and transition (0) | Reduced motion; preview reveal class | 1 | X |
| MO-021 | Button press / state transition | CSS (0) | No layout shift, visible focus | 1 | X |
| MO-022 | Border draw / HUD corner reveal | Pseudo-elements and transform (0) | Border visible even without animation | 1 | P |
| MO-023 | HUD scan / scanline | CSS keyframes (0) | Nonessential, finite or pausable | 2 | P |
| MO-024 | Gradient flow | CSS (0) | Restrained, static fallback; measure repaint | 2 | P |
| MO-025 | Image reveal | CSS mask/clip/opacity (0) | Original available on touch/focus | 1 | P |
| MO-026 | Duotone-to-color | CSS filter or layered images (0) | No hidden essential detail | 1 | P |
| MO-027 | ASCII / dot-to-image reveal | Build-time layers + CSS (0) | No runtime conversion needed for static image | 1 | P |
| MO-028 | Text decode / character reveal | CSS first; optional isolated script (0/N/E) | Real text remains available; no screen-reader chatter | 2 | P |
| MO-029 | Marquee / ticker | CSS transform (0) | Pause/stop where required; static reduced motion | 3 | P |
| MO-030 | 3D tilt / perspective | CSS transform (0/N) | Optional decorative, no pointer tracking by default | 3 | P |
| MO-031 | Dot morph / SVG morph | Native WAAPI or reviewed Anime.js (N/E) | Deterministic end state, cleanup, static fallback | 3 | P |
| MO-032 | Dot wave / particles | CSS or isolated renderer (0/N/E) | No continuous offscreen loop, benchmark | 3 | P |
| MO-033 | Accordion transition | Native details; progressive CSS enhancement (0) | Native disclosure works without animation | 2 | P |
| MO-034 | Dialog / popover transition | CSS entry/exit where supported (0) | No focus delay or invisible active controls | 2 | P |
| MO-035 | Skeleton / loading indicator | CSS (0) | Actual loading only; reduced-motion static | 2 | P |

## Infrastructure

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| MO-040 | Motion tokens and easing | CSS custom properties (0) | Single source, documented durations; partial preview tokens | 1 | X |
| MO-041 | Reduced motion policy | Media query (0) | No nonessential transforms or smooth scroll; preview rules | 1 | I |
| MO-042 | Feature detection and fallback | CSS @supports (0) | Test unsupported browser path | 1 | P |
| MO-043 | Optional animation runtime evaluation | Native API then Anime.js (E) | Measured compressed bytes, isolated import and cleanup | 3 | P |

## Implementation and validation
Build MO-001 first as a real navigable folder component: test scrolling back by each tab, keyboard focus, 320px width, short viewports, long translated labels, different panel heights, header offsets and reduced motion. Then MO-003/005/006/008/011/025–027. For each pattern document trigger, duration, easing, properties, purpose, fallback, reduced-motion behavior and dependency cost. Prefer transform/opacity; test actual layout and paint costs. Verify browser compatibility in Chromium, Firefox and Safari before V status. Current evidence: src/styles/design-system/system.css and preview page; no animation library installed as part of this catalog.

## Analog interaction patterns

| ID | Item | Preferred implementation / acceptance | Priority | Status |
|---|---|---|---|---|
| MO-050 | Bracket approach / focus | CSS transform 120–200ms; static visible focus, no layout shift | 1 | P |
| MO-051 | Recessed mechanical press | CSS active state 120ms; stable target and keyboard equivalent | 1 | P |
| MO-052 | Analog toggle / flip-dot transition | CSS opacity/transform 200ms; actual state updates immediately, no perpetual loop | 2 | P |
| MO-053 | Bracket loading sequence | CSS only while genuinely busy; accessible status and static reduced-motion fallback | 2 | P |

All decorative movement stops under prefers-reduced-motion; no animation delays navigation, focus or feedback. Use existing motion tokens, no new library.

## Motion Brew motion recipes (planned; 2026-12-30)

Native reinterpretation of references in [COMPONENTS.md](COMPONENTS.md#motion-brew-reference-matrix-2026-12-30). Reuse MO IDs and existing tokens; the timings below are proposed targets for prototypes, not measured upstream values. All variants P.

| Reference family | Existing IDs | Proposed recipe / trigger | Reduced motion, fallback and risk |
|---|---|---|---|
| Recap, Deploy Streak, Growth Stream | MO-006/007/028 | CSS one-shot stagger on entry (120–240ms per item, bounded total); optional WAAPI for numbers | Final values rendered upfront; freeze decoration; no repeated AT announcements |
| Contact Card, Search Modal | MO-034 | Opacity / small translation on actual open, 120–200ms | Focus and results immediately available; no delayed Escape or focus restoration |
| Blur Accordion | MO-033 | Native details; optional CSS intrinsic-size interpolation when supported | Immediate disclosure; do not animate blur of essential text |
| Liquid Tabs, Sidebar Nav | MO-010/021/052 | CSS indicator transform, width only when necessary; active state immediately | Static current item; mobile collapse via disclosure; measure layout shift/reflow |
| Fuse Button, Hold to Confirm | MO-021/022/051 | Visual progress reflects explicit state machine; actual monotonic deadline independent of animation | No time pressure without alternative; keyboard cancel; fallback dialog; never commit because animation ended |
| Bell Toggle, Toast Stack | MO-021/034/052 | Finite rotation/opacity and stable stack; no repeated idle ringing | State and announcement immediate, no swiping requirement, pause timeout on focus |
| Pixel Feature, Pixel Blast, Flux, Particle | MO-030/031/032 | CSS hover/focus lift, finite opt-in pointer response; shared rAF only in live experiments | Still frame, no auto movement; stop offscreen/hidden/background; cap per-frame work |
| Liquid Card | MO-024/031 | Finite fill/clip + optional CSS wave triggered on entry/value change | Static exact level; no infinite bubbles by default |
| Pixel Scroll, Project Index | MO-006/025/027 | CSS scroll/view timeline or opacity/mask on explicit focus/intent; feature detection | Fully visible image, normal page scroll; unlike upstream Pixel Scroll, decorative motion disabled in reduced mode |
| Depth Carousel, Duo Flip, Ribbon Gallery | MO-005/030/031 | Native scroll snap/manual next-prev first; optional CSS perspective or isolated renderer | No autoplay by default; no hijacked wheel or drag-only, linear static list or pair |

Motion should support action comprehension, not gate accessibility or business state. Prefer composited transform/opacity; sample layout/paint in browser instead of assuming blur, masks or filters are cheap. No persistent will-change across a grid. Use a single local scheduler per active effect family, teardown listeners/observers/frames on route changes or disconnect, test media query changes at runtime and Capacitor background/resume. Include trigger, state/event contract, duration/easing tokens, reduced-motion and unsupported-feature path, accessibility and compressed bytes in registry. Test keyboard/touch, focus, prefers-reduced-motion, WebView, browser visibility and slow device; record actual frame and bundle metrics against route budgets in DESIGN.md §20. No animation engine dependency, new JS, or live motion validation in this audit.
