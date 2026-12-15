# Component catalog — native UI

Catalog v0.1 · 2026-12-04

Normative reference: [DESIGN.md](DESIGN.md) v1.3. The catalog is a maintained implementation backlog, not a claim of completed or tested work. IDs are stable; add new IDs rather than recycling them. Status: P = planned; X = prototype (including inline examples); I = implemented source, not validated; V = validated with recorded evidence. Priorities: 1 = foundation/site launch; 2 = expanded library; 3 = optional/experimental. JS: 0 = no client script; N = native API or small isolated script when required; E = exceptional dependency after review. All items require both themes, responsive layout, FR/EN-safe labels, keyboard/touch operation when interactive, reduced-motion behavior where relevant, semantic markup and documented fallback. Do not introduce React by default. See the other catalogs: [Components](COMPONENTS.md), [Graphics](GRAPHICS.md), [Motion](MOTION.md), [Blocks](BLOCKS.md).

Coverage is inspired by the shadcn component model, not an installed package or a verbatim upstream inventory. Build semantic Astro/HTML and portable CSS first; use native browser APIs, isolated TypeScript, then evaluated headless behaviors for complex widgets. Each component exposes documented props, slots, CSS variables and stable data attributes only where useful. Shared variants: primary, secondary, outline, ghost, destructive where applicable; sizes sm/md/lg/icon; shapes standard/cut/HUD/dotted where appropriate; states default, hover, focus-visible, active, selected, disabled, busy and invalid as applicable. Never clip focus rings. Native elements remain native.

## Foundations and primitives

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| UI-001 | Button: primary/outline/ghost/destructive/HUD | Astro button or link; CSS (0) | Correct element semantics; disabled; focus; icon labels; add secondary and sizes | 1 | I |
| UI-002 | Icon button / split button | Native button(s), group (0/N) | Accessible name; distinct actions and focus | 1 | P |
| UI-003 | Button group | Flex and semantic grouping (0) | Wrap without changing reading order | 1 | X |
| UI-004 | Link: text/standalone/external | Anchor (0) | Descriptive label and visible focus | 1 | X |
| UI-005 | Toggle / toggle group | Button aria-pressed or native radios (N/0) | Correct single/multiple selection semantics | 2 | P |
| UI-006 | Frame: standard/cut/HUD/dotted | Frame.astro, CSS (0) | Decorative clipping only; no focus clipping | 1 | I |
| UI-007 | Card / item: editorial/compact/media | Article or section (0) | No nested interactive link targets | 1 | I |
| UI-008 | Separator / section index | hr or decorative line and heading (0) | Semantic hierarchy preserved | 1 | X |
| UI-009 | Aspect ratio / container / grid | CSS (0) | Responsive without overflow | 1 | P |
| UI-010 | Resizable panels | CSS resize or keyboard-capable script (N) | Keyboard alternative, min/max bounds | 3 | P |
| UI-011 | Scroll area | Native overflow (0) | Visible focus and scroll access | 2 | P |
| UI-012 | Annotation / technical figure / ruler | Figure, CSS and SVG (0) | Reflow external annotations on mobile | 1 | P |
| UI-013 | Kbd / keyboard shortcut | kbd element (0) | Readable labels on all platforms | 2 | X |
| UI-014 | Avatar / avatar group | Image plus initials fallback (0) | Meaningful alt text or decorative alternative | 2 | X |
| UI-015 | Badge / status tag | Text and CSS (0) | State never color only; extract preview example | 1 | I |
| UI-016 | Typography / prose / code text | Semantic elements, tokenized CSS (0) | Reading width, fluid scale, code wrapping | 1 | X |

## Forms

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| UI-020 | Field / label / help / error | Label, fieldset, describedby (0) | Explicit association and error text; extract preview | 1 | I |
| UI-021 | Input: text/email/password/search/number | Native input (0) | Autofill, validation, inputmode; extract preview | 1 | I |
| UI-022 | Textarea | Native textarea (0) | Resize, label, error state | 1 | I |
| UI-023 | Input group / add-on | Native input and sibling elements (0) | Accessible name not replaced by decoration | 2 | X |
| UI-024 | Native select | select (0) | Keyboard and touch; extract preview | 1 | I |
| UI-025 | Checkbox | Native checkbox (0) | Mixed state if needed; extract preview | 1 | I |
| UI-026 | Radio group | fieldset and radio inputs (0) | Arrow-key native behavior | 1 | I |
| UI-027 | Switch | Checkbox with switch semantics where appropriate (0) | Label and checked state | 2 | I |
| UI-028 | Slider / range | Native range (0/N) | Value text and keyboard; multi-thumb only if justified | 2 | X |
| UI-029 | Select / listbox custom | Native select first, evaluated headless (N/E) | Full keyboard and focus contract | 2 | P |
| UI-030 | Combobox / autocomplete | Native datalist if sufficient, otherwise isolated script/headless (N/E) | Accessible options, escape, filtering and empty state | 2 | X |
| UI-031 | Calendar / date picker | Native date input first (0/N) | Locale, date bounds, keyboard; no inaccessible custom grid | 2 | P |
| UI-032 | OTP input | Single native input preferred (0/N) | Paste, autocomplete, no forced focus traps | 3 | P |
| UI-033 | File input / dropzone | Native file input plus optional drag enhancement (0/N) | Keyboard selection, type/size feedback | 3 | X |
| UI-034 | Form / validation summary | HTML form and native validation (0/N) | Server validation where backend exists; focus errors | 1 | P |

## Navigation and overlays

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| UI-040 | Header / mobile navigation | nav, links, details or popover (0/N) | Skip link, language/theme access, current route | 1 | P |
| UI-041 | Sidebar / contextual navigation | nav and CSS (0) | Current section, mobile disclosure | 1 | P |
| UI-042 | Breadcrumb | Ordered list and links (0) | aria-current on current page | 1 | I |
| UI-043 | Pagination | Links and nav (0) | Current page and real URLs | 2 | X |
| UI-044 | Tabs | Links for routes; ARIA tab pattern for panels (0/N) | Arrow keys, selected panel and focus where true tabs | 2 | X |
| UI-045 | Navigation menu | Links/disclosure first (0/N) | No ARIA menu role for ordinary site navigation | 1 | X |
| UI-046 | Command palette / search | Search index plus native dialog (N) | Search page fallback; escape, keyboard, localized results | 1 | X |
| UI-047 | Accordion / collapsible | details/summary (0) | Native semantics; extract preview; no hidden focus | 1 | I |
| UI-048 | Dialog / alert dialog | Native dialog + minimal invocation (N) | Focus return, escape, accessible name; extract preview | 1 | I |
| UI-049 | Sheet / drawer | Dialog or nonmodal disclosure (N) | Correct modality and focus, mobile reflow | 2 | P |
| UI-050 | Popover | Native popover with fallback (0/N) | Escape, trigger association and placement | 2 | X |
| UI-051 | Tooltip | CSS or native popover enhancement (0/N) | Focus/hover, dismissible, not essential content | 2 | X |
| UI-052 | Hover card | Disclosure/popover (0/N) | Touch and keyboard equivalent | 3 | P |
| UI-053 | Dropdown menu / context menu | Native popover or evaluated headless (N/E) | Menu keyboard contract only when true menu | 2 | P |
| UI-054 | Menubar | Native links unless application semantics needed (N/E) | Roving focus and submenu navigation if used | 3 | P |
| UI-055 | Folder card / tabs / stack / grid / accordion | Anchors, sticky CSS, details (0/N) | Persistent tabs, focus and small viewport fallback; stack prototype | 1 | X |
| UI-056 | Theme / language switch | Native select or links; tiny persistence script (N/0) | System default, explicit preference, localized links | 1 | X |

## Feedback, data and editorial

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| UI-060 | Alert / callout | Semantic region and text (0) | Live role only for dynamic announcements | 1 | I |
| UI-061 | Toast / notifications | Isolated live region and script (N) | No sole delivery of critical errors; dismiss | 2 | P |
| UI-062 | Progress | Native progress (0) | Accessible label and value; extract preview | 1 | I |
| UI-063 | Spinner / skeleton | CSS (0) | Reduced motion; actual busy state and stable layout | 2 | X |
| UI-064 | Empty / error state | Semantic text and action (0) | Explain next action, no fake data | 1 | I |
| UI-065 | Table | Native table (0) | Caption, header scope, responsive overflow | 1 | I |
| UI-066 | Data table | Native table, optional sort/filter script (N) | Accessible sort state, exact data, fallback | 2 | P |
| UI-067 | Chart wrapper | Figure and graphic catalog renderer (0/N) | Exact data alternative; source and units | 1 | P |
| UI-068 | Carousel / gallery | Scroll snap and anchors (0/N) | No forced autoplay; accessible controls; gallery preview | 1 | X |
| UI-069 | Code block / terminal block | pre/code; optional copy (0/N) | Highlighting at build; copy feedback; no fake terminal | 1 | I |
| UI-070 | Article card / tool card | Semantic article/link (0) | Real metadata, one primary link | 1 | P |
| UI-071 | Project / repository card | Semantic article/link (0) | Real release and repo data, fallback | 1 | P |
| UI-072 | Reading progress / article outline | Anchors + CSS progress; optional active tracking (0/N) | One combined outline; mobile fallback | 1 | P |
| UI-073 | Article reactions | Native buttons + approved persistence (N) | Never fake counts; local-only clearly labeled | 3 | P |
| UI-074 | Changelog / release timeline | Ordered list and time (0) | Real versions and dates | 1 | X |
| UI-075 | Demo frame | Isolated optional script (N/E) | Reset, source, failure fallback, no global dependency | 2 | P |

## Delivery and registry contract
Start with UI-001–016, UI-020–026, UI-040–048 and UI-055–056; extract inline examples into reusable components rather than marking them complete. Then build editorial components and advanced controls on demand. Proposed registry metadata: id, version, status, purpose, props, slots, variants, states, dependencies, clientJs, tokens, implementation targets, examples, tests, license. Use native HTML as the reference contract; adapters are separate. Do not add a framework dependency to a static primitive.

## Validation gate
For each item record source path, examples in the showcase, actual build/typecheck results, keyboard/touch checks, both themes, narrow viewport and long FR/EN labels, contrast and focus visibility, reduced motion if relevant, and measured client JS. For complex widgets use appropriate ARIA authoring patterns and manual assistive technology checks. Mark V only with evidence. Current source evidence: src/components/design-system/Button.astro, Frame.astro, src/styles/design-system/system.css, src/pages/design-system/index.astro. No V status is asserted.

## v0.2 implementation batch

NativeCatalog.astro showcases the first reusable native controls, button variants, forms, feedback, breadcrumbs, accordion, dialog, table and code copying. Individual variants remain incomplete where the row calls for additional behavior. The status I means source exists, not validated. The interactive preview uses isolated browser scripts for theme persistence, dialog opening, clipboard and button variant selection. No React or new runtime dependency. CI build/typecheck and matrix tests are configured in .github/workflows/design-system.yml; inspect actual results before marking V.

## v0.2.1 / v0.2.2 batch

The initial CI run built five pages successfully but failed Astro typechecking because the Node test imports were included in the browser/application tsconfig. The Node tests are now excluded from that config and remain a separate mandatory CI step. DotBar unused parameter removed. Added native range, file input, avatar, skeleton, link, button group, separator, keyboard key, input group, timeline, gallery, navigation and pagination examples. Popover and tooltip are disclosure fallbacks, not complete overlay implementations; their status remains X. No new dependencies. Full keyboard/browser tests and typography asset validation remain pending.

Manual token contrast calculation: 19 foreground/background pairs in each theme passed the relevant 4.5:1 text or 3:1 control threshold. This does not certify rendered UI or RGAA compliance. Initial npm ci reported 11 vulnerabilities (1 critical, 9 high, 1 moderate); audit details and remediation remain required.

## v0.2.3 first batch

Native datalist autocomplete, section links styled as tabs, and disclosure-based catalog search. These are native-first prototypes, not complete ARIA tab panels or modal command palette. No framework dependencies. Full keyboard and browser verification still required.

## Analog Editorial variants — planned

| ID | Item | Implementation / acceptance | Priority | Status |
|---|---|---|---|---|
| UI-080 | BracketButton / BracketLink | Native button/link; detached four-corner frame, recessed variant, visible focus, 44px preferred target; no JS for styling | 1 | P |
| UI-081 | BracketInput / BracketSelect | Native labeled field/select, errors and focus independent of ornament | 2 | P |
| UI-082 | AnalogSwitch | Native checkbox or appropriate switch semantics, dot icons, text state, no color-only meaning | 2 | P |
| UI-083 | CeramicCard | Existing card contract; matte shell, optional inset display, no nested interactive links | 2 | P |
| UI-084 | IndustrialCard / EditorialCover | Existing card/figure contract, cut corners, edition metadata, unclipped text and focus | 1 | P |
| UI-085 | SignalIndicator / MatrixDisplay | Actual status and semantic text; decorative matrix hidden from AT | 2 | P |
| UI-086 | BracketFrame / BracketBadge | Decorative frame or semantic label; reuse HUD geometry and tokens | 2 | P |
| UI-087 | Subscribe / RSS links | Native form/link, consent and feedback, real endpoints only | 1 | P |

These are variants of existing primitives where possible, not duplicate business logic. See GR-050–053 and MO-050–053. No new implementation or validation claimed.
