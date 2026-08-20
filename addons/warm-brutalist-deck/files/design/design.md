# Warm Brutalist Deck — design language

Read this before building any UI in this app. It describes a specific look, not
a general-purpose design system. If a request conflicts with something here,
follow the request and tell the user which rule you broke.

## What this look is for

Scroll-as-deck sites: a single page split into full-bleed sections, one idea per
section, meant to be read on a laptop and projected in a room. Think a
hand-made conference talk rather than a dashboard.

Two things define it. The palette is **warm**: kraft paper and cream, never
white and never cool grey. The surfaces are **brutalist**: heavy ink borders and
hard offset shadows with zero blur, never soft elevation.

It is deliberately not a product UI. It is warm, rounded, and slightly playful,
so it reads as a point of view rather than as software.

## Foundations

### Canvas

The page background is kraft paper, `#F1D8B2`, not white. This is the single
most identifying choice in the whole system. Content sits on it as cards in a
lighter cream, `#FFF7DC`.

Never put a white full-page background behind deck content. If a section feels
too busy, add space, not white.

### Type

| Role | Family | Usage |
| --- | --- | --- |
| Body | Nunito | All prose, labels, UI text |
| Display | Baloo 2, falling back to Fredoka | Headings, pills, anything shouty |

Both are rounded. That roundness is doing the work. Do not substitute Inter,
Segoe UI, or a system stack for display type.

Headings are fluid: `clamp(34px, 5vw, 56px)` at weight 700. There is one
heading size, used by `SectionHeader`. Resist inventing an h3 scale; if a
section needs sub-headings it probably needs to be two sections.

Body text is `text-stone-800`; headings are `text-stone-900`. Grey-blue neutrals
fight the warm canvas, so stay in the stone ramp.

### Colour

| Token | Value | Role |
| --- | --- | --- |
| canvas | `#F1D8B2` | Page background |
| panel | `#FFF7DC` | Card background |
| ink | `#1F2937` | Text, borders, shadows |
| accent | `#F38196` | Highlights, one per view |

Blues are available for links and data, but the palette is warm by default.
Introducing a second saturated accent is the fastest way to break the look.

### Surfaces

Cards use a **hard offset shadow with zero blur**:

```
border: 2.5px solid #1F2937;
border-radius: 16px;
box-shadow: 5px 5px 0 0 #1F2937;
```

Chips use the same idea, dialled down: `2px` border, `2px 2px 0` shadow, fully
rounded. Chips read as sitting on a panel; panels read as sitting on the canvas.

Soft blurred shadows are wrong here. If you find yourself typing
`shadow-lg`, use a `Panel` instead.

### Motion

Motion is decorative, never informational: `bob`, `wiggle`, `pop`, `slide`,
`rise`, `fade`, `blink`. Entrance animations are `both`-filled and run once;
ambient ones loop slowly, 3 to 4 seconds.

All of it is disabled under `prefers-reduced-motion`. Because nothing here
carries meaning, that is safe. Keep it that way: do not use animation to
communicate state.

### Emphasis

Inline emphasis is a translucent white wash (`Em`), not bold and not colour.
It survives several uses in one paragraph where bold would not.

## Components

Everything ships in `src/components/deck/`:

- `Section` — full-bleed band, owns its own vertical rhythm, centres a `max-w-5xl` column
- `SectionHeader` — the one heading style
- `Panel` — the bordered cream card
- `Em` — inline highlight
- `Stage` — a labelled step: uppercase pill plus prose
- `surfaces.ts` — raw `panel`, `chip()`, `panelTitle`, `footnote`, colour constants for diagrams

Compose a page by stacking `Section`s. Do not add a layout wrapper that
controls section spacing from outside; sections are self-contained so they can
be reordered freely.

## The escape hatch

When a subtree simulates a real Microsoft product, a screenshot mock or an
embedded demo, the playful theme reads as a mistake. Wrap that subtree in
`.product-root` to swap to Segoe UI on white without touching the rest of the
page:

```tsx
<div className="product-root">
  <FakeFabricChrome />
</div>
```

Use it for product mocks only. It is not a dark mode and not a density toggle.

## Rules

- Kraft canvas, cream panels. Never a white page background.
- Rounded display type. Never a system font stack outside `.product-root`.
- Hard offset shadows, zero blur. Never `shadow-lg`.
- One accent colour per view.
- One heading size. More sections, not more levels.
- Motion never carries meaning.
- Emphasis is a wash, not bold.

## Setup

1. Import the stylesheet once from your app entry, after any Tailwind import
   it replaces:
   ```ts
   import './styles/warm-brutalist.css';
   ```
   The file starts with `@import 'tailwindcss'`, so it can be the only global
   stylesheet. Requires Tailwind v4.
2. Add the font links to `index.html` `<head>` (the exact tags are in a comment
   at the top of `warm-brutalist.css`). Without them the whole look collapses to
   a generic sans.
3. Build pages out of `Section` + `SectionHeader` + `Panel`.
