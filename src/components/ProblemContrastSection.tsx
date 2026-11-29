"use client";
export function ProblemContrastSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-2xl font-semibold text-white">A concept for clearer security workflows</h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-400">The comparison below describes a product direction, not an available service or measured result.</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-red-500/20 bg-red-950/20 p-6">
          <p className="text-xs uppercase text-red-300">Common workflow challenge</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-400"><li>Scattered tools</li><li>Limited audit context</li><li>Slow handoffs</li></ul>
        </div>
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-6">
          <p className="text-xs uppercase text-emerald-300">Future concept — not shipped</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-300"><li>Structured intake</li><li>Clear outputs</li><li>Visible next steps</li></ul>
        </div>
      </div>
    </section>
  );
}
