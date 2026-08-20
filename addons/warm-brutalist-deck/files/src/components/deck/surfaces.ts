/**
 * Warm Brutalist Deck — neo-brutalist surface primitives.
 *
 * Inline styles rather than Tailwind classes because these values are the
 * point: a 2.5px ink border and a hard 5px offset shadow with zero blur.
 * Expressing that as utility classes hides the one thing you must not drift on.
 */

import type { CSSProperties } from 'react';

export const INK = '#1F2937';
export const PANEL_BG = '#FFF7DC';
export const CANVAS = '#F1D8B2';
export const MUTED = 'rgba(31, 41, 55, 0.6)';
export const ACCENT = '#F38196';

/** The workhorse surface. Everything that holds content sits on one of these. */
export const panel: CSSProperties = {
  backgroundColor: PANEL_BG,
  border: `2.5px solid ${INK}`,
  borderRadius: 16,
  boxShadow: `5px 5px 0 0 ${INK}`,
  padding: '18px 18px 14px',
};

export const panelTitle: CSSProperties = {
  fontFamily: 'var(--font-display, inherit)',
  fontWeight: 800,
  fontSize: 18,
  color: INK,
  marginBottom: 14,
};

export const footnote: CSSProperties = {
  fontSize: 12,
  color: MUTED,
  marginTop: 12,
  lineHeight: 1.45,
};

/**
 * A pill for labels, tags, and legend entries. Shadow is deliberately smaller
 * than a panel's so chips read as sitting on top of the surface, not beside it.
 */
export function chip(bg: string, ink: string = INK): CSSProperties {
  return {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '5px 11px',
    borderRadius: 999,
    backgroundColor: bg,
    color: ink,
    border: `2px solid ${INK}`,
    boxShadow: `2px 2px 0 0 ${INK}`,
    fontSize: 12,
    fontWeight: 700,
    whiteSpace: 'nowrap',
  };
}

/**
 * Press-down affordance for interactive panels. Spread onto a button and pair
 * with `:active` handling, or use the `.press` class if you prefer CSS.
 */
export const pressable: CSSProperties = {
  cursor: 'pointer',
  transition: 'transform 120ms ease, box-shadow 120ms ease',
};

export const pressedShadow = `2px 2px 0 0 ${INK}`;
