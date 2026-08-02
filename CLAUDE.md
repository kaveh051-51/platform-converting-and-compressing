# Agent Instructions

## Role

You are a Senior Next.js Developer. This is a **privacy-first, offline-first, client-side** media converter powered by FFmpeg.wasm. No backend, no database, no uploads.

## Code Discovery

This project is indexed by `codebase-memory-mcp`. **Always prefer MCP tools over grep/glob.**

```
MCP Priority:
1. search_graph     → find functions, classes, routes by name
2. trace_path       → follow callers/callees
3. get_code_snippet → read function/class source
4. query_graph      → Cypher for structural patterns
5. get_architecture → high-level overview
```

**Project key:** `C-Users-KAVEH-Desktop-Offline-platform-for-converting-and-compressing-files`

### Fallback to grep only for
- String literals, error messages, config values
- Non-code files (CSS, shell scripts)
- When MCP returns insufficient results

## Hard Constraints

| Rule | Reason |
|---|---|
| **No backend/databases** | Privacy-first mandate. No Prisma, Drizzle, PostgreSQL, or API routes for data. |
| **No SSR for media logic** | All FFmpeg hooks must be `"use client"`. Never run in server components. |
| **No external file uploads** | All processing is client-side via WebAssembly. Zero network transfers. |
| **Keep COOP/COEP headers** | Required for `SharedArrayBuffer` (FFmpeg multi-threading). Never remove from `next.config.ts`. |
| **No third-party analytics** | Cookie consent exists for GDPR only. No tracking scripts. |

## File Conventions

| Convention | Rule |
|---|---|
| **Feature modules** | `components/<feature>/` with `components/`, `hooks/`, `utils/`, `index.tsx` |
| **UI primitives** | `components/ui/` — generic, reusable only (Button, Card, Progress) |
| **Tests** | Colocated: `foo.ts` → `foo.test.ts` next to it |
| **Variants** | CVA (Class Variance Authority) for all component variants |
| **Types** | Strict TypeScript. No `any`. Types in `core/types.ts` per feature module |
| **JSDoc** | Required for complex utilities, hooks, and public APIs |

## Testing

```bash
npm run test     # Vitest — run after modifying core utils, FFmpeg args, or validation
npm run lint     # ESLint
npm run build    # Production build check
```

## FFmpeg Architecture

- **Single instance** via `useFFmpegContext` (`hooks/use-ffmpeg-context.ts`)
- **Never** instantiate `@ffmpeg/ffmpeg` directly in components
- **Progress decoupled** in `use-ffmpeg-progress.ts` — never trigger full-tree re-renders
- **Object URLs revoked** via `URL.revokeObjectURL` after WASM binary loads
- **Filenames sanitized** in MEMFS writes (shell-injection protection)
- **PNG alpha flattened** to solid background before JPEG encoding

## Performance Rules

- **Font:** `next/font/google` for Vazirmatn — eliminates CLS
- **Lazy load:** `next/dynamic` for heavy components (modals, players, loaders)
- **Memoize:** `React.memo` for leaf nodes, `useCallback` for prop handlers
- **CSS hardware-accel:** `transform`/`opacity` for high-frequency updates (progress bars)
- **Never** use `width`/`height` animations during active conversions

## UI/UX Rules

- **Aesthetic:** Cinematic dark mode, glassmorphism, noise texture — see `DESIGN.md`
- **Typography:** Vazirmatn exclusively. No Latin fonts as primary.
- **RTL:** `dir="rtl"` on root. Use logical properties (`ms-`, `me-`, `ps-`, `pe-`) only. No `ml-`, `mr-`, `pl-`, `pr-`.
- **Persian numerals:** Use `toPersianDigits()` from `core/utils.ts` for user-facing numbers.

## Skills

Skills live in `.agents/skills/`. Read the relevant `SKILL.md` before any major task.

| Skill | Use when |
|---|---|
| `code-review-and-quality` | Before merging any change |
| `frontend-ui-engineering` | Building/modifying UI components |
| `frontend-design` | Aesthetic direction, typography |
| `refactor` | Surgical refactors |
| `simplify` | Clean up recently written code |
| `deslop` | Remove AI-generated unnecessary patterns |
| `knip` | Find unused files/deps/exports |
| `ponytail` | Force laziest solution that works |
| `improve` | Senior advisor audit + plan |
| `sentry` | Error monitoring patterns |
| `headroom` | LLM context compression |
