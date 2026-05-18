# MyGradHub — Implementation Instructions

## Stack

- **Frontend & Backend:** Next.js (App Router)
- **Database & Auth & Storage:** Supabase (CLI v2.90.0 already installed and authenticated)
- **Deployment:** Vercel (preview on every push, production on final delivery)

---

## Spec

All requirements are in the `spec/` folder:

- **`spec/prd-v1.md`** — full product requirements; read this first
- **`spec/design-files/`** — high-fidelity design for all 13 pages (JSX components + CSS tokens); implement the UI to match exactly
- **`spec/tests/`** — behavioral test scenarios per feature; use these as acceptance criteria and do not modify them

---

## Rules

1. Follow the PRD for feature scope and requirements.
2. Match the design files exactly — do not invent new styles or layouts.
3. The test files define what "done" means — implement against them, never change them.
4. Mobile-first throughout. The majority of users are on phones.
5. Follow **pragmatic clean architecture** for all backend logic:
   - Backend layers: `domain/` → `application/` → `infrastructure/`
   - Dependencies always point inward — domain has zero knowledge of Next.js or Supabase
   - Use the **repository pattern** per domain entity (e.g. `UserRepository`, `VendorRepository`) as the seam between application and infrastructure
   - Each business operation is its own **use case class** — Server Actions and Route Handlers are thin wiring only
   - Map Supabase types to domain models at the infrastructure boundary — no Supabase types leak into domain or application layers
   - No DI containers — plain constructor injection only
6. **Frontend architecture** (Next.js App Router) — keep it simple, no clean architecture layers:
   - Server Components call use cases directly — no API round-trip needed
   - Client Components are UI only — no business logic inside them
   - Client-side API calls (when needed) are centralized in `lib/api/` — never scattered across components
   - Server state in Client Components managed with **React Query** — caching, loading, error states, and mutations handled uniformly
   - UI state (modals, filters, local toggles) stays in component or context — not in React Query
