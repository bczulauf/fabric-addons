---
name: fabric-app-conventions
description: Conventions for editing this Fabric App - structure, verification gates, styling rules, and deploy safety. Load before making any code change in this repository.
---

# Fabric App conventions

Load this before editing. It encodes the decisions already made in this project
so you do not relitigate them per task.

## Where code goes

| Change | Where it belongs |
|---|---|
| New screen | `src/pages/<Name>Page.tsx` plus a route in `src/App.tsx` |
| Reused UI | `src/components/` |
| Data fetching | A hook in `src/hooks/`, never inline in a page |
| External calls | A service in `src/services/` |
| Entity or schema change | `rayfin/data/`, exported from `schema.ts` |

Pages compose; they do not fetch, transform, and render all at once. If a page
component exceeds roughly 150 lines, extract.

## Verification gate

Nothing is done until these pass from the app directory:

```bash
npm run build
npm run lint
npm test
```

Fix warnings you introduced. Pre-existing warnings in `src/components/ui/` are
generated code and are left alone.

## Styling

- Tailwind utilities only. No inline `style` objects, no CSS modules.
- Read colour, spacing, and type from the design tokens. No raw hex values.
- Follow `design/design.md` where it exists. It outranks improvisation.
- Every data view ships loading, empty, and error states in the same change as
  the happy path.

## Accessibility floor

- Icon-only controls carry an `aria-label`.
- Keyboard reachable, with a visible focus state.
- Meaningful images carry alt text, decorative ones carry `alt=""`.
- Do not convey state through colour alone.

## Adding a dependency

Prefer what is installed. Before adding a package, check whether the primitives
in `src/components/ui/` or an existing utility already cover it. If you do add
one, say so explicitly in your summary — a new dependency is a decision, not an
implementation detail.

## Deploy safety

`rayfin up` creates real cloud resources in a Fabric workspace. Do not run it
speculatively, as a way to test a change, or because it seemed like the natural
next step. Build locally and stop. Deployment is a human decision.

Note that `npm run dev` in a Rayfin scaffold frequently runs `rayfin up` before
starting Vite. Read the script rather than assuming `dev` is inert. To iterate
on the UI without deploying, run Vite directly.

## Reporting

When you finish, state what changed, what you ran to verify it, and anything you
deliberately left undone. If you could not verify something, say that plainly
rather than implying success.
