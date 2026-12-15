# Build Log — BurnGauge (Meterline LLM Cost Optimizer)

## Day 1 — 2026-12-15
**Hours worked:** 2
**Shipped today:** Finalized product name (BurnGauge), designed full-stack monorepo architecture (`client`, `server`, `shared`), initialized npm workspaces, configured TypeScript + ESLint + Vitest, and verified base Express health API and React/Vite/Tailwind build.
**Learned:** Separating shared Zod schemas and deterministic cost types into `@optimizer/shared` avoids drift between frontend validation and backend API contracts. Also discovered that Windows Application Control blocks unsigned native `.node` addons (like Rollup's native binary), which we solved cleanly using `@rollup/wasm-node`, pure-JS Tailwind v3, and `@resvg/resvg-wasm`.
**Stuck on:** Briefly hit a broken `@babel/helpers@7.29.20` npm registry tarball and the Windows native `.node` addon block during setup; resolved both via `package.json` overrides. Need to line up 3 real developer/founder customer conversations early in the week for `CUSTOMER_CONVERSATIONS.md`.
**Tomorrow:** Verify live official pricing across all 6 required providers, document `PRICING_SOURCES.md` and `MODEL_TIERS.md`, and build the shared Zod workload schema + deterministic cost engine.
