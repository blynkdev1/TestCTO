import Link from "next/link";
import { ServicesSection } from "@/components/services-section";

const HERO_STATS = [
  { label: "Product launches", value: "120+" },
  { label: "Campaign lift", value: "3.2x" },
  { label: "Sprint cadence", value: "2 wks" },
] as const;

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-black via-zinc-950 to-black text-white">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 py-16 md:py-24 lg:px-12">
        <section className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.02] px-8 py-12 shadow-[0_30px_140px_rgba(5,5,10,0.55)]">
          <div className="pointer-events-none absolute inset-0">
            <div
              aria-hidden="true"
              className="absolute inset-x-6 top-0 h-64 -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-400/40 via-sky-500/30 to-fuchsia-500/40 blur-[120px]"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 right-6 h-48 w-48 rounded-full bg-gradient-to-br from-sky-500/30 via-transparent to-transparent blur-3xl"
            />
          </div>

          <div className="relative grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.4em] text-white/70">
                Studio &amp; Social Lab
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
                Product design, engineering, and social growth in one squad.
              </h1>
              <p className="text-lg text-white/80">
                We pair web and mobile engineers with strategists who run your social channels like owned media properties—research,
                design, development, launch, and optimize on the same timeline.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5 hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Explore services
                </Link>
                <Link
                  href="#social-features"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Social marketing features
                </Link>
              </div>
            </div>

            <div className="space-y-6 rounded-[32px] border border-white/15 bg-black/50 p-6 backdrop-blur">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/60">Launch model</p>
                <p className="mt-2 text-2xl font-medium text-white">
                  Embedded pods that plan, build, and amplify every release.
                </p>
              </div>
              <dl className="grid gap-4 sm:grid-cols-3">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <dt className="text-xs uppercase tracking-[0.35em] text-white/60">{stat.label}</dt>
                    <dd className="mt-2 text-2xl font-semibold text-white">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <ServicesSection />
      </main>
    </div>
  );
}
