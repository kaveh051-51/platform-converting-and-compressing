# Design System

## Visual Identity

Cinematic **dark mode** with glassmorphism, noise texture, and lighting physics. Every surface has depth — nothing is flat. Inspired by premium camera equipment aesthetics.

| Token | Value |
|---|---|
| Background | `zinc-950` (never pure black) |
| Surface | `white/[0.04]` to `white/20` (semi-transparent) |
| Accents | `white/20` to `white/40` (never pure white) |
| Typography | **Vazirmatn** exclusively via `next/font/google` |
| Direction | `dir="rtl"` — Persian-first |
| Spacing | CSS logical properties only |

## Material System

### Active/Selected
```css
bg-gradient-to-br from-white/20 to-white/5
ring-1 ring-white/20
shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)]
backdrop-blur-2xl
```

### Inactive/Hover
```css
bg-gradient-to-br from-white/[0.02] to-transparent
hover:from-white/[0.08] hover:to-white/[0.02]
hover:ring-white/10
backdrop-blur-xl
```

### Transitions
All state changes: `transition-all duration-200 ease-out`

## Film Grain (Noise Texture)

```tsx
<div
  className="pointer-events-none absolute inset-0 mix-blend-overlay"
  style={{
    opacity: 0.04,
    backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
  }}
/>
```
- Opacity: `0.03`–`0.06` by surface prominence
- Always `mix-blend-overlay`, never `multiply`/`screen`
- Never on text or icon containers

## Interactive Spotlight

Cursor-following radial gradient on high-priority surfaces:
```tsx
const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--pointer-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--pointer-y', `${e.clientY - rect.top}px`);
};
// CSS: radial-gradient(circle 100px at var(--pointer-x) var(--pointer-y), rgba(255,255,255,0.08), transparent 100%)
```
Apply to: converter container, format cards, primary buttons. Not to small utilities.

## Progress Rendering (60FPS)

- Progress bar in **isolated leaf component** (decoupled from converter panel)
- Use `transform`/`opacity` for high-frequency updates (never `width`/`height`)
- Framer Motion springs: high stiffness, moderate damping

```tsx
// ✅ Hardware-accelerated
<motion.div style={{ scaleX: progressFraction, transformOrigin: 'left' }} />
// ❌ Forces layout recalc
<div style={{ width: `${progress}%` }} />
```

## Custom Cursor

| State | Behavior |
|---|---|
| Default | SVG shape, no transform |
| Clickable (`button`, `a`, `[role=button]`) | `scale: 1.1`, slight rotation |
| Text (`p`, `h1-h6`, `span`) | `rotate: 25deg` (pen metaphor) |
| `mousedown` | Bottom edge tilts up (press effect) |

Position: `mousemove` → `useSpring`. Velocity → tilt via `useVelocity`. All via `motion/react` RAF loop (bypasses React state).

Detection: `isTouchDevice()`, `checkClickable(el)`, `checkHoveringText(el)` in `cursor-detection.ts`.

## Typography

| Property | Value |
|---|---|
| Font | Vazirmatn (variable, 100–900) |
| Fallback | `sans-serif` |
| Line height | `leading-relaxed` or `leading-loose` |
| `lang` | `fa` on `<html>` |

Never use: browser defaults, Latin fonts as primary, hard-coded pixel line-heights.

## RTL Rules

| ✅ Do | ❌ Don't |
|---|---|
| `ms-4` (margin-start) | `ml-4` |
| `pe-3` (padding-end) | `pr-3` |
| `text-start` | `text-left` |
| `border-s` | `border-l` |
| `start-0` | `left-0` |

Use `toPersianDigits()` from `core/utils.ts` for user-facing numbers.

## Color Tokens

```
Surface base:    bg-white/[0.03]     Border: border-white/[0.08]
Surface hover:   bg-white/[0.07]     Border hover: border-white/10
Surface active:  bg-white/20         Border active: ring-white/20
Text primary:    text-white           Text secondary: text-white/60
Text muted:      text-white/30        Destructive: text-red-400 / bg-red-500/10
Success:         text-emerald-400 / bg-emerald-500/10
```

## New Component Checklist

1. **Depth** — shadows, inner highlights, glassmorphism?
2. **Reactivity** — hover spotlight, gradient transitions?
3. **Tactility** — noise overlay, blur, spring motion?
4. **Cursor** — custom cursor interaction class correct?
5. **RTL** — logical properties only? Vazirmatn? Persian line heights?
6. **Performance** — no heavy state triggers during active conversions?
7. **Contrast** — `text-white/60` readable on `zinc-950`? (WCAG AA)
