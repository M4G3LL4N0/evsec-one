import Link from "next/link";
import { SubpageVisual } from "@/components/SubpageVisual";
import { PageShell } from "@/components/shared/page-shell";

export default function SignInPage() {
  return (
    <>
      <SubpageVisual variant="default" />
      <PageShell
        title="Accounts aren't available yet"
        description="EvSec-One is an early prototype. Sign-in and account services have not been connected."
      >
        <section className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-gradient-to-b from-slate-950/90 to-slate-900/70 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:p-9" aria-labelledby="account-status-title">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">Prototype status</p>
          <h2 id="account-status-title" className="mt-3 text-2xl font-semibold text-white">No credentials are needed</h2>
          <p className="mt-3 leading-7 text-white/70">This prototype does not have user accounts, authentication, or a private dashboard. Do not enter a password on this site.</p>
          <Link href="/scan" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-2xl bg-white px-5 py-3 font-medium text-black transition hover:opacity-90">Try the local sample</Link>
          <p className="mt-5 text-sm text-white/55">The dashboard linked from the sample contains fictional example data.</p>
        </section>
      </PageShell>
    </>
  );
}
