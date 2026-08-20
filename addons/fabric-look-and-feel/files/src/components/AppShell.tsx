import type { ReactNode } from 'react';

interface NavItem {
  label: string;
  href: string;
  current?: boolean;
}

interface AppShellProps {
  /** Page title, rendered as the single h1 for the view. */
  title: string;
  /** Optional short line under the title. */
  subtitle?: string;
  /** Right-aligned page actions, typically buttons. */
  actions?: ReactNode;
  /** Omit or pass fewer than four items to render without a sidebar. */
  nav?: NavItem[];
  /** Right side of the app header, typically user identity and sign out. */
  headerSlot?: ReactNode;
  children: ReactNode;
}

/**
 * Standard frame for a Fabric-embedded app.
 *
 * Renders a quiet app header, an optional sidebar, and a capped content
 * column. Intentionally does not render global navigation — the Fabric
 * workspace shell above the app already provides it.
 */
export function AppShell({
  title,
  subtitle,
  actions,
  nav,
  headerSlot,
  children,
}: AppShellProps) {
  const showSidebar = Boolean(nav && nav.length >= 4);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="flex h-16 items-center justify-between px-6">
          <span className="text-base font-semibold text-slate-900">
            {title}
          </span>
          {headerSlot}
        </div>
      </header>

      <div className="flex">
        {showSidebar && (
          <nav
            aria-label="Sections"
            className="hidden w-[220px] flex-shrink-0 border-r border-slate-200 bg-slate-50/60 lg:block"
          >
            <ul className="space-y-1 p-4">
              {nav?.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                      item.current
                        ? 'bg-blue-50 font-medium text-blue-700'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-[1200px] px-6 py-8 md:px-12">
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  {title}
                </h1>
                {subtitle && (
                  <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                )}
              </div>
              {actions && <div className="flex gap-2">{actions}</div>}
            </div>

            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
