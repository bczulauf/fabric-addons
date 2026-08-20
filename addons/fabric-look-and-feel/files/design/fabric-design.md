# Fabric look and feel

Conventions for an app that will be viewed inside a Fabric workspace. The goal
is that a user moving from a Fabric item into your app does not feel a seam.

## The frame

Fabric already gives the user chrome: workspace navigation, breadcrumbs, and the
item header. Your app renders *inside* that. So:

- **Do not build a second global navigation bar.** One app-level header is
  enough, and it should be quiet.
- **Do not add a full-page background image or hero.** The workspace shell is
  the visual container.
- **Keep the top 64px light.** A heavy dark bar at the top fights the Fabric
  chrome directly above it.

## Layout

Use `AppShell` for every routed page. It gives you a header, an optional
sidebar, and a max-width content column.

```tsx
<AppShell title="Add-ons" actions={<Button>New</Button>}>
  <YourContent />
</AppShell>
```

- Content column caps at `1200px` and centres.
- Page gutter: `24px` on mobile, `48px` from `md` up.
- Sidebar is `220px` fixed, and collapses below `lg`. If your app has fewer than
  four destinations, skip the sidebar entirely.

## Surfaces

| Surface | Treatment |
|---|---|
| Page background | Sunken neutral (`--color-surface-sunken`) |
| Card in page flow | White, 1px border, no shadow |
| Menu / popover | White, shadow, no border |
| Dialog | White, heavy shadow, dimmed backdrop |

Cards do not nest. If you find yourself putting a bordered card inside a
bordered card, use spacing or a divider instead.

## Density

Fabric users are usually scanning data, not reading prose.

- Table rows: `40px` tall, `12px` horizontal cell padding.
- Prefer a table over a grid of cards once there are more than about a dozen
  items, or whenever the user will compare values across items.
- Truncate long values with an ellipsis and expose the full value on hover.

## States

Match Fabric's tone: factual, short, no exclamation marks.

- **Loading:** skeletons in the shape of the content.
- **Empty:** one line of what belongs here, one action to create it.
- **Error:** what failed and the next step. Never surface a raw stack trace.

## Theming

Fabric supports light and dark. Read colours from tokens rather than hard-coding
them, so the app follows the user's theme instead of pinning itself to light.

## What not to inherit

Fabric's own product surfaces use branded illustration and marketing copy in
places. Those belong to Fabric, not to apps built on it. Keep your app plain.
