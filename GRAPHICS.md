# Graphic catalog — dot matrix and technical illustration

Catalog v0.1 · 2026-12-04

Normative reference: [DESIGN.md](DESIGN.md) v1.3. The catalog is a maintained implementation backlog, not a claim of completed or tested work. IDs are stable; add new IDs rather than recycling them. Status: P = planned; X = prototype (including inline examples); I = implemented source, not validated; V = validated with recorded evidence. Priorities: 1 = foundation/site launch; 2 = expanded library; 3 = optional/experimental. JS: 0 = no client script; N = native API or small isolated script when required; E = exceptional dependency after review. All items require both themes, responsive layout, FR/EN-safe labels, keyboard/touch operation when interactive, reduced-motion behavior where relevant, semantic markup and documented fallback. Do not introduce React by default. See the other catalogs: [Components](COMPONENTS.md), [Graphics](GRAPHICS.md), [Motion](MOTION.md), [Blocks](BLOCKS.md).

Nothing is the reference for graphic expression, not a brand to reproduce. Dots Engine is a research candidate only. All quantitative graphics must retain exact values, units, domains, legends and accessible alternatives. Matrix is the preferred variant only when it preserves meaning. Conventional SVG/HTML remains available. Static SVG and build-time processing first; CSS for repeating patterns; pure TypeScript for geometry; Canvas/WebGL only after measured need.

## Data visualization

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| GR-001 | DotBar: vertical/horizontal/grouped/stacked | Pure TS + static SVG (0) | Zero baseline, exact table, quantization; current simple nonnegative variant only | 1 | I |
| GR-002 | DotLine: single/multi series | SVG markers and line (0) | True time/value coordinates, gaps, no misleading smoothing | 1 | X |
| GR-003 | DotArea: single/stacked | SVG boundary and pattern fill (0) | Correct baseline and stack totals | 2 | X |
| GR-004 | DotScatter / bubble | SVG (0) | Exact coordinates; size encodes area if used | 2 | X |
| GR-005 | DotRadar | SVG (0) | Normalized domains and units explicitly documented | 2 | X |
| GR-006 | DotHeatmap | SVG or HTML grid (0) | Legend, missing vs zero, exact data | 1 | X |
| GR-007 | DotCalendar / activity | HTML/SVG (0) | Real dates, timezone, missing data; no fake activity | 1 | X |
| GR-008 | DotRing / circular progress | Pure TS + SVG (0) | Exact percentage, valid domain; disclose discrete cells | 1 | I |
| GR-009 | DotGauge | SVG (0) | Explicit min/max and thresholds | 2 | P |
| GR-010 | DotProgress / segmented bar | Native progress or SVG (0) | Exact value and accessible label | 1 | P |
| GR-011 | DotDistribution / waffle | SVG (0) | Unit mapping and rounding explicitly stated | 2 | X |
| GR-012 | DotHistogram | SVG (0) | Correct bin boundaries and frequencies | 2 | X |
| GR-013 | DotTimeline | SVG/HTML (0) | Chronological scale, actual dates | 1 | P |
| GR-014 | DotSparkline | SVG (0) | Context and accessible trend; no misleading domain | 2 | X |
| GR-015 | DotDonut / pie | SVG (0) | Shares sum correctly, readable labels, exact table | 2 | P |
| GR-016 | DotTreemap | SVG (0) | Area proportional to values; matrix only if accurate | 3 | P |
| GR-017 | Chart legend / axis / grid / annotation | SVG/HTML (0) | Readable labels, units and non-color cues | 1 | P |
| GR-018 | Interactive chart detail | Native focusable detail or small script (N) | Touch/keyboard equivalent, no hover-only data | 2 | P |

## Illustration, diagrams and patterns

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| GR-020 | DotTerrain / landscape | Deterministic static SVG (0) | Decorative fallback; optimize current point count | 1 | I |
| GR-021 | DotImage / photo matrix | Build-time raster sampling to SVG/image (0) | Original image accessible; alt text; responsive sizes | 1 | P |
| GR-022 | AsciiImage / AsciiHeader | Build-time character mapping (0) | Decorative characters hidden from AT; real text equivalent | 1 | X |
| GR-023 | DitherImage / duotone | Build-time conversion and CSS layers (0) | Preserve essential screenshot detail; original available | 1 | X |
| GR-024 | DotSphere / globe | Static projected geometry (0) | No invented geographic data; live version optional | 2 | X |
| GR-025 | DotWave / waveform | SVG or CSS (0) | If data-driven preserve samples; distinguish decoration | 2 | X |
| GR-026 | DotNetwork / architecture | SVG nodes/links plus HTML text (0) | Preserve topology and direction, readable labels | 1 | X |
| GR-027 | DotFlow / sequence | SVG and ordered steps (0) | Meaningful sequence and relationships | 1 | X |
| GR-028 | DotIcon / pictogram | SVG symbol (0) | Readable silhouette; conventional small control icon fallback | 2 | P |
| GR-029 | DotText / DotNumber | SVG glyph grid or reviewed font (0) | Semantic text equivalent; display only | 2 | X |
| GR-030 | DotGrid / blueprint background | CSS radial gradients (0) | Low contrast behind content; decorative only; preview class | 1 | X |
| GR-031 | DotGradient / halftone | CSS or static SVG (0) | Theme tokens and controlled density | 2 | P |
| GR-032 | Grain / pixel grid / linework | CSS/SVG (0) | No readability or performance degradation | 2 | P |
| GR-033 | Technical figure / annotated screenshot | HTML figure and SVG/CSS (0) | Caption, original image and mobile annotation reflow | 1 | P |
| GR-034 | 3D technical illustration | Pre-rendered image/SVG (0) | Static default; original assets or licensed sources | 2 | P |
| GR-035 | DotLoader / DotSkeleton / indicator | CSS (0) | Actual state, reduced motion, stable layout | 2 | P |
| GR-036 | DotReveal / DotMorph / particles | CSS then native APIs or reviewed Anime.js (0/N/E) | Static fallback; motion catalog integration | 3 | P |

## Engine and renderers

| ID | Item / variants | Preferred implementation | Specific acceptance | Priority | Status |
|---|---|---|---|---|---|
| GR-040 | Matrix core: scales, lattice, coordinates | Pure TypeScript (build-time) | Validate finite inputs, deterministic output; current bar/ring only | 1 | I |
| GR-041 | SVG renderer / reusable paths and patterns | Static Astro/SVG (0) | Theme inheritance, unique IDs, measured DOM size | 1 | X |
| GR-042 | CSS pattern renderer | Portable CSS (0) | Shared pitch/radius tokens; no script | 1 | X |
| GR-043 | Image processing pipeline | Build-time TS or reviewed tooling (0) | Deterministic output, asset provenance, caching | 1 | P |
| GR-044 | Canvas renderer | Optional isolated script (N) | Measured need; accessible HTML equivalent | 3 | P |
| GR-045 | WebGL renderer | Optional isolated experiment (E) | Static fallback, no mandatory runtime, benchmark | 3 | P |
| GR-046 | Framework adapters / registry | Astro first, then HTML/Vue/Svelte as needed | No framework dependency in core; contract tests | 3 | P |
| GR-047 | Dots Engine evaluation | Research only | Review source/API/license/SSR/maintenance/payload before approval | 3 | P |

## Shared contract and tests
Inputs: typed data, units, labels, series, domain, missing policy, source/date; options: density, theme, matrix/conventional, annotations and dimensions. Output: deterministic scene geometry plus a semantic figure and accessible data representation. Separate source data from rounding and visual transformations. Test zero, empty, missing, negative, outlier, very large ranges, long labels, irregular times and multiple series where applicable. Unsupported data must be explicitly rejected or rendered conventionally. Decorative point fields must be deterministic and hidden from assistive technologies.

## Delivery
First improve GR-001, GR-008, GR-040 (tests, scale/rounding disclosures and conventional comparisons), then GR-002/006/007/021/022/026. Add optimized SVG patterns and image pipeline before dynamic renderers. Record performance and asset sizes in the showcase; no fixed universal dot threshold. Current evidence: src/lib/graphics/matrix.ts, DotBar.astro, DotRing.astro, DotTerrain.astro and preview CSS. No validated status claimed.

## v0.3 first batch

Pure geometry.ts implements scales, gap-aware line segments, scatter, heatmap, radar, largest-remainder allocation, histograms, UTC dates and normalized raster/ASCII mapping. Static Astro renderers and GraphicsCatalog demonstrate 19 examples. Prototype status deliberately remains X for partial variants. Raster inputs are synthetic numeric grids, not a decoded photo pipeline. No full font/icon library, dynamic graphics renderer or external Dots Engine dependency. Automated geometry tests cover numeric boundaries and missing data; browser validation remains pending. All new graphics render at build time with no client graphics script.

## Analog Editorial graphic primitives

| ID | Item | Implementation / acceptance | Priority | Status |
|---|---|---|---|---|
| GR-050 | Inset dot display / flip-dot glyphs | Static SVG/CSS lattice; readable equivalent text, deterministic geometry, idle dots decorative | 2 | P |
| GR-051 | Detached corner brackets | CSS pseudo-elements or SVG; four independent corners, scalable stroke, no clipping focus | 1 | P |
| GR-052 | Ceramic shell / recessed instrument | CSS semantic surfaces and subtle inset border; no raster texture required | 2 | P |
| GR-053 | Industrial cover / technical index | Static SVG/CSS cut corners, original marks and edition metadata; readable at mobile sizes | 1 | P |

Reuse existing matrix core and data contracts for charts; decorative wave patterns are not quantitative data. No runtime renderer required for these primitives. Test contrast, zoom, theme and asset size.

## Motion Brew graphic variants (planned; 2026-12-30)

Canonical source/license audit: [COMPONENTS.md](COMPONENTS.md#motion-brew-reference-matrix-2026-12-30). Extend existing IDs, not independent engines per card. All variants P, no new renderer approved.

| Reference family | Existing IDs / reusable graphic | Static/native-first path | Optional live path and gate |
|---|---|---|---|
| Pixel Feature Card + Pixel Blast | GR-031/032/036/044 | Seeded dither lattice, build-time SVG or raster with theme tokens | Shared Canvas 2D engine with pointer ripple, frame lifecycle and reduced-motion still |
| Flux Card | GR-031/036/045 | Static dither/duotone radial CSS or SVG | Isolated WebGL experiment; context lost/no GPU -> static layer; no required shader |
| Particle Card | GR-022/036/044 | Build-time sampling of original SVG silhouette to fixed glyph grid | Bounded particle count, capped DPR, optional pointer spring; sanitize SVG, disallow external refs/scripts, revoke object URLs |
| Liquid Card + Liquid Tabs | GR-008/025/041 | SVG clip/mask with unique IDs, fixed level and semantic value/tab state | Finite CSS/WAAPI wave; optional geometry interpolation only if measured; no permanent bubbles |
| Pixel Scroll | GR-021/023/044 | Two optimized still layers and deterministic mask | Only redraw on changed progress and visibility; no scroll interception |
| Duo Flip + Project Index | GR-021/023/034/045 | Original responsive pictures and CSS opacity/mask | WebGL two-texture transition only in isolated showcase after context-loss and CORS tests |
| Depth Carousel + Ribbon Gallery | GR-033/034 | Responsive media with CSS perspective/scroll snap | Benchmark DOM duplication, layer memory and blur; native list remains available |
| Deploy Streak + Growth Stream + Recap | GR-003/007/017/018/029 | Reuse existing geometry.ts and matrix core: semantic table/text and exact SVG data | Optional focus/tap tooltip and finite reveal; no animation-dependent reading. Real units, source/date, missing vs zero |

Renderer contract: deterministic typed scene input; independent static SVG/CSS output and optional browser adapter; no document/window at module import, explicit init/dispose, no global loop. Clamp input dimensions, density and DPR before allocating buffers; measure p75 frame times, dropped frames, long tasks, memory and compressed deferred JS on representative mobile/desktop (including WebViews); no forced numerical dot cap until benchmarking. Pause on intersection exit, hidden document and app background; cancel animation on teardown, release GPU resources and handle context loss. Disable nonessential live effects under reduced motion and provide user opt-out for continuous visuals. Store provenance for asset and license separately from source. Test deterministic geometry, missing data, theme tokens, unique SVG IDs for multiple instances and SSR. Keep graphics core shareable across frameworks without DOM or app/CMS dependency.
