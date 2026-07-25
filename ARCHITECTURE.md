# Architecture

## What This Is

A **client-side SPA** built on Next.js 15 (App Router) + React 19. All media processing happens in the browser via FFmpeg.wasm WebAssembly. No servers, no uploads, no databases. Installable as an offline-capable PWA.

## Data Flow

```
File Drop → useMediaFile (MIME detection) → Format/Quality Selection
    → useMediaConversion → sanitize filename → ffmpeg.writeFile (MEMFS)
    → buildFFmpegArgs → ffmpeg.exec (Web Worker) → useFFmpegProgress
    → ffmpeg.readFile → Blob → Object URL → User Download
```

## Core Subsystems

### 1. Media Processing (`components/media-converter/`)

| Layer | Files | Responsibility |
|---|---|---|
| **Core** | `core/types.ts`, `core/constants.ts`, `core/utils.ts` | Types (MediaType, FileDetails), format lists, bitrate maps, shared utils |
| **Arg Builders** | `core/utils/ffmpeg-args/` | Pure functions: `buildVideoEncodeArgs`, `buildAudioEncodeArgs`, `buildImageArgs`, `buildFallbackFFmpegArgs` |
| **File Validation** | `core/utils/file-validation.ts` | MIME type mapping, size limits, playability checks |
| **Hooks** | `hooks/` | `use-ffmpeg-context` (singleton), `use-ffmpeg` (loader), `use-ffmpeg-progress` (decoupled), `use-media-conversion` (orchestrator), `use-media-conversion-runner` (executor), `use-media-file` (metadata), `use-media-file-urls` (Object URL lifecycle), `use-hardware-config` |
| **Views** | `views/upload/`, `views/panels/`, `views/editor/` | Upload zone, format/quality selectors, output panel, audio player |
| **Entry** | `index.tsx` | Public API: `<MediaConverter />` |

**Invariants:**
- Single FFmpeg instance app-wide via `useFFmpegContext`
- Filenames sanitized in MEMFS (no shell injection)
- PNG alpha flattened before JPEG encoding
- FFmpeg runs in Web Worker — main thread never blocked
- WASM Object URLs revoked after load

### 2. PWA & Offline (`public/`)

| File | Role |
|---|---|
| `sw.js` | Service Worker entry |
| `sw-constants.js` | Cache name constants (WASM_CACHE, STATIC_CACHE) |
| `sw-handlers.js` | Install/activate/fetch handlers |
| `components/pwa-register.tsx` | SW registration lifecycle |
| `app/offline/page.tsx` | Offline fallback page |
| `app/manifest.ts` | PWA manifest |

FFmpeg WASM binaries cached permanently in Cache Storage after first load.

### 3. UI Primitives (`components/ui/`)

Generic, reusable: `Button` (CVA variants), `Card`/`CardContent`, `Progress`. Styled for cinematic dark mode.

### 4. Custom Cursor (`components/custom-cursor/`)

Kinematic SVG cursor on `pointer: fine` devices. Spring physics via `motion/react`. Context-aware: morphs on clickable elements, tilts on velocity, pen metaphor on text.

### 5. Cookie Consent (`components/cookie-consent/`)

Self-contained GDPR module: `CookieBanner`, `CookieSettingsModal`, `CookieTriggerBtn`, `useCookieConsent`, `cookie-utils.ts`. No third-party analytics.

### 6. Shared Providers

- `components/smooth-scroll-provider.tsx` — Lenis smooth scroll
- `lib/utils.ts` — `cn()` (clsx + tailwind-merge)

## Directory Tree

```
app/                    # Next.js App Router (layout, page, styles, offline)
components/
  media-converter/      # Core feature (core/, hooks/, views/)
  custom-cursor/        # Kinematic cursor (components/, hooks/)
  cookie-consent/       # GDPR module (components/, hooks/, utils/)
  ui/                   # Generic primitives (button, card, progress)
  pwa-register.tsx      # Service Worker registration
  smooth-scroll-provider.tsx
lib/utils.ts            # cn() utility
public/                 # Service Worker files
.agents/skills/         # AI agent skill definitions (17 skills)
plans/                  # Historical implementation plans (018 plans)
```

## Network & Headers

FFmpeg multi-threading requires `SharedArrayBuffer`, which requires:
```http
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```
Applied globally in `next.config.ts`. **Do not remove.**

Only server route: `GET /sw.js` (static asset).

## Testing

| Scope | Location | Tests |
|---|---|---|
| FFmpeg arg builders | `core/utils/ffmpeg-args/*.test.ts` | CLI args per format/quality |
| File validation | `core/utils/file-validation.test.ts` | MIME mapping, size limits |
| Shared utils | `core/utils.test.ts` | formatFileSize, filename sanitization |

`npm run test` — Vitest (Vite-native, fast, browser-compatible).

## Key Dependencies

| Package | Purpose |
|---|---|
| `@ffmpeg/ffmpeg` + `@ffmpeg/util` | Client-side WASM media processing |
| `motion` (Framer Motion v12) | Spring physics, UI transitions |
| `class-variance-authority` | Type-safe component variants |
| `@base-ui/react` | Headless accessible primitives |
| `lenis` | Smooth scroll |
| `clsx` + `tailwind-merge` | Safe Tailwind class composition (`cn()`) |
| `lucide-react` | Icon set |
| `vitest` | Unit testing |
