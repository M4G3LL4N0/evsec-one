import Link from "next/link";
import { SubpageVisual } from "@/components/SubpageVisual";

const available = [
  "An interactive example review",
  "Fictional sample findings",
  "Local browser-only selections",
  "No account or personal details required",
];

const planned = [
  "Live exposure scans",
  "External data-source checks",
  "Monitoring and removal services",
  "Paid plans or family accounts",
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <SubpageVisual variant="pricing" />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
            Plans · not available yet
          </div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Explore the prototype at no cost.
          </h1>
          <p className="mt-4 text-lg leading-8 text-white/70">
            EvSec-One is an early product concept. There are no subscriptions, payments,
            live scans, or connected protection services. This page lists what you can
            try today and what remains a future direction.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-emerald-200/20 bg-gradient-to-b from-emerald-300/10 to-black/30 p-7 sm:p-9">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-100">Available now</p>
            <h2 className="mt-3 text-3xl font-semibold">Local sample demo</h2>
            <p className="mt-3 max-w-xl leading-7 text-white/70">See how a future exposure review might organize example topics and next steps. All findings are fictional and the demo makes no external lookups.</p>
            <ul className="mt-7 space-y-3 text-sm text-white/80">
              {available.map((item) => <li key={item} className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">{item}</li>)}
            </ul>
            <Link href="/scan" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-5 py-3 font-medium text-black transition hover:opacity-90">Open the sample demo</Link>
          </article>

          <article className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-black/30 p-7 sm:p-9">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-200">Future direction</p>
            <h2 className="mt-3 text-3xl font-semibold">Not connected yet</h2>
            <p className="mt-3 max-w-xl leading-7 text-white/70">These capabilities are product ideas, not services you can buy or activate today.</p>
            <ul className="mt-7 space-y-3 text-sm text-white/70">
              {planned.map((item) => <li key={item} className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">{item}</li>)}
            </ul>
            <p className="mt-8 text-sm leading-6 text-white/55">No payment information is requested anywhere on this site.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
