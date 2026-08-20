/**
 * Warm Brutalist Deck — layout primitives for a scroll-as-deck site.
 *
 * A "deck" site is a single scrolling page split into full-bleed sections,
 * each with one idea and one heading. These are the pieces every section uses.
 */

import type { CSSProperties, ReactNode } from 'react';
import { panel } from './surfaces';

/**
 * The one heading style. Fluid so a section title reads as a title on a phone
 * and as a poster on a projector, which is where these sites usually end up.
 */
export function SectionHeader({ title }: { title: string }) {
  return (
    <div className="text-center mt-6 mb-8">
      <h2
        className="font-display text-stone-900"
        style={{ fontSize: 'clamp(34px, 5vw, 56px)', fontWeight: 700 }}
      >
        {title}
      </h2>
    </div>
  );
}

/**
 * Inline emphasis. A translucent white wash rather than bold or colour, so a
 * sentence can carry several without turning into a ransom note.
 */
export function Em({ children }: { children: ReactNode }) {
  return (
    <span
      className="font-semibold rounded px-1"
      style={{ backgroundColor: 'rgba(255,255,255,0.65)' }}
    >
      {children}
    </span>
  );
}

/** A labelled step in a process list: short uppercase pill, then prose. */
export function Stage({ label, desc }: { label: string; desc: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        className="font-display text-[12px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-stone-800 shrink-0 shadow-sm"
        style={{ border: '1px solid rgba(0,0,0,0.06)' }}
      >
        {label}
      </span>
      <span className="text-stone-800">{desc}</span>
    </li>
  );
}

/**
 * A full-bleed band. Sections own their vertical rhythm so pages compose by
 * stacking them, with no wrapper deciding spacing from the outside.
 */
export function Section({
  id,
  children,
  className = '',
  style,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <section
      id={id}
      className={`w-full px-5 py-14 sm:py-20 ${className}`}
      style={style}
    >
      <div className="mx-auto w-full max-w-5xl">{children}</div>
    </section>
  );
}

/** A content card on the deck canvas. */
export function Panel({
  children,
  className = '',
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={{ ...panel, ...style }}>
      {children}
    </div>
  );
}
