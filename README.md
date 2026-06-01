# renge-boilerplate

**A Next.js starter pre-configured with the Renge design system.**

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&labelColor=20232a)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?style=flat-square&labelColor=0f172a)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square)

---

## What is this?

This is a Next.js starter template with the [Renge design system](https://www.npmjs.com/package/@renge-ui/tailwind) installed and ready to use. Renge is a PHI-based proportional design system — every spacing value follows the Fibonacci sequence, typography scales on the golden ratio, and color is expressed in OKLCH. The underlying math uses base 6 as its structural foundation. Nothing is arbitrary. This boilerplate gives you a working install wired into Tailwind CSS v4, a demo page that puts the token system in action, and a clean starting point for building with it.

---

## Why Renge?

Every dimension in Renge is derived, not chosen. Spacing follows the Fibonacci sequence. Type sizes are φ-scaled steps. Border radii and durations use the same proportional logic. When you use the system, you're not picking numbers — you're applying a ratio. The result is visual rhythm without the guesswork.

Arbitrary numbers are technical debt. Pixel-pushing breaks down the moment a second person touches the code, or a second screen enters the picture. A system grounded in math doesn't drift — the proportions hold whether you're at 375px or 1440px, light mode or dark, small copy or display type.

---

## Quick Start

```bash
git clone https://github.com/your-username/renge-boilerplate.git
cd renge-boilerplate
pnpm install
pnpm dev
```

Works with `npm install` / `npm run dev` and `yarn install` / `yarn dev` too.

---

## Token Reference

All utilities are prefixed with `renge-` and reference CSS variables. Values update automatically when the active profile changes — no rebuild needed.

| Category | Range | Example |
|---|---|---|
| Spacing | `renge-0` → `renge-10` | `p-renge-4`, `gap-renge-3`, `w-renge-8` |
| Font size | `renge-xs` → `renge-4xl` | `text-renge-base`, `text-renge-xl` |
| Line height | `renge-xs` → `renge-4xl` | `leading-renge-base`, `leading-renge-xl` |
| Border radius | `renge-none`, `renge-1` → `renge-5`, `renge-full` | `rounded-renge-2` |
| Duration | `renge-0` → `renge-10` | `duration-renge-3` |
| Easing | `linear`, `ease-in/out`, `spring` | `ease-renge-spring` |
| Background | `bg`, `bg-subtle`, `bg-muted`, `bg-inverse` | `bg-renge-bg` |
| Foreground | `fg`, `fg-subtle`, `fg-muted`, `fg-inverse` | `text-renge-fg` |
| Border | `border`, `border-subtle`, `border-focus` | `border-renge-border` |
| Accent | `accent`, `accent-hover`, `accent-subtle` | `bg-renge-accent` |
| States | `success`, `warning`, `danger`, `info` | `text-renge-danger` |

For the full token reference and color profile definitions, see the [`@renge-ui/tokens`](https://www.npmjs.com/package/@renge-ui/tokens) package.

---

## Customization

To apply your brand while keeping the proportional system intact, override the `--renge-*` CSS custom properties in your global stylesheet:

```css
/* app/globals.css */
@import "tailwindcss";
@plugin "@renge-ui/tailwind/plugin";

/* Override the base unit — all Fibonacci spacing scales from here */
:root {
  --renge-space-unit: 18px;
}

/* Override individual color tokens for the active profile */
[data-profile="ocean"] {
  --renge-color-accent: oklch(60% 0.2 250);
  --renge-color-accent-hover: oklch(65% 0.2 250);
}
```

Switch color profiles at runtime — no rebuild required:

```ts
document.documentElement.setAttribute('data-profile', 'earth');
document.documentElement.setAttribute('data-mode', 'dark');
```

Available profiles: `ocean`, `earth`, `twilight`, `fire`, `void`, `leaf`.

---

## Stack

- **Next.js 16** — App Router, Turbopack by default
- **React 19** — with React Compiler enabled
- **Tailwind CSS 4** — via `@tailwindcss/postcss`
- **@renge-ui/tailwind** — Renge design system plugin
- **TypeScript 5**
- **oxlint** — fast linting (`pnpm lint` / `pnpm lint:fix`)
- **oxfmt** — fast formatting (`pnpm fmt` / `pnpm fmt:check`)
- **SVGR** — import SVGs as React components

---

## Want More?

This boilerplate is a starting point. A full integrated product — **Harmonia + Renge** — is in development. It brings the complete proportional design system together with tooling, documentation, and a component library built from the same mathematical foundation.

More at [your-portfolio.com](https://your-portfolio.com).

---

## Credits

Built by [Vanessa Martin](https://your-portfolio.com) — [GitHub](https://github.com/your-username)

Free and open source. Use it, fork it, build on it.
