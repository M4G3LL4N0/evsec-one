"use client";
import Link from "next/link";
export function ConversionCTAVisual() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/20 via-slate-950 to-slate-950 p-8">
        <h2 className="text-2xl font-semibold text-white">Run the demo</h2>
        <p className="mt-2 text-sm text-slate-400">Sample workflow — local review.</p>
        <Link href="/scan" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-200 underline decoration-emerald-200/30 underline-offset-4 hover:bg-emerald-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200">
          Try the local sample →
        </Link>
      </div>
    </section>
  );
}
