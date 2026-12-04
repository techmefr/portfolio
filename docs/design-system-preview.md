# Design system preview

Run npm install and npm run dev; open /design-system. The preview is isolated from the existing global theme and marked noindex (not an access-control mechanism). It does not change existing routes or install dependencies.

Implemented: semantic CSS tokens, system/light/dark preferences, native Astro button/frame components, native form/disclosure/dialog examples, static dot charts and terrain, sticky folder prototype and scroll-snap gallery. The graphic calculation module is independent of Astro.

This is a first implementation, not the full DESIGN.md catalog. Fonts use system fallbacks until licensed IBM Plex assets are self-hosted. the native component catalog, registry, bilingual showcase, additional charts, real ASCII/photo processing, and formal accessibility/visual regression testing remain pending. CSS sticky stacking is a prototype: test focus, anchor positions and varying content lengths before production adoption.

Validation: run npm run build and npx astro check; manually check both themes, keyboard, reduced motion, narrow screens and chart exact values. No automated test result is asserted here.

Implementation backlog: [Components](../COMPONENTS.md), [Graphics](../GRAPHICS.md), [Motion](../MOTION.md), [Blocks](../BLOCKS.md). React is not required by default (DESIGN.md v1.2).
