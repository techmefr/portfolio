# Gcompi — Design system & experience specification

Version: 1.3 · 2026-12-15
Status: approved direction; proposed implementation tokens and budgets to validate in the showcase.

> Explorer, expérimenter et approfondir,
> **pour pouvoir dire : j'ai compris.**

This document is the normative design and UX reference for Gcompi. It supersedes the former purple/Razer-green visual direction in the README. It does not assert that the current implementation already conforms. Preserve the static, resilient architecture while migrating progressively.

## Implementation catalogs

Maintain [COMPONENTS.md](COMPONENTS.md), [GRAPHICS.md](GRAPHICS.md), [MOTION.md](MOTION.md) and [BLOCKS.md](BLOCKS.md) as the implementation backlog. This DESIGN.md remains authoritative for design and architecture. Use stable catalog IDs in specs, examples and implementation tasks; distinguish planned, prototype, implemented and validated states. Record validation evidence before marking any item validated.

## 1. Purpose and identity

Gcompi is an independent editorial technology publication, public knowledge base, experimental laboratory and open-source showcase. It covers software development, AI, technology, open source, tools, techniques, architecture and personal projects. It helps readers learn, discover useful resources, follow releases and find previous work. The professional portfolio is one part of this ecosystem, not the entire product.

The wordmark is lowercase `gcompi.` (proposed treatment); the name is a play on “j'ai compris”. Use the approved French signature above, without additional marketing slogans. English editorial equivalent: “Explore, experiment and dig deeper, so I can say: I get it.” Keep the brand name unchanged. Octopussy, the original lightbulb-octopus robot with a screen face, is the approved Gcompi mascot (2026-12-29). Use the simplified monochrome icon for the favicon (16, 18 and 32 px) and mobile navigation (18 px, below 600 px), the larger monochrome icon for tablets (32 px, 600–1023 px), and the original full-colour mascot for desktop (52 px, from 1024 px). Choose assets with native HTML picture and media queries; no client JavaScript. No invented accomplishments, endorsements or statistics.

Voice: curious, precise, pragmatic, approachable, occasionally playful. Explain trade-offs and what was learned; distinguish experiments, opinions and verified results. Avoid corporate jargon and generic AI-generated promotional copy.

## 2. Visual references and hierarchy

| Reference | Adopt | Avoid |
|---|---|---|
| [Oxide Computer](https://oxide.computer/) | Primary editorial art direction, generous whitespace, typography, technical illustrations | Copying brand assets or layouts verbatim |
| [Loudcloth / 8b](https://8b.com/demos/clothing-brand.html) | Section-by-section composition, changes in scale, layers, rhythm, scroll choreography | Mandatory JS effects or homogeneous cards |
| [shadcn charts](https://www.shadcn.io/charts) | ASCII header imagery, technical editorial presentation | Treating the site as an analytics dashboard |
| [Nothing](https://nothing.tech/) | Primary graphic language: dot matrices, restrained monochrome graphics, technical numerals and pictograms | Copying brand assets, product UI or distinctive wordmarks; sacrificing legibility |
| [Dots Engine](https://dotsengine.dev/) | Research reference for dot-based graphic rendering | Assuming its API, license, performance or framework support before review |
| [HUD Vue](https://seantheme.com/hud-vue/ui/buttons) | Cut corners, open frames, technical controls, borders | Dense military/game HUD or neon everywhere |
| [8b Architect Homes](https://8b.com/demos/architect-homes.html) | Shapes 01 and 04, elements extending beyond frame 03 | Arbitrary decorative clipping |
| [Fera UI](https://feralui.dev/gradients) | Restrained gradients and surface treatments | Generic rainbow gradients |
| [Sakuga VFX](https://sakuga-vfx.vercel.app/gallery/) | Interaction concepts and visual effects | Importing heavy effects without evaluation |
| [SceneAI](https://sceneai.art/) | Dashmark and Stories in Light hero composition references | Video/3D required for basic reading |

These are inspiration references, not verified inventories of their current implementations. Review the actual pages and motion before reproducing a pattern. Use original assets or appropriately licensed assets.

Principle: Oxide for visual restraint, Loudcloth for composition, HUD for geometry, shadcn for source-code distribution and registry inspiration, Nothing-inspired dot matrices for graphics, ASCII and dithering for complementary illustration treatments, CSS for motion, Anime.js for exceptional choreography, Astro for delivery.

## 3. Experience principles

- Editorial first, interface second. A page is a composition, not a collection of identical boxes.
- Graphic identity: dot-matrix rendering is the preferred signature for charts, statistics, diagrams, pictograms and suitable illustrations, not just photographic effects. Preserve accurate data encoding and editorial readability; see sections 17–19.
- Functional ornament: annotations, rulers, section indexes and borders must communicate hierarchy or context.
- Prefer readable, spacious surfaces to excessive effects; documentation may be denser than magazine pages.
- Make the content navigable without JavaScript; interactive enhancements are optional.
- Light and dark are equal designs, not an inverted palette. Light evokes technical paper; dark evokes a forest-green precision instrument.
- All sections share tokens, typography, geometry and interaction behavior, while each has a distinct editorial composition and illustration.
- No forced scroll hijacking, splash screens, loading sequences or scroll traps.

## 4. Information architecture

Proposed route names; preserve existing URLs or provide redirects when migrating.

| Area | Route | Role | Composition |
|---|---|---|---|
| Home | / | Editorial entry, recent work, projects and discovery | Asymmetric ASCII hero, folder stack, mixed editorial sections |
| Magazine | /magazine | Articles, analysis, perspectives and updates | Featured story, editorial grid, archive |
| Learn | /learn | Personal notes, concepts and findings | Topic index, linked notes, compact lists |
| Guides | /guides | Practical walkthroughs and techniques | Documentation layout, outline, steps |
| Toolbox | /tools | Tools, libraries, AI workflows and recommendations | Filterable directory, comparison, detail |
| Open Source | /open-source | Libraries, release notes, documentation | Repository showcase, release timeline |
| Selected Work | /projects | Featured apps and projects | Large case studies, project cards |
| Portfolio | /portfolio | Professional experience, skills and case studies | Editorial profile, timeline |
| Lab | /lab | Experiments and working demos | Experimental gallery, writeup + live demo |
| Network | /network | People, resources and communities | Curated directory |
| About | /about | Author, approach and contact | Simple profile |

Keep existing /blog and /demos URLs functional during migration. Do not remove existing content. Use explicit content types and stable slugs. Distinguish tool reviews, tutorials, notes, release announcements and case studies. Support tags for Dev, AI, Tech, Open Source; tags are cross-cutting, not duplicate sections.

### Home blueprint
1. Header: wordmark, primary editorial navigation, search/command palette, language and theme.
2. Hero: oversized signature, original ASCII illustration or static 3D-to-dither render, compact technical metadata.
3. Latest: one featured article plus a small selection of recent posts, varied image scales.
4. Explore: stacked folders with persistent accessible tabs; section links and descriptions.
5. Open source: featured repository with real release metadata and supporting compact list.
6. Toolbox / learn: useful resources, alternating split layout and compact index.
7. Lab: distinctive experimental showcase, optional interactive previews.
8. Selected work: case studies with annotated images.
9. Network/about and footer: clear editorial links and site index.

Order may evolve based on content. Do not fill empty sections with invented items.

## 5. Design tokens

The following values are v1 implementation proposals, not measured results or final brand approvals. Define semantic CSS custom properties once; map them to Tailwind and portable component contracts. Components must not hard-code palette hex values. Test contrast for all actual combinations.

| Token | Light | Dark |
|---|---|---|
| background | #F3F1EB | #0B1917 |
| foreground | #142724 | #E5EBE7 |
| surface / card | #FAF8F3 | #132420 |
| surface-raised | #E8E8DF | #1B312A |
| muted-foreground | #52665C | #A1B5AC |
| primary | #315E51 | #99E6BF |
| primary-foreground | #FFFFFF | #10251C |
| secondary | #397C80 | #79BDB9 |
| secondary-foreground | #FFFFFF | #10251C |
| border-decorative | #B5C2B9 | #34534B |
| border-control | #70877A | #719487 |
| focus-ring | #236D62 | #B0F4D1 |
| destructive | #A12C32 | #FF9B9D |
| success | #24633F | #99E6BF |
| warning | #805719 | #F3CE86 |
| info | #245D85 | #A2CDED |

Use decorative borders only where not required to identify controls. Define additional semantic pairs (popover, muted, accent, destructive foreground, input, ring, chart series) from these tokens and validate them. Never rely on color alone for meaning.

### Section accents (proposed)
| Area | Light | Dark |
|---|---|---|
| Magazine | #315E51 | #99E6BF |
| Learn / Guides | #285D80 | #A2CDED |
| Toolbox | #326C70 | #79BDB9 |
| Open Source | #35633D | #A7D49A |
| Projects / Portfolio | #67547B | #CDB8E6 |
| Lab | #805719 | #F3CE86 |
| Network | #48665D | #ABC7BC |

Section accents apply to indexes, small highlights, artwork, active links and chart accents, not entire page backgrounds. Functional error/success semantics override decorative accents. Use restrained two-tone gradients with no rainbow default.

### Typography
Proposed fonts: self-hosted IBM Plex Sans for editorial/body and IBM Plex Mono for code, indexes and labels; system fallbacks. Evaluate against Oxide reference in showcase before freezing. Use only necessary weights (400/500/600/700). Avoid monospace body paragraphs by default.

| Role | Size / line-height |
|---|---|
| Display | clamp(2.5rem, 6vw, 5rem) / 1.08 |
| H1 | clamp(2rem, 4vw, 3.5rem) / 1.15 |
| H2 | clamp(1.5rem, 2.6vw, 2.25rem) / 1.2 |
| H3 | 1.25rem / 1.35 |
| Editorial body | 1.0625–1.125rem / 1.7 |
| UI body | 1rem / 1.5 |
| Supporting | .875rem / 1.5 |
| Technical metadata | .75rem / 1.5 |
| Code | .875–1rem / 1.65 |

Use sentence case for text; uppercase reserved for short technical labels. Reading measure 60–75ch. Use real French typographic spacing (nonbreaking space before colon; appropriate narrow nonbreaking spaces before ; ! ?), accents and curly apostrophes where appropriate. Ensure long translations wrap naturally.

### Spacing, grid, radius, elevation
- Spacing scale in px: 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128; use rem equivalents.
- Breakpoints: 640, 768, 1024, 1280, 1536px; content-driven exceptions allowed.
- Grid: 4 columns mobile, 8 tablet, 12 desktop; gaps 16/24/32px. Container max 1440px, side padding 16–48px. Prose max 75ch.
- Section spacing: 48–64px mobile, 80–128px desktop; compact docs 24–48px.
- Radius: 0 default, 2–4px subtle, 8px only for justified controls, full radius only for genuinely circular elements. Corner cuts 8/12/16/24px.
- Border widths 1px default, 2px focus/emphasis. Shadows subtle; no glassmorphism by default. Overlap must preserve reading and focus.
- Layer scale: base 0, decorative 1, sticky section 10, header 30, popover 40, modal 50, toast 60. Local stacking contexts where required.

### Graphic tokens (proposed)

| Token | Default | Purpose |
|---|---|---|
| `--dot-pitch` | 6px | Default matrix cell spacing |
| `--dot-radius` | 1.5px | Default dot radius |
| `--dot-pitch-compact` | 4px | Compact graphics |
| `--dot-pitch-display` | 10px | Large editorial graphics |
| `--dot-idle-opacity` | 0.12 | Optional decorative inactive cells only |
| `--dot-ink` | current section accent | Active marks |
| `--dot-muted-ink` | semantic muted foreground | Secondary marks |
| `--dot-surface` | semantic surface | Graphic canvas |

These are initial optical defaults, not fixed resolutions or tested accessibility values. Data marks must remain distinguishable independently of decorative idle dots. Use responsive viewBox coordinates or CSS units as appropriate. Maintain spacing/radius relationships across scales and themes. Doto (https://fonts.google.com/specimen/Doto) is a candidate for large technical counters only; evaluate font availability, license, weight and legibility before adoption. Keep editorial and monospace fonts for general content.

## 6. Shapes and graphic primitives

Build reusable CSS/SVG primitives: rectangle, single cut, double cut, notch, stepped corner, open frame, HUD corner brackets, dotted frame, annotated frame, folder tab, ruler, blueprint grid, section index, technical connector, technical figure. Provide size, orientation and accent variants. Prefer pseudo-elements and SVG strokes for clipped borders; avoid clipping keyboard focus rings or interactive content. Decorative primitives are aria-hidden and pointer-events none. External annotations must remain readable and reflow inside the layout on narrow screens.

Texture library: ASCII, dithering, halftone dots, grain, blueprint grid, linework and subtle gradient surfaces. Use low contrast behind text; never make text part of a texture.

## 7. Illustration and media system

Support original ASCII landscapes, abstract geometry, photographs, static 3D renders, technical diagrams and screenshots. Header illustrations vary per section and reflect its subject. Avoid repeating a single illustration everywhere.

Photo pattern: static duotone/dithered/ASCII rendition, transition to original color on hover and focus where meaningful; touch users can access the original without hover. Generate expensive ASCII/dither variants at build time whenever possible; use CSS opacity/masks to transition between layers. Do not claim CSS filters alone convert arbitrary images into true ASCII. Keep essential screenshots legible from the start. Technical diagrams need text alternatives; captions may use FIG. 01, references and callouts. Use responsive image sources, explicit dimensions, optimized formats; lazy-load below-fold media. 3D is optional and static by default; live 3D loads on demand and has a fallback.

The default graphic vocabulary now includes Nothing-inspired dot matrices alongside ASCII, dithering and duotone. Use a single dominant rendering treatment per figure rather than applying every effect simultaneously. See sections 17–19 for graphic grammar, quantitative accuracy and the optional renderer architecture.

## 8. Component system

Use native HTML, Astro and CSS first, with progressive enhancement for interactions. Shadcn is a reference for component coverage, variants and source-code distribution, not a mandatory React dependency. Do not replace native semantics with decorative divs. React-free by default; any exception requires explicit architectural justification and approval.

| Family | Required catalog |
|---|---|
| Actions | Button, ButtonGroup, Toggle, ToggleGroup, IconButton, Link |
| Form | Input, Textarea, Field, Select, NativeSelect, Checkbox, RadioGroup, Switch, Slider, Combobox, OTP, Calendar, DatePicker |
| Navigation | Header, Sidebar, Tabs, Breadcrumb, Pagination, NavigationMenu, CommandPalette |
| Layout | Card, Accordion, Collapsible, Separator, ScrollArea, Resizable, AspectRatio |
| Overlay | Dialog, AlertDialog, Sheet, Drawer, Popover, Tooltip, HoverCard |
| Menu | DropdownMenu, ContextMenu, Menubar, Command |
| Feedback | Alert, Toast, Progress, Spinner, Skeleton, Empty |
| Data | Table, DataTable, Chart, Badge, Avatar, Item |
| Media/misc | Carousel, Kbd, CodeBlock, Figure |

This catalog describes desired coverage, not installed shadcn packages. Implement native equivalents and portable contracts before adding dependencies.

### Shared contract
Variants: primary, secondary, outline, ghost, destructive when applicable; visual shape variants standard, cut, HUD frame, dotted (only where suitable). Sizes sm/md/lg/icon; suggested control heights 32/40/48px, touch target 44px preferred. States: default, hover, focus-visible, active, selected, disabled, loading, invalid, success where relevant. Keep layout stable across state changes; disabled controls have a reason where needed; loading preserves accessible name and prevents duplicate submission. Focus indicators never hidden. Errors include text and association to fields. Icons complement text; icon-only controls require accessible names.

### Signature components
| Component | Contract |
|---|---|
| AsciiArt / AsciiHeader | static fallback; density, seed, accent, alignment, optional decorative motion |
| DitherImage / DuotoneImage | original and processed source, caption, aspect ratio, reveal mode |
| HudFrame / CutCorner | shape, cut size, stroke, slots; focus-safe |
| Annotation / TechnicalFigure | reference ID, label, anchor, figure caption; mobile reflow |
| BlueprintGrid / Ruler | purely decorative by default, customizable spacing |
| SectionIndex / EditorialHeading | number, label, title, optional metadata; semantic heading |
| GradientSurface | semantic colors, static or subtle animated background |
| FolderCard / FolderTabs / FolderStack / FolderGrid / FolderAccordion | consistent file-tab silhouette, native navigation or appropriate disclosure semantics |
| ProjectCard / RepositoryCard | title, description, status, tags, link, verified metadata, media |
| ArticleCard / ToolCard | title, excerpt, date/category, optional image; not nested clickable controls |
| ReadingProgress / ArticleOutline | actual reading position, linked headings, active indicator |
| ArticleReactions | accessible reaction controls, real persistence only if supported |
| TerminalBlock / CodeBlock | language, copy, overflow, syntax highlighting, optional line numbers |
| Changelog / ReleaseTimeline | dated versions, links and release content |
| DemoFrame | isolated optional interactive demo, reset, fallback and source link |

### Folder stack — signature pattern
A sequence of document folders, not merely an accordion. Each folder has a tab protruding above the body. As folders stack on scroll, previous tabs remain visible and usable. Clicking a tab returns to the corresponding section through a native anchor. Use sticky positioning, cumulative offsets based on tab/header height, scroll-margin or scroll-padding, and clipped decorative backgrounds. Keep a distinct active state; use IntersectionObserver only if CSS/native navigation cannot provide reliable enhancement. Preserve keyboard order and focus; avoid obscuring focused links behind sticky content. If there are too many folders or insufficient viewport height, switch to a normal list with a compact anchor index. On small screens reduce stack complexity. No scroll locking. Validate long titles, translated tabs and varying content heights.

Extend the component catalog with the graphic and chart families defined in sections 17–19. Dot variants should share the same data contract as conventional chart variants, not introduce duplicate datasets or separate business logic.

## 9. Editorial blocks and composition

Build a registry of reusable blocks, not one universal bento. Each section can have a different composition while respecting tokens and responsive rules.

| Block family | Variants |
|---|---|
| Hero | ASCII split, full-width technical image, editorial headline, asymmetric |
| Intro | large text, split bio, annotated figure |
| Featured | flagship article, project case study, editorial mosaic |
| Directory | folder stack, compact list, filterable grid |
| Project showcase | overlapping cards, sticky split, annotated gallery |
| Open source | featured repo, repo index, release timeline |
| Toolbox | tools index, comparison table, resource spotlight |
| Learning | topic index, guide path, sticky timeline |
| Gallery | horizontal snap, masonry-like grid, staggered images |
| Lab | demo spotlight, experiment grid, live preview with fallback |
| Network | curated links, profiles, references |
| Footer | editorial index, contact, language/theme and legal links |

Loudcloth adaptation workflow: audit each real section individually; record layout, hierarchy, overlap, motion, interaction purpose and mobile behavior; recreate the useful pattern with original Gcompi content and CSS first; add to showcase. Do not assume the reference uses a specific animation library or that every effect has been audited.

Vary density and scale: alternate full-bleed imagery, contained prose, split layouts, compact indexes and open space. Avoid identical card grids in consecutive sections. Use bento only for genuinely heterogeneous content.

## 10. Article and documentation UX

- Article header: title, deck if useful, topic, author, publication/update dates, reading time estimated from actual text, optional original illustration.
- Desktop article: prose column and a contextual outline where space allows. Merge the table of contents and vertical progress rail into one component, with active heading and linked anchors. On mobile use a compact disclosure or inline outline.
- Use semantic headings, descriptive links, code blocks with copy, tables with accessible headers, callouts, diagrams, references, related reading and previous/next where useful.
- Guide pages can use a denser navigation/sidebar layout. Preserve reading width; code and tables may scroll independently, not the whole page.
- DEV.to-inspired reactions may be added progressively. Do not invent counts or imply server persistence when only local state exists. Label local-only reactions or omit them until a durable backend is explicitly approved.
- Search: keyboard-accessible command palette (Ctrl/Cmd+K as enhancement), full search page or navigable index fallback, categories and localized results. Prefer build-time search indexing; no mandatory external search service.
- Header: editorial navigation plus context-specific links; avoid fitting every section in a single desktop row. Mobile navigation is an accessible menu, not a miniature desktop header.

## 11. Motion system — CSS first

Decision order: CSS → native browser APIs → Anime.js only where necessary. No GSAP, Framer Motion or animation runtime by default. No JS for purely visual components if CSS achieves the same result.

| Pattern | Preferred implementation |
|---|---|
| Folder/card stack | position: sticky, CSS variables, native anchors |
| Sticky split / timeline | sticky + grid |
| Horizontal gallery | overflow + scroll-snap, native scrolling |
| Scroll reveal / reading progress | CSS scroll-driven animations with feature detection |
| Parallax | restrained CSS scroll timeline, static fallback |
| Border draw / HUD scan | pseudo-elements, transform, keyframes |
| Image reveal | mask-image, clip-path, opacity, filters |
| Expanding cards | grid/flex, transitions, focus equivalents |
| Text reveal | CSS clipping/stagger where possible; Anime.js for true character choreography |
| Gradient flow | subtle CSS animation |
| Page transition | native View Transitions where supported; normal navigation fallback |
| Complex SVG morph or coordinated sequence | isolated Anime.js module if justified |

Proposed motion tokens: instant 0ms, fast 120ms, normal 200ms, slow 360ms, reveal 600ms; ease-out cubic-bezier(.16,1,.3,1), standard cubic-bezier(.2,0,0,1). Animate transform and opacity preferentially; avoid large layout recalculations, continuous background activity and expensive full-screen filters. Never hide essential content until animation or JavaScript runs. Use @supports for newer CSS. Respect prefers-reduced-motion, disable nonessential movement and smooth scrolling under that preference. Provide pause/stop for relevant long-running animation. Avoid motion-triggered focus changes. Anime.js is imported locally/on demand, with cleanup on navigation and a static alternative. Measure actual performance before approving effects.

## 12. Responsive, accessibility and localization

Target WCAG 2.2 AA; this is a requirement, not a claim of certified compliance. Normal text contrast ≥4.5:1, large text ≥3:1, meaningful control boundaries and focus indicators ≥3:1 against adjacent colors as applicable. Target 44px touch areas; meet WCAG minimum size or applicable exceptions. Keyboard navigation, skip link, visible focus, semantic landmarks, proper heading order, meaningful labels, accessible modal focus management, reduced motion and non-color state cues required. Test zoom at 200%, reflow at 320 CSS px, screen readers and keyboard. ASCII decorative art must not be announced character by character.

Mobile-first: single column, reflow annotations, avoid hover-only actions, reduce sticky layers, preserve natural scrolling. Tablet uses selective splits; desktop uses 12-column compositions; ultrawide maintains readable widths. Do not force landscape. Test 320, 375, 768, 1024, 1440 and 1920px. Support touch and pointer independently.

FR/EN: localized routes proposed /fr and /en, with existing routes redirected or retained intentionally. Set html lang, localized metadata, canonical/hreflang where equivalent translations exist, localized dates and navigation. Use a language switch preserving equivalent page when available; clearly indicate missing translations. Do not fabricate translations or silently redirect based solely on browser language. Theme preference uses system by default, explicit light/dark choice stored locally if desired, no flash of incorrect theme when feasible. Both locales and themes need equivalent functionality.

## 13. Implementation architecture

Astro static output, TypeScript, Tailwind and native HTML/CSS/SVG; no mandatory React runtime, shadcn/ui runtime, backend or database. Keep content local in Markdown/MDX or Astro content collections. Use static HTML and .astro components first. Add small, isolated browser scripts only for interactions that cannot be implemented reliably with native semantics and CSS. See section 20 for dependency rules. Build-time GitHub data is optional enrichment: use cached or checked-in fallback data and avoid runtime dependency on GitHub availability. Keep demos isolated so broken experiments cannot prevent the main publication from rendering.

Suggested organization (adapt existing files rather than duplicating them):

    src/
      components/
        ui/           # native and portable UI implementations
        primitives/   # geometry, figures, annotation
        effects/      # optional interactive enhancements
        blocks/       # editorial compositions
        demos/        # isolated experiments
      styles/
        tokens.css
        themes.css
        typography.css
        shapes.css
        motion/
      layouts/
      content/
      pages/
        design-system/
    registry/
    DESIGN.md

Map semantic tokens to Tailwind and native component styles, retain single source of truth. No framework-specific behavior in reusable CSS. Public design-system showcase is a proposed new direction; existing README describes a private component stock, so decide deployment visibility before exposing it. Keep application-specific data and credentials out of registry examples.

### Future agnostic UI ecosystem
Separate Gcompi's visual theme from a general reusable headless UI core. A framework-neutral contract may include state machines, pure TypeScript logic and accessibility requirements; actual DOM focus, events, rendering and reactivity need framework adapters and tests. Do not promise universal compatibility automatically. Registry inspired by shadcn: copyable HTML/CSS and Astro implementations first, then Vue/Nuxt, Svelte and optional Web Component or React adapters where justified and tested. Layers: primitives → components → blocks → feature blocks → templates. Feature blocks (auth, users, permissions, notifications etc.) include contracts, integration boundaries, tests and documented dependencies. Reuse existing personal libraries when compatible; do not assume they are already integrated.

Each registry item should include ID/version, description, category, dependencies, framework targets, token requirements, variants, examples, accessibility contract, tests and license/provenance. Provide SPEC.md, README, registry metadata and agent skill instructions when useful. Gcompi is the first visual showcase, not a prerequisite to finish a universal library. Preserve separation between design tokens and behavior.

The optional graphics core and renderers are specified in section 19. Keep graphics generation independent of React hydration and of any external rendering service; Astro static SVG is the preferred first implementation.

## 14. Performance and quality

Proposed budgets to measure, not current metrics: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at p75 when field data is available; Lighthouse/mobile lab checks as development proxies only. Aim for zero client JS on static content routes except justified shared enhancements, initial compressed client JS budgets defined in section 20, including shared runtime and dependencies (exceptions documented). Lazy-load demo, 3D and exceptional animation code. Optimize font and image payloads; avoid third-party trackers by default. Site must remain useful offline after load and when optional integrations fail; full offline/PWA support is not implied.

Testing: Astro type/build checks, unit tests for logic, interaction tests for keyboard/focus, automated accessibility scans plus manual checks, visual regression in both themes and locales, reduced-motion snapshots, responsive and cross-browser checks (Chromium, Firefox, Safari), JS-disabled content navigation, failure cases for build-time data. Verify links, metadata and real dates. Do not report tests as passing before running them.

## 15. Agent implementation rules

Read DESIGN.md before generating UI. Inspect existing components, tokens and registry before creating anything. Reuse an existing block or extend its contract instead of duplicating. Prefer Astro/HTML and CSS; justify every client script, custom element, hydrated island or animation dependency. Do not install React or a React-based shadcn implementation without explicit approval. Keep semantic HTML and progressive enhancement. Use theme/section tokens, not arbitrary hex values or one-off utility combinations. Match existing component variants; document additions in the showcase. Preserve French/English strings and keyboard behavior. Never fabricate content, stars, metrics, reactions or external endorsements. For graphics, use the dot-matrix variant by default when appropriate; preserve the exact source values, provide accessible alternatives, and switch to conventional marks when the matrix impairs interpretation. Do not copy Nothing assets or install Dots Engine without a dependency review.

For each new page:
1. Identify content type and user task.
2. Select editorial composition and reusable blocks.
3. Choose section accent and illustration treatment.
4. Implement mobile-first semantic layout.
5. Add CSS motion only if useful; justify exceptions.
6. Validate both themes, languages, keyboard, reduced motion and performance.
7. Update registry/spec/examples when introducing reusable primitives.

For conflicting instructions, explicit current product decisions take precedence; record material design changes here. Do not silently restore superseded legacy styles.

Anti-patterns: generic SaaS landing pages, identical rounded bento everywhere, excessive glow/neon, fake terminal gibberish, fake status indicators, full-page monospace text, redundant slogans, decorative charts with fabricated data, hidden navigation, inaccessible custom controls, scroll hijacking, mandatory animation libraries, unnecessary client hydration, blanket Web Component wrappers, mandatory React runtimes, hardcoded colors, desktop-only layouts and visual effects that obscure content.

## 16. Delivery and acceptance

Phase 1: align README and tokens, validate fonts/palette, create theme and typography foundations.
Phase 2: visual primitives, native component variants and accessible states; showcase with light/dark toggle. Prototype the matrix tokens, static SVG dot charts and technical figures with conventional equivalents before expanding the renderer catalog.
Phase 3: CSS motion catalog, folder navigation prototype, editorial block library; audit Loudcloth section by section.
Phase 4: home and content templates, bilingual navigation/search, preserve legacy routes and existing content.
Phase 5: project/repository pages, lab and release presentation; optional registry publication after visibility/license decision.
Phase 6: extract reusable headless contracts and feature registry independently.

Definition of done for a reusable component: documented purpose, variants, states, semantic structure, keyboard behavior, responsive examples, both themes, locale-safe labels, reduced-motion behavior where applicable, tests and dependency justification. For a page: real content, clear navigation, stable URLs, useful without optional JS, no overflow, accessible focus and measured performance.

Open validation items: final font choice; exact section accents and contrast; actual folder stack behavior on small viewports; per-section Loudcloth motion audit; public/private showcase scope; final localized route policy; persistence policy for reactions; library license and distribution strategy. These do not prevent implementation of the foundations.


## 17. Graphic system — Dot Matrix

Nothing is the reference for graphic expression, not page composition or branding. Oxide remains the editorial reference; Loudcloth remains the composition reference; HUD remains the geometry reference. The graphic system is a Gcompi-specific interpretation using its own colors, illustrations and typography.

### Graphic grammar

- Regular circular dots on a consistent orthogonal lattice are the signature primitive. Prefer a single pitch within a figure; use variable dot size or density for illustrations when meaningful.
- Monochrome and duotone are preferred. Section accents can highlight a selected item or encode a series; use legends and redundant cues.
- Use active/inactive dot states for discrete indicators; distinguish unavailable, zero, pending and inactive states.
- Choose one dominant treatment: matrix, ASCII, dithering, pixel grid, technical linework or original photography. Combine treatments only where they communicate something.
- Keep axes, labels, numbers, explanatory text and essential pictograms crisp and readable. Do not turn ordinary prose into matrix typography.
- Matrix figures should work on technical-paper light surfaces and forest-green dark surfaces using the same semantic tokens. No mandatory glow or black-only backgrounds.
- Decorative figures may be procedural with deterministic seeds; data graphics must be generated from actual values.
- Matrix icons are optional expressive assets. Use conventional accessible icons for small or critical controls when a matrix silhouette would be ambiguous.
- Do not imitate Nothing's logo, proprietary font files, glyphs or product interface verbatim.

### Component catalog (proposed names)

| Family | Components | Default treatment |
|---|---|---|
| Illustrations | DotImage, DotSphere, DotGlobe, DotTerrain, AsciiImage | Build-time SVG or optimized image |
| Patterns | DotGrid, DotBackground, DotGradient | CSS or static SVG |
| Technical diagrams | DotNetwork, DotFlow, DotArchitecture | SVG with ordinary readable labels |
| Typography | DotText, DotNumber, DotMarquee | Display-only matrix lettering; semantic text equivalent |
| Indicators | DotCounter, DotGauge, DotProgress, DotRing, DotIndicator | SVG/CSS with explicit value or status |
| Feedback | DotLoader, DotSkeleton | CSS motion; static reduced-motion alternative |
| Effects | DotReveal, DotMorph, DotWave, DotParticles | CSS first; isolated enhancement when needed |

Use the same image reveal contract as section 7: original media remains available on touch and keyboard. Essential data or meaning must never require animation to be revealed. A decorative dot background should not compete with charts or editorial text.

## 18. Data visualization system

All supported chart families should offer a matrix variant where it can preserve faithful encoding. A conventional SVG/HTML variant is required when the matrix is ambiguous, too coarse, or inaccessible. Visual identity must never override statistical accuracy.

| Chart | Matrix treatment | Accuracy rule |
|---|---|---|
| DotBar | Columns or rows of dots | Zero baseline for ordinary magnitude bars; exact values available; disclose quantization |
| DotLine | Sample markers on a common scale | Preserve true x/y positions, gaps and irregular intervals; do not imply unmeasured samples |
| DotArea | Lattice fill under a curve | Preserve boundary and scale; conventional outline if necessary |
| DotScatter | Data-positioned marks | Do not snap observations to misleading lattice locations; use ordinary markers if needed |
| DotRadar | Point-based axes and outline | Consistent normalized domains; identify units and scaling |
| DotHeatmap / DotCalendar | Cells with intensity or state | Explicit legend and distinction between zero and missing |
| DotRing / DotGauge | Progress cells or radial marks | Define domain and denominator; provide exact numeric value |
| DotDistribution | Unit or proportion matrix | State whether dots represent observations or rounded shares |
| DotTimeline | Discrete event markers | Preserve chronology and distinguish elapsed time from ordinal steps |
| DotNetwork / DotFlow | Nodes, links and optional dot textures | Preserve direction, topology and meaningful weights |

### Shared chart contract

- Input: typed data, units, labels, series, domain, missing-data policy and optional source/date; deterministic formatting and geometry. No fabricated repository activity or statistics.
- Presentation: chart type, matrix/conventional variant, theme, density, legend, annotations, and responsive dimensions. These options must not mutate source values.
- Output: a meaningful title, accessible textual summary, exact values in an accessible table or equivalent structured view where needed, and a visible source/date when applicable.
- For quantitative matrices, distinguish decorative dots from marks. If one dot represents a unit or interval, document that unit. Use a partial mark, exact accompanying number, or conventional geometry rather than silently rounding away meaningful differences.
- Axes and reference lines remain readable; units and denominators are explicit. Use a zero baseline where required, disclose nonzero or logarithmic scales, and never smooth or interpolate in a misleading way.
- Use contrast, labels, marker shapes or line patterns in addition to color. Decorative inactive cells are not the sole encoding of data. Validate against WCAG requirements in both themes.
- Interactive charts support keyboard and touch, with equivalent access to details and no hover-only essential values. Static charts do not require client JavaScript.
- Test empty datasets, all-zero data, negative values, outliers, long translated labels, missing values, multiple series, very large ranges and small mobile widths.
- Showcase fixtures are explicitly labeled synthetic data. Production charts use real data and do not invent metrics, sources or activity.

## 19. Graphics engine — framework-neutral direction

The proposed graphics engine separates pure geometry and data transformations from rendering and interaction. It may become a standalone open-source project if proven useful; this is not a requirement for shipping Gcompi. The name, package boundaries and API are provisional.

Dots Engine (https://dotsengine.dev/) is an inspiration and evaluation candidate, not an approved dependency. Before adopting any code or package, inspect its current documentation, source, license, maintenance, browser/SSR support, bundle cost, rendering model and accessibility implications. No such evaluation is implied by listing the reference.

### Architecture

    graphics/
      core/           # pure TypeScript: scales, lattice, geometry, seeded generation
      charts/         # typed data-to-scene transformations
      diagrams/       # graph layout and semantic descriptions
      illustrations/  # raster sampling, dithering, ASCII and dot conversion
      typography/     # optional matrix glyph construction
      patterns/       # repeatable grids and textures
      renderers/
        svg/          # preferred static and accessible output
        css/          # lightweight decorative patterns and indicators
        canvas/       # dense raster-like graphics, optional
      effects/        # CSS motion and justified Anime.js enhancements
      adapters/
        astro/        # build-time output first
        react/
        vue/
        svelte/
      tests/

The core has no DOM, React, Vue, Svelte, browser storage or animation dependency. It takes typed inputs and returns deterministic geometry or scene descriptors; rendering, accessible HTML/SVG, events, focus and reactivity live in the appropriate adapter. Keep public data contracts independent of the selected renderer. Do not promise adapter support before implementing and testing it.

### Renderer selection

| Requirement | Preferred renderer |
|---|---|
| Regular decorative pattern or simple indicator | CSS |
| Charts, diagrams, icons and static figures | SVG + semantic HTML |
| Dense photographic matrix or large point field | Build-time raster/SVG optimization, Canvas if measured necessary |
| Complex live 3D | Optional isolated WebGL with static fallback |
| Simple transitions | CSS |
| Complex point morphing or coordinated motion | Native APIs first, Anime.js only if justified |

Never hydrate a static chart merely to render dots. Limit DOM node count through measured SVG optimization, shared paths/patterns or alternative renderers; no universal dot-count threshold until benchmarked. Canvas output must have an accessible HTML equivalent. No continuous animation loop for static content; pause offscreen work and respect reduced motion. Keep SSR output deterministic to prevent hydration mismatch. Record payload and rendering benchmarks in the showcase before adopting costly effects.

### Delivery sequence

1. Add graphic tokens and representative static matrix SVG examples in both themes.
2. Implement DotBar, DotLine, DotProgress, DotHeatmap, DotImage and an architecture diagram using shared pure transformations and explicit data alternatives.
3. Validate visual identity, numerical fidelity, responsiveness, accessibility and performance against conventional renderings.
4. Add reusable patterns, further chart families and optional motion after those validations.
5. Extract an independent core/registry only once reuse is demonstrated; evaluate Dots Engine as a possible dependency separately.
6. Publish only after license, API, tests and framework-support decisions are resolved.

### Graphics acceptance checklist

Every production graphic must have a clear purpose, a justified rendering treatment, deterministic or correctly sourced data, theme tokens, readable labels, a suitable accessible equivalent, responsive behavior and a static fallback when animated. Document any rounding, scaling or density transformation that affects interpretation. The design system showcase must compare matrix and conventional variants with identical source data. The visual system remains recognizably Gcompi without requiring any external brand assets.


## 20. Web standards first — React-free by default

Decision (2026-12-04): minimize shipped JavaScript and avoid React wherever possible. Shadcn remains the inspiration for copyable components, registry metadata, variants, documentation and AI-assisted assembly. It is not the required implementation stack.

### Implementation decision order

1. Semantic HTML and browser-native controls: buttons, links, input, select, details/summary, forms, dialog and popover where appropriate.
2. CSS for layout, appearance, responsive behavior and motion, with feature detection and accessible fallbacks.
3. Astro components for build-time composition; SVG and pure TypeScript for static graphics and calculations.
4. Small native browser scripts for behavior not adequately covered by HTML/CSS (e.g. persistent theme preference, dialog invocation where required, search, active section tracking). Prefer event delegation and local scope; clean up listeners when needed.
5. Web Components for genuinely autonomous interactive units requiring reuse across frameworks. Prefer light DOM when global tokens and styling are beneficial; use Shadow DOM only when encapsulation warrants its styling and integration trade-offs. Provide useful server-rendered fallback markup; avoid custom-element wrappers around static controls.
6. Evaluate Zag.js or another headless state-machine implementation for genuinely complex accessible interactions, such as comboboxes and advanced menus. Compare native/vanilla implementation cost, accessibility, adapter support and measured bundle size before adoption. No dependency is approved merely by listing it here.
7. Anime.js only for exceptional motion beyond CSS and native browser APIs.
8. React only as an explicitly approved exception when a clear benefit outweighs runtime and maintenance cost. Never hydrate the entire site.

### Native interaction contracts

| Pattern | Preferred implementation |
|---|---|
| Buttons, cards, badges | Astro + semantic HTML + CSS |
| Disclosure | details/summary |
| Simple popover | Native Popover API with fallback |
| Modal | Native dialog and accessible invocation/close behavior |
| Forms | Native inputs, labels, validation and progressive enhancement |
| Folder navigation | Sticky CSS, anchors, accessible focus and fallback |
| Galleries | CSS scroll snap with native navigation |
| Graphs and illustrations | Build-time SVG/HTML; accessible textual equivalent |
| Command palette, complex combobox | Small native script or evaluated headless core |
| Interactive visual engine/editor | Optional isolated Web Component or vanilla module |

Native popovers are not automatically accessible ARIA menus; provide the correct keyboard and focus behavior for each semantic pattern. Never use CSS-only hover as the sole route to essential content. A native dialog may still require minimal JavaScript for reliable opening, depending on browser support.

### Client JavaScript budgets (proposed)

| Route | Initial compressed client JS review budget |
|---|---:|
| Article | 0–10 KiB |
| Documentation | 0–15 KiB |
| Home | 0–20 KiB |
| Project presentation | 0–10 KiB |
| Interactive lab | Per-experiment budget, documented and measured |

Count shared runtime, scripts and dependencies; record deferred interaction payloads separately. Zero is the ideal for static content, not a requirement to remove valuable accessible behavior. These are targets, not verified measurements. Measure production output before claiming compliance.

### Universal registry

Distribute semantic markup, portable CSS, token contracts, optional pure TypeScript behaviors, examples and tests. Keep framework rendering adapters separate. An item declares whether it ships any client JavaScript and why. Provide Astro/HTML implementations first; add framework adapters only as actual projects require them. Web Components are an optional distribution format, not a universal prerequisite. Preserve the existing headless/feature-block roadmap and agent documentation.

### Acceptance

Every new client-side dependency requires documented purpose, alternatives considered, browser compatibility, accessibility and measured payload cost. Static content must remain readable and navigable with JavaScript disabled. Verify keyboard, touch, reduced motion and both themes. Do not silently restore React-based shadcn as the default. The existing native preview remains a valid starting point; this decision does not certify its build or accessibility.

## Approved architecture v2 — editorial delivery

Astro remains static and HTML/CSS-first. Strapi 5 with PostgreSQL is the editorial source of truth; GitHub remains authoritative for executable libraries, registry manifests, tests and releases. Fetch published content at build time through a server-only REST adapter; use nexdk only after compatibility is verified. Keep the existing Astro root until migration to apps/web is safe. Docker Compose provides persistent database and media storage; Caddy/TLS, authenticated rebuild hooks and protected draft preview are production requirements, not completed features. Never expose CMS tokens to browser bundles. Preserve existing routes and local content during migration. The CMS administration may use its native React stack; the public frontend must not. Prioritize a working editorial workflow over exhaustive catalog implementation. See [ADR 0002](docs/adr/0002-publication-boundary.md) for the public release boundary and [the reuse matrix](docs/reuse-matrix.md) for dependency decisions. Published CMS and non-draft Markdown content feed RSS (global/FR/EN), sitemap and static search; the synthetic preview is excluded from production releases. Public Pages preview is a separate manual opt-in, not a push side effect.

## 21. Analog Editorial — visual direction refinement (2026-12-15)

Gcompi is an editorial technology brand first: discovery, learning, useful resources and experiments for readers. Personal work and professional profile are secondary, optional destinations. Preserve existing routes and the approved signature.

The supplied visual references show a compact dot-matrix toggle, a matte ceramic card with a dark matrix display, an industrial availability panel, a cut-corner editorial cover and a recessed button surrounded by four detached corner brackets. Treat these as visual inspiration, not assets to reproduce. Combine Swiss editorial clarity, analog digital instruments and restrained industrial geometry. Keep Oxide, Nothing and the existing reference hierarchy; avoid turning reading pages into dashboards.

### Surface and geometry
Use flat editorial paper for prose; ceramic shells and inset dark displays for selected tools, discovery cards and instruments; carbon cut-corner frames for covers. Detached brackets are a distinct variant of the existing HUD frame, not a second component system. Rounded ceramic shells are an explicit exception to the default square radius: prototype 16–24px outer, 12–16px inner, 8–12px recessed controls. Preserve visible focus outside clipping and decoration. Use subtle inset borders rather than heavy shadows. No mandatory glass or neon.

### Candidate palette, not a replacement of approved tokens
Prototype ceramic #F5F5F3, neutral #E5E5E5, carbon #151515, graphite #30312E, signal red #E5484D, phosphor #D6E99A and electric blue #507BFF. Map to semantic surface/accent roles in a scoped showcase; retain existing light/dark tokens until actual contrast and visual review. Phosphor is intended for dark instruments, not light body text. Red is decorative only unless explicitly mapped to error semantics. Validate text 4.5:1 (large 3:1), required UI boundaries and focus 3:1 against adjacent colors. Both themes need independent treatment.

### Editorial and community
Lead with current stories, discoveries, learning and useful resources. Personal projects and profile appear later or via dedicated navigation. Provide contextual subscribe actions (newsletter, global and per-topic RSS), discussion and votes only when functional. Resource keyword campaigns may use n8n with verified platform permissions; no automatic newsletter enrollment, fake comments, fake metrics or unsolicited messaging. Newsletter consent, confirmation and unsubscribe are required. No dependency or backend selection is approved by this visual spec.

### Delivery gates
Keep existing stable catalog IDs and implementation statuses. Prototype the new variants in the existing showcase, using labeled examples and real content when available. Compare desktop/mobile in both themes, keyboard/focus, touch, 320px reflow, long FR/EN labels, reduced motion and static/no-JS fallback. Measure payload and repaint costs; do not mark validated until evidence exists. CMS launch remains the priority. No public deployment implied.

## 22. Portable UI library and Motion Brew reference audit (2026-12-30)

The long-term goal is a source-owned library of components, graphics, motion recipes, blocks and full templates, with the discoverability and copy/install workflow of shadcn but our own visual identity. Gcompi is its first consuming project, not the library's domain dependency. The user targets Astro, Svelte, Nuxt (Vue) and Capacitor applications; Capacitor is a native shell around a web frontend, not a component renderer. The same design language should be available to future applications and AI-assisted assembly, without forcing any single framework or client runtime.

### Proposed layered distribution

| Layer | Responsibility | Distribution boundary |
|---|---|---|
| Tokens and themes | Semantic colors, typography, spacing, radii, focus, density, motion and graphic tokens | Portable CSS variables; versioned token contract; Analog Editorial, terminal/pixel and other distinct themes; no theme baked into business logic |
| Primitives and behaviors | HTML semantics, CSS variants, pure TS calculation/state, narrowly scoped browser controllers | Copyable source; native controls first, optional headless controllers; explicit initialization/cleanup |
| Graphics and motion | Deterministic scene core, SVG/CSS default, optional Canvas/WebGL adapters; motion tokens and recipes | No global animation runtime; opt-in measured effects |
| Components | Accessible variants with props, slots, events and state contracts | Source-owned HTML/CSS and framework-native wrappers; optional custom elements for genuine interactive reuse |
| Blocks | Compositions with slots and typed content inputs | Depend only on declared primitives/components; no hard-coded Gcompi data or API |
| Templates | Complete page/app compositions, routes and theme selection | Framework-specific assembly recipes and scaffolds, with domain wiring supplied by host |

Astro: render static HTML/SVG at build, hydrate only behavior requiring it. Svelte: native .svelte wrappers and explicit mount/destroy; do not make a Svelte runtime a dependency of core. Nuxt: Vue SFC wrappers with SSR-safe imports, deterministic markup and client-only initialization of DOM behaviors; never introduce client-only rendering for static elements. Capacitor: consume the Astro/Svelte/Vue/HTML frontend as appropriate for the app, test actual Android WebView and WKWebView, safe-area insets, orientation, native back behavior, soft keyboard, touch and pause/resume; native permissions/clipboard/files are a separate optional app adapter. Web Components may help a small shared interactive subset, not replace native markup. Avoid SSR global DOM access and duplicate registrations. No React in Gcompi public frontend.

### AI-ready registry proposal (extends section 20)

One versioned JSON Schema validates registry entries; stable existing UI/GR/MO/BL IDs remain canonical and variants do not fork logic. Each entry declares kind, intent/use/non-use, maturity, variants, tokens, source files and destination mapping by framework, explicit dependency graph and versions, props/slots/events/state schemas, example inputs, semantic markup/fallback, locale/RTL considerations, keyboard/touch/reduced-motion, estimated budget and measured evidence, assets/license/provenance, tests and compatibility matrix. Separate editorial descriptions in Strapi from executable sources and manifests in GitHub. Include component dependencies for each block and template; avoid hidden runtime packages. Do not mix template scaffolding with live secrets or deploy steps.

AI assembly workflow: select target framework and theme; resolve a compatible dependency DAG from validated registry metadata; prefer V entries and the simplest fitting variant; install only declared files/dependencies pinned to a revision, never overwrite customized files without showing a diff; bind real data through host interfaces, supply labels and states (loading/empty/error/disabled/success), use existing components before inventing new ones; run build/type/lint, semantic/keyboard and viewport/theme checks and report exact evidence. If no compatible implementation exists, fall back to semantic HTML or explicitly mark a prototype; never claim an untested adapter works. Provide human-readable docs and machine-readable manifest for agent/CLI/MCP integrations later; no executable installer, MCP service, package or release authorized by this audit.

### Motion Brew as inspiration, not a runtime dependency

[COMPONENTS.md](COMPONENTS.md#motion-brew-reference-matrix-2026-12-30) contains the canonical audit of all 23 supplied references; [GRAPHICS.md](GRAPHICS.md), [MOTION.md](MOTION.md) and [BLOCKS.md](BLOCKS.md) map the effects and compositions to existing catalog IDs. For visual variety retain the approved Analog Editorial identity and explore pixel/dither, liquid, depth, particles and data-driven editorial patterns via distinct original layouts; avoid copying demo assets or making our site indistinguishable from the reference.

Audit method: inspected 23 public component pages, linked TSX source headers/imports and selected effect internals on 2026-12-30; not a full line-by-line code/security review, live interaction replay, browser compatibility test or performance benchmark. All 23 source headers declare MIT (Md Eftakher, 2026); see [upstream LICENSE](https://github.com/easiblu/motion-brew-components/blob/main/LICENSE), [credits](https://motion-brew.com/credits), [upstream introduction](https://motion-brew.com/education/introducing-motion-brew). MIT permits modification/distribution with copyright and permission notice retained in copies/substantial portions. Dependency credits distinguish Motion (MIT), GSAP (Standard No Charge License, not MIT), Lucide (ISC), lucide-animated (MIT), fonts (OFL) and sample media (separate provenance). Before reuse, pin upstream revision and review exact code, media and transitive terms; no GSAP integration/distribution without explicit compatibility review. No upstream source or assets copied in this PR. Independent implementations with original geometry, styling and content are preferred; preserve notices if any licensed code is later reused. This audit grants no permission to reuse unrelated assets or trademarks.

### Delivery gates (after CMS)

1. Complete CMS/publication and current CI remediation first; preserve routes and all site/content commitments.
2. Build small native variants on existing catalog primitives (disclosure, tabs, contact, search, project index, activity); reuse existing IDs. Capture Astro static build, dark/light and keyboard/mobile evidence.
3. Prove a minimal registry slice with one static card, one stateful control and one block in Astro, Svelte, Nuxt and a Capacitor host. Record build/SSR/runtime compatibility, actual compressed costs and a11y before extracting an independent library repo.
4. Expand curated blocks/templates across editorial, SaaS/dashboard, industry, forms, commerce and other user-approved themes; costly motion remains opt-in Lab experiments. No publication or new dependency is part of this documentation change.

All new reference variants remain P (planned). Existing statuses, tokens, budgets (section 20), security and CMS gates take precedence. No implementation, release or validated cross-framework compatibility is implied. 
