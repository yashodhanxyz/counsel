# Counsel

**The Order.law Design System**

Counsel is the design system powering Order.law — the operating system for law firms. Built on Radix UI primitives with a custom token system, it provides a foundation of components and patterns designed for legal professionals.

---

## Getting started

```bash
pnpm install
pnpm tokens       # Build design tokens
pnpm storybook    # Launch component explorer
pnpm dev          # Launch dev playground
```

## Stack

- **Radix UI** — headless accessible primitives
- **Tailwind CSS v4** — utility styling
- **Style Dictionary** — token pipeline (JSON → CSS variables)
- **Storybook 8** — component showcase
- **React 19 + TypeScript** — component language
- **Vite** — build tool

## Token architecture

```
src/tokens/src/
├── primitive/     # Raw values (colors, spacing, type scales)
├── semantic/      # Purpose-based aliases (bg-default, text-subtle)
└── component/     # Component-specific tokens (button-primary-bg)
```

Run `pnpm tokens` to compile token JSON → `src/tokens/build/tokens.css`.

## Brand palette

| Token | Hex | Name |
|---|---|---|
| `--color-toast-500` | `#9E7967` | Toast |
| `--color-just-300` | `#EFD0BC` | Just |
| `--color-sand-200` | `#F6F4F3` | Sand |
| `--color-kilimanjaro-900` | `#200C05` | Kilimanjaro |
| `--color-espresso-700` | `#63291E` | Espresso |
| `--color-sienna-500` | `#C97D43` | Sienna |

## Typography

- **Display & headings** — Lora Bold
- **UI, body, labels** — Manrope

---

Built by [Yash](https://github.com/yashodhanxyz) · [Order.law](https://order.law)
