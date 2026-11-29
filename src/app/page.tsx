import Link from "next/link";
import { MarketingGraphicsStack } from "@/components/MarketingGraphicsStack";
import { HeroProductPanel } from "@/components/HeroProductPanel";
import { TrustStrip } from "@/components/TrustStrip";
import { HomeHeader } from "@/components/marketing/home-header";
import { siteConfig } from "@/lib/site";

const layers = [
  {
    label: "Concept · Exposure discovery",
    title: "Understand where exposure can happen.",
    body: "The prototype explores how public profiles, people-search listings, and account habits could be organized in one calm view. No external sources are checked today.",
  },
  {
    label: "Concept · Guided actions",
    title: "Make safer next steps easier to see.",
    body: "A future workflow could help people plan and track privacy actions. This prototype does not contact data brokers or submit removal requests.",
  },
  {
    label: "Concept · Personal security",
    title: "Turn security ideas into clear priorities.",
    body: "The design direction is practical guidance for everyday users. There is no live monitoring, identity alerting, or risk scoring in this prototype.",
  },
];

const pillars = [
  {
    eyebrow: "Clarity",
    title: "Clear language, careful claims",
    body: "The prototype uses plain language and marks examples so visitors can tell design direction from working product behavior.",
  },
  {
    eyebrow: "Control",
    title: "Useful actions over alarm",
    body: "The product direction is to make security tasks easier to understand. The current site demonstrates sample actions only; it does not change account or broker data.",
  },
  {
    eyebrow: "Infrastructure",
    title: "A prototype with a focused direction",
    body: "EvSec-One is an early concept for personal digital safety. Live services and connected data sources are not available yet.",
  },
];

const stats = [
  { label: "Project Stage", value: "Early prototype" },
  { label: "Live scanning", value: "Not available" },
  { label: "Connected sources", value: "None" },
  { label: "Accounts or billing", value: "Not connected" },
];

const capabilities = [
  "Example exposure categories",
  "A concept for public-data visibility",
  "Ideas for guided privacy actions",
  "Account-safety learning prompts",
  "Illustrative hardening suggestions",
  "A sample personal-security dashboard",
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <TrustStrip />
        </div>

      <div className="hero-orb left-[-140px] top-[70px] h-[280px] w-[280px] bg-cyan-400/20" />
      <div className="hero-orb right-[-80px] top-[120px] h-[260px] w-[260px] bg-blue-500/20" />
      <div className="hero-orb left-[28%] top-[320px] h-[260px] w-[260px] bg-violet-500/14" />

      <HomeHeader />

      <section className="grid-glow relative pt-16 md:pt-24">
        <div className="shell px-5">
          <div className="panel overflow-hidden rounded-[34px] px-6 py-8 md:px-10 md:py-12">
            <div className="mx-auto max-w-[980px] text-center">
              <div className="mb-5 inline-flex items-center rounded-full badge-chip px-4 py-2 text-xs uppercase tracking-[0.24em] text-white/72">
                Personal Security · Product Prototype
              </div>

              <h1 className="mx-auto max-w-[980px] text-[42px] font-semibold leading-[0.96] tracking-[-0.05em] md:text-[74px]">
                Personal security, made clearer.
                <br />
                <span className="bg-gradient-to-r from-white via-[#9cd5ff] to-[#74f0cf] bg-clip-text text-transparent">
                  A careful concept for everyday digital life.
                </span>
              </h1>

              <p className="mx-auto mt-7 max-w-[860px] text-lg leading-8 text-white/68 md:text-[22px] md:leading-9">
                EvSec-One is an early product prototype exploring how people could understand
                digital exposure and choose practical next steps. Its sample screens use
                fictional data; live scans, monitoring, removals, accounts, and billing are not available.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/scan"
                  className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-gradient-to-r from-[#78b8ff] to-[#74f0cf] px-6 py-3.5 text-base font-semibold text-slate-950 shadow-[0_16px_45px_rgba(116,240,207,0.24)] transition hover:scale-[1.01]"
                >
                  Explore the Sample Demo
                </Link>
                <a
                  href="#platform"
                  className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/12 bg-white/6 px-6 py-3.5 text-base font-medium text-white/90 transition hover:bg-white/10"
                >
                  See Platform
                </a>
              </div>

              <div className="mt-12 grid gap-4 md:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="panel-soft rounded-3xl px-5 py-5 text-left">
                    <div className="text-xs uppercase tracking-[0.18em] text-white/46">
                      {stat.label}
                    </div>
                    <div className="mt-3 text-2xl font-semibold tracking-tight text-white">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="platform" className="pt-8 md:pt-12">
        <div className="shell px-5">
          <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]">
            <div className="panel rounded-[34px] px-6 py-6 md:px-8 md:py-8">
              <div className="text-xs uppercase tracking-[0.24em] text-white/42">
                Product direction · Prototype only
              </div>
              <h2 className="mt-4 max-w-[620px] text-[34px] font-semibold leading-tight tracking-[-0.04em] md:text-[52px]">
                A calmer interface for a high-friction problem.
              </h2>
              <p className="mt-5 max-w-[660px] text-base leading-8 text-white/66 md:text-lg">
                The product direction is a calm, premium interface for a difficult topic.
                The panels here show design concepts, not live protection services or personal results.
              </p>

              <div className="mt-8 space-y-4">
                {layers.map((layer) => (
                  <div key={layer.title} className="panel-soft rounded-[28px] p-5 md:p-6">
                    <div className="text-xs uppercase tracking-[0.18em] text-white/44">
                      {layer.label}
                    </div>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">
                      {layer.title}
                    </h3>
                    <p className="mt-3 max-w-[620px] text-white/64">{layer.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel rounded-[34px] p-4 md:p-6">
              <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(20,32,62,0.96),rgba(9,12,22,0.96))] p-4 md:p-5">
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-white/42">
                      EvSec-One Console
                    </div>
                    <div className="mt-1 text-lg font-semibold">Illustrative Exposure Overview</div>
                  </div>
                  <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-xs text-white/74">
                    Sample interface
                  </div>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="panel-soft rounded-3xl p-5">
                    <div className="text-xs uppercase tracking-[0.16em] text-white/46">
                      Example score · fictional
                    </div>
                    <div className="mt-3 text-6xl font-semibold tracking-[-0.06em]">74</div>
                    <div className="mt-2 text-sm text-white/62">Illustrative sample; not a scan result</div>
                    <div className="mt-5 h-3 rounded-full bg-white/8">
                      <div className="metric-bar h-3 w-[74%] rounded-full" />
                    </div>
                  </div>

                  <div className="panel-soft rounded-3xl p-5">
                    <div className="text-xs uppercase tracking-[0.16em] text-white/46">
                      Example categories · fictional
                    </div>
                    <div className="mt-4 space-y-3">
                      <div>
                        <div className="mb-1 flex items-center justify-between text-sm text-white/72">
                          <span>Data broker visibility</span>
                          <span>High</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-white/8">
                          <div className="metric-bar-warm h-2.5 w-[78%] rounded-full" />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 flex items-center justify-between text-sm text-white/72">
                          <span>Breach residue</span>
                          <span>Medium</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-white/8">
                          <div className="metric-bar h-2.5 w-[48%] rounded-full" />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 flex items-center justify-between text-sm text-white/72">
                          <span>Posture hardening</span>
                          <span>Improving</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-white/8">
                          <div className="metric-bar h-2.5 w-[62%] rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-4">
                  <div className="panel-soft rounded-3xl p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="text-xs uppercase tracking-[0.16em] text-white/46">
                          Priority Queue
                        </div>
                        <div className="mt-2 text-2xl font-semibold tracking-tight">
                          Example next step, shown for illustration.
                        </div>
                      </div>
                      <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1.5 text-xs text-white/74">
                        Guided
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3">
                      <div className="rounded-2xl border border-white/8 bg-black/20 px-4 py-4">
                        <div className="text-sm font-medium text-white">
                          Review public profile details
                        </div>
                        <div className="mt-1 text-sm text-white/58">
                          A sample action idea; this page does not remove data.
                        </div>
                      </div>
                      <div className="rounded-2xl border border-white/8 bg-black/20 px-4 py-4">
                        <div className="text-sm font-medium text-white">
                          Strengthen account recovery
                        </div>
                        <div className="mt-1 text-sm text-white/58">
                          An educational example, not a breach lookup or finding.
                        </div>
                      </div>
                      <div className="rounded-2xl border border-white/8 bg-black/20 px-4 py-4">
                        <div className="text-sm font-medium text-white">
                          Explore privacy settings
                        </div>
                        <div className="mt-1 text-sm text-white/58">
                          Sample guidance only; no account settings are checked or changed.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="layers" className="pt-8 md:pt-12">
        <div className="shell px-5">
          <div className="panel rounded-[34px] px-6 py-8 md:px-8 md:py-10">
            <div className="max-w-[760px]">
              <div className="text-xs uppercase tracking-[0.24em] text-white/42">
                Prototype concepts
              </div>
              <h2 className="mt-4 text-[34px] font-semibold tracking-[-0.04em] md:text-[52px]">
                A product direction, shown as a prototype.
              </h2>
              <p className="mt-5 text-base leading-8 text-white/66 md:text-lg">
                These are areas the project is exploring. They are not active services, data feeds, or guarantees of protection.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {capabilities.map((item, index) => (
                <div
                  key={item}
                  className="panel-soft glow-line rounded-[28px] px-5 py-6"
                >
                  <div className="text-xs uppercase tracking-[0.16em] text-white/42">
                    Concept {index + 1}
                  </div>
                  <div className="mt-3 text-2xl font-semibold tracking-tight text-white">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="pt-8 md:pt-12">
        <div className="shell px-5">
          <div className="grid gap-6 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="panel rounded-[32px] px-6 py-7 md:px-7 md:py-8">
                <div className="text-xs uppercase tracking-[0.2em] text-white/42">
                  {pillar.eyebrow}
                </div>
                <h3 className="mt-4 text-[30px] font-semibold leading-tight tracking-[-0.04em]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-white/64">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-evsec" className="pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="shell px-5">
          <div className="panel rounded-[36px] px-6 py-8 text-center md:px-10 md:py-12">
            <div className="mx-auto max-w-[880px]">
              <div className="text-xs uppercase tracking-[0.24em] text-white/42">
                About this prototype
              </div>
              <h2 className="mt-4 text-[36px] font-semibold leading-tight tracking-[-0.05em] md:text-[58px]">
                Designed around clarity, trust, and practical next steps.
              </h2>
              <p className="mt-6 text-base leading-8 text-white/66 md:text-lg">
                This site is an early concept preview. The sample flow runs locally in your
                browser and does not inspect accounts, search external services, store selections,
                or provide a security assessment.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/scan"
                  className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-gradient-to-r from-[#78b8ff] to-[#74f0cf] px-6 py-3.5 text-base font-semibold text-slate-950 shadow-[0_16px_45px_rgba(116,240,207,0.24)] transition hover:scale-[1.01]"
                >
                  Try the Local Sample
                </Link>
                <a
                  href={`https://${siteConfig.noaerthSubdomain}`}
                  className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/12 bg-white/6 px-6 py-3.5 text-base font-medium text-white/90 transition hover:bg-white/10"
                >
                  Use {siteConfig.noaerthSubdomain}
                </a>
              </div>
            </div>
          </div>

          <footer className="px-1 pt-6 text-sm text-white/46">
            <div className="flex flex-col gap-4 border-t border-white/8 pt-6 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="font-medium text-white/76">EvSec-One</span>
                <span className="ml-2">Personal security, made clearer.</span>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <span>{siteConfig.domain}</span>
                <span>{siteConfig.noaerthSubdomain}</span>
                <span>Built under Noaerth</span>
              </div>
            </div>
          </footer>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6"><HeroProductPanel /></section>
    <MarketingGraphicsStack />
    </main>
  );
}
