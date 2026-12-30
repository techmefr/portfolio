# Editorial block and template catalog

Catalog v0.1 · 2026-12-04

Normative reference: [DESIGN.md](DESIGN.md) v1.3. The catalog is a maintained implementation backlog, not a claim of completed or tested work. IDs are stable; add new IDs rather than recycling them. Status: P = planned; X = prototype (including inline examples); I = implemented source, not validated; V = validated with recorded evidence. Priorities: 1 = foundation/site launch; 2 = expanded library; 3 = optional/experimental. JS: 0 = no client script; N = native API or small isolated script when required; E = exceptional dependency after review. All items require both themes, responsive layout, FR/EN-safe labels, keyboard/touch operation when interactive, reduced-motion behavior where relevant, semantic markup and documented fallback. Do not introduce React by default. See the other catalogs: [Components](COMPONENTS.md), [Graphics](GRAPHICS.md), [Motion](MOTION.md), [Blocks](BLOCKS.md).

Loudcloth is the composition reference; Oxide supplies restraint, Nothing graphics, HUD geometry. This is a comprehensive proposed Gcompi block backlog, not an exhaustive audited inventory of the live Loudcloth template. Audit [Loudcloth](https://8b.com/demos/clothing-brand.html) section by section before claiming fidelity: record actual section name, screenshot/reference, desktop/mobile arrangement, hierarchy, scroll behavior, useful interaction, native implementation and acceptance. Use original content and graphics. Avoid uniform bento grids and fake data.

## Shell and hero

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| BL-001 | Editorial header: compact/full/contextual | Astro nav + UI-040 (0/N) | Accessible mobile menu, theme/language/search | 1 | P |
| BL-002 | Command/search overlay and fallback page | UI-046 (N) | Localized index and keyboard navigation | 1 | P |
| BL-003 | ASCII hero: split/full-width | GR-022 + editorial grid (0) | Tagline, readable illustration fallback | 1 | P |
| BL-004 | Dot matrix hero: asymmetric | GR-020/021 + grid (0) | Original art; preview terrain/hero composition | 1 | X |
| BL-005 | Technical 3D hero | GR-034 + figure (0) | Static media, no mandatory WebGL | 2 | P |
| BL-006 | Minimal text hero / section header | Semantic heading and metadata (0) | Clear page purpose and hierarchy | 1 | P |
| BL-007 | Editorial introduction / manifesto | Wide typography or split figure (0) | Approved tagline, no extra slogan | 1 | P |
| BL-008 | Footer: editorial index/compact | Links and grid (0) | Real routes, contact and locale controls | 1 | P |

## Discovery and storytelling

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| BL-010 | Folder directory / stacked sections | UI-055 + MO-001 (0) | Tabs remain accessible, normal list fallback; preview | 1 | X |
| BL-011 | Featured article spotlight | Article card and large media (0) | Real title/date/excerpt | 1 | P |
| BL-012 | Editorial mosaic / mixed-scale grid | CSS grid (0) | Varied hierarchy; logical mobile order | 1 | P |
| BL-013 | Latest content index / compact archive | Semantic lists (0) | Real dates and stable links | 1 | P |
| BL-014 | Sticky split storytelling | MO-003 + figure (0) | Readable story without sticky support | 1 | P |
| BL-015 | Horizontal lookbook / gallery | MO-005 + figure (0) | Native scrolling; current preview example | 1 | X |
| BL-016 | Overlapping annotated showcase | MO-011 + UI-012 (0) | Mobile annotation reflow and no obscured text | 1 | P |
| BL-017 | Expanding selection cards | MO-010 (0) | Touch and keyboard equivalents | 2 | P |
| BL-018 | Process / learning timeline | MO-004 + ordered list (0) | Real sequence, clear steps | 1 | P |
| BL-019 | Statistics / activity spotlight | GR-001/006/007/008 (0) | Real source and exact values | 1 | P |
| BL-020 | Quote / testimonial / recommendation | blockquote or semantic links (0) | Real attribution only; omit empty content | 3 | P |
| BL-021 | Topic navigation / thematic index | Links and section accents (0) | Cross-cutting Dev/AI/Tech/Open Source tags | 1 | P |

## Content-specific blocks

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| BL-030 | Open source flagship repository | UI-071 + release metadata (0) | Real repository and fallback snapshot | 1 | P |
| BL-031 | Repository index: compact/grid | UI-071 (0/N) | Real source, optional filters | 1 | P |
| BL-032 | Release notes / changelog | UI-074 (0) | Real dates and versions | 1 | P |
| BL-033 | Project case study: large/asymmetric | UI-071 + GR-033 (0) | Problem, decisions, outcome, real visuals | 1 | P |
| BL-034 | Project gallery / selected work | Grid or MO-005 (0) | Distinct project details and links | 1 | P |
| BL-035 | Toolbox directory / comparison | UI-070/065 (0/N) | Real tools, categories, transparent criteria | 1 | P |
| BL-036 | Tool spotlight / technique explainer | Article/figure (0) | Practical example and limitations | 1 | P |
| BL-037 | Learn notes index / related concepts | Semantic links (0) | Stable notes, meaningful taxonomy | 1 | P |
| BL-038 | Guide steps / prerequisite panel | Ordered steps, code and callout (0) | Accessible code, prerequisites, real instructions | 1 | P |
| BL-039 | Article header / body / outline | UI-072/069 (0/N) | Reading width, metadata, unified outline rail | 1 | P |
| BL-040 | Related articles / previous-next | Native links (0) | Genuine relationships, no fake recommendations | 1 | P |
| BL-041 | Reactions and article feedback | UI-073 (N) | Approved persistence or explicit local-only | 3 | P |
| BL-042 | Lab demo spotlight / experiment grid | UI-075 (0/N/E) | Isolated failure, source, fallback | 1 | P |
| BL-043 | Network directory / resource list | Semantic list (0) | Real people/resources, no implied endorsement | 2 | P |
| BL-044 | About / professional timeline | Editorial profile, ordered list (0) | Verified experience and real contact links | 1 | P |
| BL-045 | Empty section / unavailable content | UI-064 (0) | Explain state, no filler or invented metrics | 1 | P |

## Page templates

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| BL-050 | Home | BL-001/003/010/011/030/035/042/008 (0/N) | Varied compositions, approved tagline, real content | 1 | P |
| BL-051 | Magazine index and article | BL-011/012/013/039/040 (0/N) | Archive and reading UX; preserve /blog links | 1 | P |
| BL-052 | Learn index / note | BL-037/039 (0) | Linked knowledge, compact density | 1 | P |
| BL-053 | Guides index / documentation detail | BL-038/039 (0/N) | Sidebar/contextual outline; mobile fallback | 1 | P |
| BL-054 | Toolbox index / detail | BL-035/036 (0/N) | Discover and retrieve tools | 1 | P |
| BL-055 | Open source index / repository detail | BL-030/031/032 (0) | Real releases and documentation | 1 | P |
| BL-056 | Selected work / project detail | BL-033/034 (0) | Project communication, original imagery | 1 | P |
| BL-057 | Portfolio / About | BL-044 (0) | Verified professional profile | 1 | P |
| BL-058 | Lab index / demo detail | BL-042 (0/N/E) | Preserve /demos links, isolated runtime | 1 | P |
| BL-059 | Network | BL-043 (0) | Curated references | 2 | P |
| BL-060 | Design system showcase | All catalogs (0/N) | Component examples, variants, source, status, light/dark; existing preview | 1 | X |
| BL-061 | Search / not found | Native links plus search enhancement (0/N) | Localized fallback and recovery | 1 | P |

## Block specification and implementation
Each block records purpose, content schema, required/optional slots, responsive composition, component/graphic/motion IDs, theme and section accent, example with real or clearly labeled synthetic content, no-JS fallback, accessibility and payload budget. Implement in src/components/blocks/ with Astro by default; keep domain data outside visual components. Start with shell, hero, folder directory, article, project/repository and toolbox blocks. Do not build backend feature blocks (auth/users/permissions) into the static publication; they belong to the separate future universal registry.

## Reference audit and validation
The live Loudcloth reference has not been exhaustively audited here. Audit desktop and mobile section layouts and interaction behavior before reproducing them, and add reference mappings to this document. Test actual content, long translations, both themes, 320px reflow, keyboard, reduced motion, native scrolling, static build and legacy route preservation. Current evidence: src/pages/design-system/index.astro contains initial hero, folder, gallery and showcase prototypes. No validated status asserted.

## Analog Editorial and reader engagement blocks

| ID | Item | Composition / acceptance | Priority | Status |
|---|---|---|---|---|
| BL-070 | Numbered editorial cover | UI-084 + GR-053; original art, real edition metadata, readable title | 1 | P |
| BL-071 | Ceramic discovery card group | UI-083 + GR-050; varied editorial hierarchy, real resources | 2 | P |
| BL-072 | Instrument activity strip | UI-085; real sourced metrics/status only, accessible exact values | 2 | P |
| BL-073 | Newsletter and RSS invitation | UI-087 + UI-080; voluntary signup, global/topic feed links, no fake success | 1 | P |
| BL-074 | Community prompt / vote / resource | Native links/forms, real moderation and persistence or omit; no fake engagement | 2 | P |

Home prioritizes editorial discovery, guides and resources; personal portfolio remains a secondary destination. Preserve existing folder navigation and routes. Use the industrial cover sparingly, ceramic cards for selected resources and bracket controls for meaningful actions. Do not delay CMS launch for optional effects.

## Motion Brew-inspired blocks & portable templates (planned; 2026-12-30)

Reference audit and license scope: [COMPONENTS.md](COMPONENTS.md#motion-brew-reference-matrix-2026-12-30); visual mechanisms in GRAPHICS.md and MOTION.md. Existing block IDs remain canonical. All new variants P; post-CMS only. Use real data or explicitly labeled showcase fixtures, no copied screenshots/photos or fake metrics.

| Reference cluster | Gcompi placement and composition | Delivery boundary |
|---|---|---|
| Pixel Feature, Flux, Liquid, Particle | BL-030/035/036/042: open-source, tool or experiment spotlight; UI-071 + original art and metadata | Semantic cards static first; one opt-in effect per Lab demo |
| Recap, Deploy Streak, Growth Stream | BL-019/072: weekly digest and actual repository activity | Typed data with source/date/units and missing values; static graph + exact text/table |
| Contact Card | BL-043/044: Network/About contact | Real contact links in semantic markup; optional copy feedback |
| Search Modal, Liquid Tabs, Sidebar, Blur Accordion | BL-002/021/037/038/039: discovery, navigation and guides | Native route/anchors/disclosure; enhance global search only with necessary JS |
| Pixel Scroll, Pixel Blast | BL-003/004/014: editorial art direction | Static original graphics sufficient; extra effect on opt-in showcase |
| Depth Carousel, Ribbon Gallery, Duo Flip, Project Index | BL-015/031/033/034/042: selected work and Lab | Linked project index and scroll-snap first; shader/curve only optional Lab recipe |
| Fuse, Hold to Confirm, Bell Toggle, Toast Stack, Message Composer | BL-042/073/074: real opt-in interactions and future app templates | No new CMS/community feature implied; require real persistence/action and host permissions; no simulated success |

### Reusable template composition beyond the blog

A template is a versioned composition of blocks and components plus layout, slot declarations, sample content schema, responsive/theming rules and framework-specific route scaffold. A block never depends on a specific source API, product domain or router. Provide host adapter interfaces for links, data, actions and authentication; templates must not ship secrets or claim a backend. Preserve Gcompi's current page IDs BL-050–061 and public routes.

Proposed future template families (not a promise to generate them now): editorial magazine/blog and documentation (Astro static-first); product landing, portfolio and resource directory; SaaS dashboard and industrial operations (Nuxt/Vue or Svelte with real metric inputs); account/settings and data-entry flows; commerce catalog and product detail (real data/actions required); mobile app shells and list/detail patterns for chosen Capacitor web frontend. Each can combine approved tokens and original component styles, not one uniform visual layout. A design-system showcase should expose variants, component/graphic/motion/blocks dependencies, theme switches, code, example data and validation status; reusable registry remains independent of Gcompi.

AI generation recipe: require target framework/theme, user intent and actual data contract; resolve only compatible registry entries including required fallback; assemble from existing blocks and use canonical IDs; fill real or explicitly synthetic preview data; check responsive layout, semantics and states; output source and dependency manifest with build/a11y evidence rather than screenshots alone. Test one representative template on each supported target before marking compatibility; Capacitor is tested as a host with native safe areas, orientation, back/keyboard and pause/resume. Do not choose React for public pages, add a runtime without measurement, or attempt deployment. See DESIGN.md §22 for the system-wide proposal.
