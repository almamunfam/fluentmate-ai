"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** The 8 student navigation items from the PRD (Section 10). */
export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/speaking", label: "AI Speaking" },
  { href: "/grammar", label: "Grammar" },
  { href: "/vocabulary", label: "Vocabulary" },
  { href: "/courses", label: "Courses" },
  { href: "/pronunciation", label: "Pronunciation" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
] as const;

/**
 * App shell navigation: sidebar on desktop, bottom bar on mobile.
 * AI Speaking is reachable in one tap from anywhere (top bar button).
 */
export default function AppNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-zinc-200 bg-white p-4 md:flex dark:border-slate-800 dark:bg-[#0b1220]">
        <Link href="/dashboard" className="px-2 py-3 text-lg font-bold text-emerald-600 dark:text-emerald-400">
          FluentMate AI
        </Link>
        <nav aria-label="Main navigation" className="mt-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3 py-2.5 text-base font-medium ${
                  active
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto pt-6">
          <Link
            href="/admin"
            className="block rounded-lg px-3 py-2.5 text-base text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-slate-800"
          >
            Admin area (mock)
          </Link>
        </div>
      </aside>

      {/* The mobile top bar lives in app/(app)/layout.tsx inside the content
          column — as a flex item of the outer row it pushed the content
          off-screen on phones. */}

      {/* Mobile bottom bar */}
      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-10 flex overflow-x-auto border-t border-zinc-200 bg-white md:hidden dark:border-slate-800 dark:bg-[#0b1220]"
      >
        {NAV_ITEMS.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex-1 whitespace-nowrap px-3 py-3 text-center text-sm font-medium ${
                active
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
