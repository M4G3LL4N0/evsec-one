import Link from "next/link";
import { SubpageVisual } from "@/components/SubpageVisual";
import { PageShell } from "@/components/shared/page-shell";

export default function SignUpPage() {
  return (
    <>
      <SubpageVisual variant="default" />
      <PageShell
        title="Registration isn't available yet"
        description="EvSec-One is still a prototype. There is no account creation, stored profile, or active protection service."
      >
        <section className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-gradient-to-b from-slate-950/90 to-slate-900/70 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:p-9" aria-labelledby="registration-status-title">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">No signup form</p>
          <h2 id="registration-status-title" className="mt-3 text-2xl font-semibold text-white">Explore without sharing personal details</h2>
          <p className="mt-3 leading-7 text-white/70">The local sample demo works without a name, email, password, or account. It only filters fictional examples in this page.</p>
          <Link href="/scan" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-5 py-3 font-medium text-black transition hover:opacity-90">Open the sample demo</Link>
          <p className="mt-5 text-sm text-white/55">No authentication or encryption service is connected to this prototype.</p>
        </section>
      </PageShell>
    </>
  );
}
