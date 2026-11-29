"use client";

import { useState } from "react";
import Link from "next/link";
import { SubpageVisual } from "@/components/SubpageVisual";
import { PageShell } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";

const sampleFindings = [
  {
    id: "profiles",
    label: "Public profile exposure",
    title: "Review public profile details",
    detail: "Example: a public profile may reveal more contact or location detail than intended.",
    priority: "Review",
  },
  {
    id: "brokers",
    label: "Data broker listings",
    title: "Check people-search listings",
    detail: "Example: people-search sites can publish records that are difficult to find in one place.",
    priority: "Explore",
  },
  {
    id: "accounts",
    label: "Account security",
    title: "Strengthen account recovery",
    detail: "Example: unique passwords and multi-factor authentication can reduce account takeover risk.",
    priority: "Harden",
  },
] as const;

type FindingId = (typeof sampleFindings)[number]["id"];

export default function ScanPage() {
  const [selected, setSelected] = useState<FindingId[]>([]);
  const [showResults, setShowResults] = useState(false);

  function toggleFinding(id: FindingId) {
    setShowResults(false);
    setSelected((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const visibleFindings = sampleFindings.filter((finding) => selected.includes(finding.id));

  return (
    <>
      <SubpageVisual variant="default" />
      <PageShell
        title="Explore a sample exposure review"
        description="See how EvSec-One could organize practical next steps. This interactive example runs in your browser and does not inspect real accounts or external services."
      >
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-950/90 to-slate-900/70 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.35)] sm:p-9">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">Interactive product demo</p>
              <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Choose example areas</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">Select topics to see fictional sample findings and suggested actions.</p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full border border-emerald-200/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-medium text-emerald-100">Local example · no account needed</span>
          </div>

          <fieldset className="mt-6">
            <legend className="sr-only">Choose sample review topics</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {sampleFindings.map((finding) => {
                const checked = selected.includes(finding.id);
                return (
                  <label key={finding.id} className={`flex min-h-24 cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${checked ? "border-emerald-200/50 bg-emerald-300/10" : "border-white/10 bg-white/[0.03] hover:border-white/25"}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFinding(finding.id)}
                      className="mt-1 size-4 accent-emerald-300"
                    />
                    <span className="text-sm font-medium leading-5 text-white">{finding.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              type="button"
              onClick={() => setShowResults(true)}
              disabled={selected.length === 0}
              className="min-h-12 bg-gradient-to-r from-purple-500 to-indigo-500 px-6 text-white hover:from-purple-600 hover:to-indigo-600 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Show sample findings
            </Button>
            <p className="text-xs leading-5 text-white/60">Your selections stay in page memory and are not sent or saved by this demo.</p>
          </div>

          <div aria-live="polite" aria-atomic="true" className="mt-6">
            {selected.length === 0 && (
              <p role="status" className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/70">Choose at least one topic to enable the sample findings button.</p>
            )}
            {showResults && visibleFindings.length > 0 && (
              <section aria-labelledby="sample-results-title" className="rounded-2xl border border-white/10 bg-black/20 p-5 sm:p-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">Fictional sample data</p>
                    <h3 id="sample-results-title" className="mt-1 text-xl font-semibold text-white">Example next steps</h3>
                  </div>
                  <span className="text-xs text-white/60">Not a scan or risk assessment</span>
                </div>
                <ul className="mt-4 space-y-3">
                  {visibleFindings.map((finding) => (
                    <li key={finding.id} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-medium text-white">{finding.title}</h4>
                        <span className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-emerald-100">{finding.priority}</span>
                      </div>
                      <p className="mt-2 text-sm leading-6 text-white/70">{finding.detail}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-5 text-white/55">
            This demo asks for no personal details and makes no external lookup. Website hosting may still process ordinary request metadata, such as an IP address, in server logs. The product is a prototype, not a security assessment or professional advice.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link href="/about" className="text-indigo-200 underline decoration-indigo-200/30 underline-offset-4 hover:text-white">About the prototype</Link>
            <Link href="/dashboard" className="text-indigo-200 underline decoration-indigo-200/30 underline-offset-4 hover:text-white">View sample dashboard</Link>
          </div>
        </div>
      </PageShell>
    </>
  );
}
