# 🎬 Offline Media Converter & Compressor

**Privacy-first, client-side media converter powered by FFmpeg.wasm.** Zero uploads, offline-capable PWA. Persian-first (RTL) with cinematic dark UI.

## Features

| Feature | Description |
|---|---|
| 🔒 **Zero Uploads** | All processing via FFmpeg.wasm in-browser. Files never leave the device. |
| 📦 **Offline PWA** | Installable. WASM binaries cached after first load. Works fully offline. |
| ⚡ **Singleton WASM** | Single shared FFmpeg instance. No dual-load races. |
| 🎯 **60FPS Progress** | Decoupled progress rendering. Full FFmpeg speed without UI jank. |
| 🌑 **Cinematic UI** | Glassmorphism, noise texture, dynamic spotlight, spring animations. |
| 🖱️ **Kinematic Cursor** | SVG cursor with spring physics, context-aware morphing, velocity tilt. |
| 🌐 **RTL Persian** | Vazirmatn typeface, logical CSS properties, Persian numerals. |

### Supported Formats

| Type | Formats |
|---|---|
| Video | MP4, WEBM, MKV |
| Audio | MP3, WAV, OGG, FLAC |
| Image | JPEG, JPG, PNG, WEBP |

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 15 (App Router) + React 19 |
| Media Engine | `@ffmpeg/ffmpeg` + `@ffmpeg/util` (WASM, multi-threaded) |
| Styling | Tailwind CSS v4 + custom CSS layers |
| Animations | `motion/react` (Framer Motion v12) |
| UI | Shadcn UI (customized), `@base-ui/react`, CVA |
| Typography | `next/font/google` — Vazirmatn |
| Scroll | Lenis |
| Testing | Vitest |
| PWA | Custom Service Worker (Cache API) |

## Getting Started

```bash
npm install
npm run test      # Verify baseline
npm run dev       # http://localhost:3000
```

> Requires COOP/COEP headers for SharedArrayBuffer — set automatically in `next.config.ts`.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run test` | Vitest unit tests |
| `npm run lint` | ESLint |

## Project Structure

```
app/                        # Next.js App Router
components/
  media-converter/          # Core: engine + UI (core/, hooks/, views/)
  custom-cursor/            # Kinematic SVG cursor
  cookie-consent/           # GDPR consent module
  ui/                       # Generic UI primitives
public/                     # Service Worker files
.agents/skills/             # AI agent skills (17)
plans/                      # Implementation plan archive
```

## AI Agent Guidelines

1. Read `CLAUDE.md` — behavioral rules and constraints
2. Read `DESIGN.md` — visual design system
3. Use `codebase-memory-mcp` for code discovery
4. Run `npm run test` after modifying core utilities
5. Never upload files or introduce backend dependencies
