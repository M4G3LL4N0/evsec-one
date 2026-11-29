import Link from "next/link";
import { SubpageVisual } from "@/components/SubpageVisual";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <SubpageVisual variant="about" />
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
          About EvSec-One
        </div>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          An early concept for clearer personal security.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-white/70">
          EvSec-One is a product prototype exploring how everyday people could understand
          digital exposure and choose practical next steps. The site currently contains
          illustrative screens and a local sample flow, not connected security services.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 backdrop-blur-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 opacity-10 pointer-events-none" />
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-black/40 to-black/20 p-6 backdrop-blur hover:border-white/20 transition-colors">
            <h2 className="text-xl font-medium">Why we exist</h2>
            <p className="mt-3 text-white/70">
              Personal security can be hard to navigate. The project is exploring a calmer
              way to explain common exposure categories without creating fear or confusion.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-medium">What works today</h2>
            <p className="mt-3 text-white/70">
              The sample review filters fictional examples locally in your browser. It does
              not collect personal details, check external sources, score a real person,
              monitor accounts, or submit removal requests.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-medium">Our principles</h2>
            <p className="mt-3 text-white/70">
              Clarity over jargon. Practical protection over fear. Consumer-friendly
              usability, prototype transparency, and evidence-backed claims.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h2 className="text-xl font-medium">Why now</h2>
            <p className="mt-3 text-white/70">
              The longer-term direction is to make personal security feel modern, simple,
              and actionable. Connected data sources and protection workflows are not available yet.
            </p>
          </div>
        </div>

        <div className="pt-8">
          <Link
            href="/scan"
            className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 font-medium text-black transition hover:opacity-90"
          >
            Explore the Sample Demo
          </Link>
        </div>
      </section>
    </main>
  );
}
