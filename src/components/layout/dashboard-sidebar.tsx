"use client";

import { Logo } from "../shared/logo";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Dashboard sample", href: "/dashboard", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3" },
  { name: "Sample review", href: "/scan", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" },
  { name: "About the prototype", href: "/about", icon: "M12 8h.01M11 12h1v4h1m6-4a7 7 0 11-14 0 7 7 0 0114 0z" },
  { name: "Plans and status", href: "/pricing", icon: "M12 8c-1.657 0-3 1.12-3 2.5S10.343 13 12 13s3 1.12 3 2.5S13.657 18 12 18m0-10V6m0 2v10m7-6a7 7 0 11-14 0 7 7 0 0114 0z" },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden border-r border-white/10 bg-black/50 backdrop-blur md:flex md:w-64 md:flex-col" aria-label="Prototype navigation">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 px-2 py-1 text-xs">SAMPLE</span>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            className={cn(
              "group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              pathname === item.href
                ? "border border-white/10 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 text-white shadow-md shadow-purple-500/10"
                : "text-white/60 hover:bg-white/5 hover:text-white",
            )}
          >
            <span className={cn("mr-3 flex items-center justify-center rounded-lg p-1.5", pathname === item.href ? "bg-gradient-to-r from-purple-500 to-indigo-500" : "bg-white/5")}>
              <svg className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
            </span>
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="border-t border-white/10 p-4">
        <div className="text-xs uppercase tracking-[0.16em] text-indigo-200">Prototype status</div>
        <p className="mt-2 text-xs leading-5 text-white/60">No accounts, live scans, or monitoring sources are connected.</p>
      </div>
    </aside>
  );
}
