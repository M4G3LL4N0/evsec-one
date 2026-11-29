import Link from "next/link";
import { SubpageVisual } from "@/components/SubpageVisual";
import { PageShell } from "@/components/shared/page-shell";

export default function OnboardingPage() {
  return (
    <>
      <SubpageVisual variant="default" />
      <PageShell
        title="Prototype preview"
        description="No account setup or protection service is running. This page explains the current state and points to the safe local example."
        className="max-w-2xl"
      >
        <section className="rounded-3xl border border-white/10 bg-gradient-to-b from-slate-950/90 to-slate-900/70 p-7 sm:p-9" aria-labelledby="onboarding-status-title">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">Early concept</p>
          <h2 id="onboarding-status-title" className="mt-3 text-2xl font-semibold text-white">Nothing has been activated</h2>
          <p className="mt-3 leading-7 text-white/70">EvSec-One has no account setup, live scan, external monitoring, or connected encryption service. The sample experience uses fictional examples and runs locally in your browser.</p>
          <Link href="/scan" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-5 py-3 font-medium text-black transition hover:opacity-90">Explore the sample</Link>
        </section>
      </PageShell>
    </>
  );
}
