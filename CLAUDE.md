# Remix3 Todo — Claude Code Guide

## Remix 3 Framework Reference

Remix 3 のパターン・API リファレンスは `.claude/skills/remix/` にあります（`.agents/skills/remix/` へのシムリンク）。

## Beta Type-System Caveats (Remix 3.0.0-beta.0)

- `minLength(n)` — 1 argument only; no message parameter in beta types
- `(get as Function)(Database)` / `(get as Function)(FormData)` — `Controller<routes, AppContext> satisfies` causes circular-import type errors; use plain objects with `any`-typed handlers instead
- `FormData` context key is the global `FormData` class — NOT an import from `remix/form-data-middleware`
- `parseSafe(schema, value)` — 2-arg form works at runtime; use it

## Environment Notes

- `mise trust` must be run manually after creating/changing `.mise.toml`
- `pnpm approve-builds` is interactive (esbuild); skip in scripts
- Node 24 prints `ExperimentalWarning: SQLite` on startup — expected, not an error
