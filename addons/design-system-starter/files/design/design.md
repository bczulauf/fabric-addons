# Design brief

Read this before building or changing any screen in this app. It exists so that
screens built weeks apart still look like the same product.

## Point of view

Dense, quiet, and legible. This is a tool people use for work, not a landing
page. When in doubt, remove decoration rather than add it.

- Content leads. Chrome recedes.
- One accent colour per screen. If everything is emphasized, nothing is.
- Whitespace is the primary grouping mechanism, not borders.

## Tokens

All values come from `src/styles/tokens.css`. Never hard-code a hex value, a
pixel radius, or a font size in a component. If you need a value that does not
exist, add it to the token file first and explain why in your summary.

## Spacing

A 4px base scale: `4, 8, 12, 16, 24, 32, 48, 64`. Nothing in between.

- Inside a card: `24`
- Between related elements: `12`
- Between sections: `48`
- Page gutter: `24` on mobile, `48` from `md` up

## Type

| Role | Size | Weight |
|---|---|---|
| Page title | `--text-3xl` | 700 |
| Section heading | `--text-xl` | 600 |
| Body | `--text-base` | 400 |
| Secondary / meta | `--text-sm` | 400, muted colour |

One page title per screen. Never skip a level to get a size you like.

## Colour

- Surfaces are neutral. Colour is reserved for state and the single accent.
- Destructive actions are the only place red appears.
- Do not use colour alone to convey meaning — pair it with a label or icon.

## Components

- Radius: `--radius-md` for controls, `--radius-lg` for cards.
- Shadows only on surfaces that float above the page (menus, dialogs). Cards in
  the page flow use a border, not a shadow.
- Every interactive element needs a visible focus state. Do not remove outlines.

## Empty, loading, and error states

Every view that loads data needs all three, and they are part of the work, not a
follow-up:

- **Loading:** skeletons shaped like the content, not a spinner.
- **Empty:** say what would be here and how to get one.
- **Error:** say what failed in plain language and what to do next.

## Accessibility floor

- Text contrast at least 4.5:1.
- Every control reachable and operable by keyboard.
- Icon-only buttons carry an `aria-label`.
- Images that convey meaning carry alt text; decorative ones carry `alt=""`.
