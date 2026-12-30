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

## Motion Brew reference matrix (2026-12-30)

Audit of the 23 requested pages and linked source headers/imports. The upstream implementation column describes observed code/documented behavior, not a recommendation to copy. Each linked page has a source link (also accessible using https://motion-brew.com/r/<slug>.tsx). All 23 headers declare MIT; see [DESIGN.md §22](DESIGN.md#22-portable-ui-library-and-motion-brew-reference-audit-2026-12-30) for scope, license and provenance checks. All are React 18/19 + Tailwind v4 TSX, Motion React, clsx and tailwind-merge; some import Lucide or embedded animated icons. GSAP is additional in rows marked G. Code source line count is not shipped byte size. Native feasibility: 0 = HTML/CSS/static SVG; N = optional local TypeScript/WAAPI; E = measured isolated renderer/exception. Priority 2 = after CMS, 3 = Lab/feature backlog. All proposed variants P; existing catalog statuses unchanged. No source or media copied.

| Reference | Observed upstream mechanism | Gcompi use / existing IDs | Native adaptation & cost risk | Accessibility / fallback | Priority |
|---|---|---|---|---|---|
| [Pixel Feature Card](https://motion-brew.com/components/pixel-feature-card) | Motion tilt/entry; Canvas 2D dither drift, pointer glow/ripple | Open Source/Toolbox feature; UI-071, GR-031/044, MO-030/032 | 0 static dither + CSS lift; N optional shared canvas, high per-frame cost | Real heading/link; still image on touch/reduced motion; hidden decorative field | 2 static / 3 live |
| [Recap Card](https://motion-brew.com/components/recap-card) | In-view counter and staggered badges; focus/press reveals notes | Weekly editorial digest; UI-007/015, BL-019 | 0 final text + CSS reveal; N optional counter, low | Final numeric text always available; badge notes via focus/tap, never repeated live count | 2 |
| [Contact Card](https://motion-brew.com/components/contact-card) | Spring overlay and staggered contact actions | About/Network; UI-050/052, BL-044 | 0 links/disclosure or N popover and clipboard; low | Explicit open button, Escape, focus return as appropriate, mailto fallback and no fabricated contact details | 2 |
| [Liquid Card](https://motion-brew.com/components/liquid-card) | G: animated fill, wave, bubble and drag level | Project/status visualization or Lab; UI-028/062/067, GR-008/025 | 0 SVG clipped level + CSS; N optional finite wave; no GSAP required, paint risk | Exact value and label; native range if editable; still level, no auto motion | 2 static / 3 live |
| [Flux Card](https://motion-brew.com/components/flux-card) | WebGL dither repulsion field, timed pills and Motion transitions | Tech feature / Lab; UI-007, GR-031/045 | 0 CSS gradient/static dither; E optional shader, high GPU | Real feature text; no hover dependency; no animation in reduced motion | 3 |
| [Particle Card](https://motion-brew.com/components/particle-card) | Canvas 2D samples SVG silhouette, particles spring/morph away from pointer | Lab / original Octopussy pattern; UI-075, GR-036/044 | 0 precomputed SVG; N optional bounded Canvas, high | Decorative canvas; real CTA; sanitize any SVG input and draw static end state | 3 |
| [Search Modal](https://motion-brew.com/components/search-modal) | Motion scope/highlight, search counts, combobox and portal | Global site search; UI-030/046/048, BL-002 | N static index + dialog and TS; deferred index, medium | Full search route fallback, labeled input, focus return, keyboard results, safe shortcut | 2 |
| [Message Composer](https://motion-brew.com/components/message-composer) | Spring auto-grow, rich text menus, send animation, uploads and simulated states | Future community/editor feature; UI-022/033/034, BL-074 | 0 textarea/form; N real behavior gradual; high rich editor/security complexity | Labeled input, IME-safe submit, clear errors/offline, no pretend upload/AI/voice | 3 |
| [Blur Accordion](https://motion-brew.com/components/blur-accordion) | Animated height, velocity-dependent blur, icon transform | Learn/Guides; UI-047, MO-033 | 0 details/summary + optional CSS, low; avoid continuous blur | Native disclosure; instant reduced-motion; content stays readable and focusable | 2 |
| [Liquid Tabs](https://motion-brew.com/components/liquid-tabs) | Two springs shape SVG selected bump; panel changes | Toolbox/categories or local panels; UI-044 | 0 route links/CSS; N ARIA tab controller and optional SVG indicator, low/medium | Real navigation links vs tabs; selected state, arrows/Home/End, immediate static variant | 2 |
| [Sidebar Nav](https://motion-brew.com/components/sidebar-nav) | Animated rail width, label fades, active indicator, tooltips | Learn/Guides; UI-041/051 | 0 nav and responsive disclosure; N optional collapse preference; layout risk | Anchors with aria-current, accessible labels in rail, no hover-only disclosure | 2 |
| [Fuse Button](https://motion-brew.com/components/fuse-button) | Motion value drives countdown outline, temporary undo | Playground reversible action; UI-001/061 | N cancelable state machine + CSS/WAAPI, medium | Accessible Undo, adequate/extensible time or untimed alternative, Escape, no destructive race | 3 |
| [Hold to Confirm](https://motion-brew.com/components/hold-to-confirm) | Hold progress and SVG check, release cancels | Lab/admin action; UI-001/062 | N pointer/key state machine + CSS, medium | Ordinary confirm dialog alternative; cancel on blur/pointercancel, no hold-only access | 3 |
| [Bell Toggle](https://motion-brew.com/components/bell-toggle) | G: bell/strike/waves timeline and Motion label swap | Opt-in preferences when feature exists; UI-027/082 | 0 checkbox+CSS/SVG finite swing; N persistence only if justified, low | Real labeled switch, checked state; permission separated; no animation on reduced motion | 2 |
| [Toast Stack](https://motion-brew.com/components/toast-stack) | Spring stack fan-out, drag/dismiss, live announcements | Copy/playground feedback; UI-061 | N local notification state, CSS transition, medium; evaluate Beepr separately | Explicit dismiss and pause, polite status, critical errors persist in-context, no drag-only | 2 |
| [Pixel Scroll](https://motion-brew.com/components/pixel-scroll) | Canvas 2D redrawn from scroll progress and per-cell thresholds | Editorial image reveal; GR-023/044, MO-025/027 | 0 static image layers + optional CSS view timeline; N canvas on demand, paint risk | Natural scroll, final image/alt preserved; disable decorative scroll motion in Gcompi reduced mode | 3 |
| [Pixel Blast](https://motion-brew.com/components/pixel-blast) | Canvas 2D rAF drift, shimmer and pointer ripple | Hero accent / Lab; GR-031/044, MO-032, BL-004 | 0 static dither; N shared pixel renderer optional; high | Never behind reading text if contrast suffers; pause offscreen, static fallback | 3 live |
| [Depth Carousel](https://motion-brew.com/components/depth-carousel) | Motion springs, perspective/blur, hover lift and drag/scroll | Featured work/article group; UI-068, BL-034 | 0 scroll snap + CSS perspective; N optional controls, medium/high paint | Real links, visible prev/next, no autoplay, linear list without motion | 2 static / 3 depth |
| [Duo Flip](https://motion-brew.com/components/duo-flip) | WebGL fragment shader folds page, timer and drag interaction | Project before/after/gallery; UI-068, GR-045 | 0 two figures or CSS crossfade; E shader only Lab, high | Manual next/prev and labeled slides; no autoplay by default; static pair on reduced motion | 3 |
| [Project Index](https://motion-brew.com/components/project-index) | G: WebGL image transition driven by tween; list hover/press | Portfolio/Open Source editorial list; UI-071, BL-031/034 | 0 real linked list + picture; N optional intent preview, E shader separate; high for shader | Focus/tap previews, actual link navigation, all project names available, no WebGL fallback dependency | 2 native / 3 shader |
| [Ribbon Gallery](https://motion-brew.com/components/ribbon-gallery) | Frame loop updates curved sliced cards, inertia and blur | Lab gallery; UI-068, MO-005/030 | 0 scroll snap list; N/E opt-in curved effect, high DOM/frame cost | No infinite duplicate accessible items, no wheel hijacking, keyboard/touch alternatives | 3 |
| [Deploy Streak](https://motion-brew.com/components/deploy-streak) | In-view count and spring wave over activity grid | Actual release/deploy calendar; UI-067, GR-007/018, BL-019 | 0 HTML/SVG calendar from build-time data; N optional day detail; low | Exact dates/count/timezone, missing vs zero, keyboard/tap day details; no fake streak | 2 |
| [Growth Stream](https://motion-brew.com/components/growth-stream) | Motion count and clipped nested bands, checkpoint interaction | Real project growth/publication data; UI-067, GR-003/018, BL-019 | 0 static SVG + table; N optional checkpoint detail; low/medium | Values, units, series, source; distinguish cumulative vs independent, no color-only meaning | 2 |

Cross-framework wrappers share contracts and CSS, not React implementations. A portable controlled interaction has explicit inputs, state transitions/events and dispose; Astro/HTML use progressive enhancement, Svelte and Vue/Nuxt render native wrappers, Capacitor consumes the chosen web frontend. Test controlled state, repeated mount/unmount, SSR without DOM, keyboard and touch, long FR/EN labels, form semantics and unsupported features. The user wants AI-generated apps to compose these existing items, not invent new widget behavior at each generation; registry metadata must include use/non-use, slots and tested compatibility. See DESIGN.md §22. 

### État du prototype Motion Lab

Les 23 références ci-dessus disposent désormais d'un exemple original simplifié dans `/design-system/#motion-brew`. Le catalogue n'implémente pas l'intégralité des animations des références. Le registre TypeScript `src/lib/design-system/motion-registry.ts` indique explicitement `prototype` et `astro` ; aucune compatibilité Svelte, Nuxt ou Capacitor n'est encore attestée. Le bloc Project Index utilise les projets existants sur l'accueil sans script client. Voir [Motion Lab — usage et critères de publication](docs/motion-showcase.md).
