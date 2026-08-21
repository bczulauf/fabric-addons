# AGENTS.md

Context for any agent working in this repository. Read this before editing.

## What this is

A Fabric App built on Rayfin: React + TypeScript on Vite, Tailwind for styling,
Rayfin for auth, data, and static hosting.

## Repo map

| Path | What lives there |
|---|---|
| `src/pages/` | Routed page components, one per route |
| `src/components/` | Shared app components |
| `src/components/ui/` | Generated primitives. Do not hand-edit. |
| `src/hooks/` | React hooks, including auth context |
| `src/services/` | Service layer, singletons via `ServiceContainer` |
| `rayfin/rayfin.yml` | Rayfin configuration |
| `rayfin/data/` | Entity definitions, exported from `schema.ts` |
| `design/` | Design brief. Read before building UI. |

## Before you claim done

Run all three from the app directory. All three must pass:

```bash
npm run build     # tsc -b && vite build
npm run lint      # must report 0 errors
npm test          # vitest
```

A change that has not been built is not finished. Do not report success on the
strength of having written the code.

## Conventions

- TypeScript strict. No `any`, no non-null assertions to silence the compiler.
- Small functional components. If a component needs a comment to explain what
  it renders, split it.
- Import via the `@/` alias, never deep relative paths like `../../..`.
- Services are singletons obtained from `ServiceContainer`, never constructed
  inline in a component.
- Data fetching lives in hooks, not in page components.
- Follow `design/design.md` for anything visual. It outranks your instincts.

## Never do these

- Never commit `dist/`, `node_modules/`, `.env.local`, or
  `rayfin/.deployments.json`.
- Never edit files in `rayfin/.temp/` — they are generated.
- Never put a secret in `public/`. It ships to the browser verbatim, and the
  client-side auth gate does not protect it.
- Never run a deploy (`rayfin up`) unless you were explicitly asked to.

## Auth

Deployed apps use Fabric Entra SSO only. Password auth is a local-dev
convenience and does not work deployed.

Once the app has been deployed once, run local dev **against the deployed
backend** so you exercise real SSO rather than a mock:

```bash
rayfin env --framework vite && vite
```

That refreshes `.env.local` from `rayfin/.deployments.json`. The dev origin must
be listed in `allowedRedirectUris` in `rayfin/rayfin.yml`, and `localhost` and
`127.0.0.1` count as different origins there.

Beware: `npm run dev` is often wired to run `rayfin up` first, which is a real
deploy. Check the script before running it.

The route guard is client-side: it gates the app experience, not raw file
access. Anything that genuinely must be protected belongs behind the data layer
with a role policy.
