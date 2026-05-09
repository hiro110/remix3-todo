# Remix3 Todo — Claude Code Guide

This project uses **Remix 3** (`remix@next`, v3.0.0-beta.0).  
Runtime: Node.js 24 via mise. Package manager: pnpm.

## Commands

```sh
pnpm install      # install dependencies
pnpm dev          # start dev server at http://localhost:44100
pnpm start        # start production server
pnpm test         # run tests
pnpm typecheck    # TypeScript check
```

## Remix 3 Framework Reference

@.agents/skills/remix/SKILL.md

### Sub-references (load only what the task needs)

| Task | Reference file |
|------|---------------|
| Routes, controllers, actions | @.agents/skills/remix/references/routing-and-controllers.md |
| Middleware, server setup | @.agents/skills/remix/references/middleware-and-server.md |
| Database, validation, schemas | @.agents/skills/remix/references/data-and-validation.md |
| Auth, sessions, cookies | @.agents/skills/remix/references/auth-and-sessions.md |
| Component model (Handle, state) | @.agents/skills/remix/references/component-model.md |
| Mixins, styling, events | @.agents/skills/remix/references/mixins-styling-events.md |
| Hydration, frames, navigation | @.agents/skills/remix/references/hydration-frames-navigation.md |
| Assets, browser modules | @.agents/skills/remix/references/assets-and-browser-modules.md |
| Testing patterns | @.agents/skills/remix/references/testing-patterns.md |
| Animations | @.agents/skills/remix/references/animate-elements.md |
| Custom mixins | @.agents/skills/remix/references/create-mixins.md |

## Project Layout

```
app/
├── controllers/      # route-owned handlers and page UI
│   ├── home.tsx      # GET / — lists all todos
│   ├── auth.tsx      # GET /auth
│   └── todos/
│       ├── controller.tsx  # POST /todos, /toggle, /delete
│       └── page.tsx        # TodoPage UI component
├── data/
│   ├── schema.ts     # todos table definition (remix/data-table)
│   └── db.ts         # SQLite setup + runMigrations()
├── middleware/
│   └── database.ts   # loadDatabase middleware
├── ui/               # shared cross-route UI primitives
├── assets/           # browser entry point
├── utils/
│   └── render.tsx    # render() helper → HTML Response
├── routes.ts         # route contract (source of truth for URLs)
└── router.ts         # middleware stack + route wiring
db/
└── migrations/       # timestamped migration files
server.ts             # Node.js server entry (runs migrations on start)
```

## Key Conventions

- **Imports**: always `import from 'remix/<subpath>'`, never from `'remix'` directly
- **URLs**: use `routes.<name>.href(params?)` everywhere — never hardcode paths
- **Mutations**: POST → redirect (303) pattern; never respond to POST with direct HTML (except validation errors)
- **Validation**: `s.parseSafe(schema, formData)` at route boundary; re-render with `{ status: 400 }` on failure
- **Database**: `node:sqlite` (Node 24 built-in) via `createSqliteDatabaseAdapter`; access with `(get as Function)(Database)` in handlers
- **FormData**: set by `formData()` middleware; access with `(get as Function)(FormData)` in handlers
- **Migrations**: create in `db/migrations/YYYYMMDDHHmmss_<name>.ts`; they run automatically on server start
- **Components**: Remix Component model — NOT React hooks; each component is `function Foo(handle: Handle<Props>) { return () => <jsx /> }`
- **Styling**: `mix={css({...})}` from `remix/ui` for static styles; `style={{}}` for dynamic values

## Beta Type-System Caveats (Remix 3.0.0-beta.0)

- `minLength(n)` — 1 argument only; no message parameter in beta types
- `(get as Function)(Database)` / `(get as Function)(FormData)` — `Controller<routes, AppContext> satisfies` causes circular-import type errors; use plain objects with `any`-typed handlers instead
- `FormData` context key is the global `FormData` class — NOT an import from `remix/form-data-middleware`
- `parseSafe(schema, value)` — 2-arg form works at runtime; use it

## Environment Notes

- `mise trust` must be run manually after creating/changing `.mise.toml`
- `pnpm approve-builds` is interactive (esbuild); skip in scripts
- Node 24 prints `ExperimentalWarning: SQLite` on startup — expected, not an error
- `remix new <dir> --force` required when target directory is non-empty

## Route Ownership Rules

1. Flat file (`app/controllers/foo.tsx`) for simple leaf routes
2. Controller folder (`app/controllers/foo/controller.tsx`) when a route gains nested routes or multiple actions
3. Route-local UI lives next to its controller, not in `app/ui/`
4. Shared cross-route UI goes in `app/ui/`
5. Never use `app/lib/`, `app/components/`, or other dumping-ground directories
