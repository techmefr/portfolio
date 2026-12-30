# Motion Lab — prototype source-owned

The 23 Motion Brew references in DESIGN.md, COMPONENTS.md, GRAPHICS.md, MOTION.md and BLOCKS.md are inspiration only. No upstream code or imagery was copied. The matrix remains an audit of references, not a feature-completion or upstream-license certification.

## Current implementation

- /design-system/#motion-brew: 23 original, deliberately simplified Astro demos; mock data is labelled, no backend operations or analytics.
- src/lib/design-system/motion-registry.ts: typed inventory, provenance, renderer and current targets. Deterministic bounded SVG geometry.
- src/lib/design-system/motion-demos.ts: framework-neutral DOM enhancement with explicit disposal; no library dependency.
- src/styles/design-system/motion.css: scoped tokens, CSS transitions, scroll-snap, reduced-motion fallback.
- src/components/design-system/motion/: Astro source wrappers. ProjectIndex is reused on the portfolio home using existing featured project data; no client JavaScript.

## Transfer contract

Copy source plus token mapping, not a shared application runtime. For Svelte and Vue/Nuxt, create wrappers that use the same HTML, CSS and TypeScript contracts, attach handlers on mount and call the disposer on destruction. For Capacitor, verify the chosen framework in a real device WebView. Do not mark any adapter supported until tested. No package, CLI, external registry or template publication yet.

## Release gates

- Current prototypes are not visually equivalent to references and must remain distinct. The liquid illustration is decorative, the gallery uses scroll-snap rather than an animated 3D engine, and the hold progress is an active-state indicator.
- Test keyboard, screen reader, touch, reduced motion, narrow screens and unsupported effects in actual browsers. No claim of WCAG certification. Use real project data for shipping blocks; never invent metrics.
- Check browser performance on lower-powered devices. SVG cell count is bounded; prefer CSS patterns for repeated public blocks.
- Add stable component schemas, framework-specific fixtures and a versioned registry only after the CMS priority is resolved. No deployment or package release from this PR.
- Local isolated Astro fixture built and type-checked; two registry tests passed. Full repository CI is required independently.
