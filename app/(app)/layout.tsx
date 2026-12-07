import type { ReactNode } from "react";
import { Suspense } from "react";
import Link from "next/link";
import AppNav from "@/components/AppNav";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * App shell for the signed-in student screens (Phase 03, mock data only).
 * Sidebar on desktop, bottom bar on mobile; the top bar keeps AI Speaking
 * one tap away on desktop too.
 */
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-[#0b1220]">
      {/* usePathname() in AppNav needs a Suspense boundary for prerendering. */}
      <Suspense fallback={null}>
        <AppNav />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar. It must live inside this column: placed in
            AppNav it became a flex item of the outer row and pushed the
            whole content column off-screen on phones. */}
        <header className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#0b1220]">
          <Link href="/dashboard" className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
            FluentMate AI
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/speaking"
              className="rounded-full bg-emerald-600 px-3 py-2 text-sm font-semibold text-white"
            >
              Speak now
            </Link>
            <ThemeToggle />
          </div>
        </header>
        <header className="hidden items-center justify-between border-b border-zinc-200 bg-white px-6 py-3 md:flex dark:border-slate-800 dark:bg-[#0b1220]">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            FluentMate AI — Phase 03 UI preview (mock data only)
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/speaking"
              className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Speak now
            </Link>
            <ThemeToggle />
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-24 sm:px-6 md:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}
