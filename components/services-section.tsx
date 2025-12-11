import type { ComponentType, SVGProps } from "react";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

type ServiceHighlight = {
  label: string;
  detail: string;
};

type ServiceCard = {
  title: string;
  description: string;
  icon: IconComponent;
  highlights: ServiceHighlight[];
  badges: string[];
  border: string;
  glow: string;
};

type SocialFeature = {
  title: string;
  summary: string;
  detail: string;
  badge: string;
  badgeTone: string;
  statLabel: string;
  statValue: string;
  pills: string[];
};

const SERVICE_CARDS = [
  {
    title: "Web Experience Engineering",
    description:
      "Composable marketing sites, editorial hubs, and high-touch microsites powered by performant Next.js stacks.",
    icon: GlobeIcon,
    highlights: [
      {
        label: "Deliverables",
        detail: "Design systems · headless CMS · motion",
      },
      {
        label: "Tooling",
        detail: "Next.js · Sanity · Storyblok",
      },
      {
        label: "Performance",
        detail: "<0.7s LCP budgets",
      },
    ],
    badges: ["Edge-ready", "Accessibility-first"],
    border: "from-teal-400/70 via-sky-500/30 to-blue-500/60",
    glow: "bg-teal-400/25",
  },
  {
    title: "Product & App Development",
    description:
      "Full-stack pods that design, build, and launch mobile + desktop apps with integrated QA and analytics.",
    icon: StackIcon,
    highlights: [
      {
        label: "Stacks",
        detail: "React Native · Expo · SwiftUI",
      },
      {
        label: "Release plan",
        detail: "Bi-weekly increments",
      },
      {
        label: "Security",
        detail: "Auth · compliance · analytics",
      },
    ],
    badges: ["AI-assisted", "QA harnessed"],
    border: "from-indigo-500/70 via-purple-500/30 to-fuchsia-500/60",
    glow: "bg-indigo-500/25",
  },
  {
    title: "Social Launch Systems",
    description:
      "Cross-platform storytelling that pairs creative, paid media, and engineering to turn launches into momentum.",
    icon: PulseIcon,
    highlights: [
      {
        label: "Playbooks",
        detail: "Creators · newsletters · landing loops",
      },
      {
        label: "Signals",
        detail: "Live sentiment + KPI reporting",
      },
      {
        label: "Coverage",
        detail: "TikTok · IG · YouTube · LinkedIn",
      },
    ],
    badges: ["Paid + Organic", "Ops team"],
    border: "from-rose-500/70 via-orange-500/30 to-amber-500/60",
    glow: "bg-rose-500/25",
  },
] satisfies ServiceCard[];

const SOCIAL_FEATURES = [
  {
    title: "Content Calendar OS",
    summary:
      "A 90-day adaptive calendar that aligns launches, influencer moments, and evergreen storytelling in one view.",
    detail:
      "Sequenced swimlanes keep product drops, education, and culture beats staggered while approvals happen asynchronously.",
    badge: "Plan",
    badgeTone: "bg-emerald-500/15 text-emerald-100",
    statLabel: "Lead time",
    statValue: "3 mos",
    pills: ["Idea intake", "Creator briefs", "Auto approvals"],
  },
  {
    title: "Analytics & Listening Dashboard",
    summary:
      "Unified analytics spanning organic + paid with KPI scoreboards, listening streams, and alerting.",
    detail:
      "Pipes real-time metrics from native APIs into a shared cockpit so creative, media, and product can react together.",
    badge: "Intelligence",
    badgeTone: "bg-sky-500/20 text-sky-100",
    statLabel: "Signals tracked",
    statValue: "45+",
    pills: ["Sentiment heatmap", "Share of voice", "Earned vs paid"],
  },
  {
    title: "Paid Growth Orchestration",
    summary:
      "Always-on experimentation for paid social with budget guardrails and creative versioning.",
    detail:
      "Routes briefs to creators, automates asset QA, and syncs learnings back into the calendar and product roadmap.",
    badge: "Performance",
    badgeTone: "bg-fuchsia-500/20 text-fuchsia-100",
    statLabel: "Test cycles",
    statValue: "2 /wk",
    pills: ["Budget guardrails", "ROAS alerts", "Channel mix"],
  },
  {
    title: "Community Management & Care",
    summary:
      "Moderation macros, VIP loops, and escalation paths that keep communities safe and heard.",
    detail:
      "Live inbox routing pairs marketing with CX so feedback informs product decisions within the same sprint.",
    badge: "Care",
    badgeTone: "bg-amber-500/20 text-amber-100",
    statLabel: "Avg response",
    statValue: "<15m",
    pills: ["Moderation macros", "VIP loops", "Playbooks"],
  },
] satisfies SocialFeature[];

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="space-y-14 rounded-[40px] border border-white/10 bg-white/[0.02] px-6 py-12 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.4em] text-teal-200">
          Services
        </p>
        <h2 id="services-heading" className="mt-4 text-3xl font-semibold leading-snug text-white md:text-4xl">
          Web, app, and social teams moving at the same cadence
        </h2>
        <p className="mt-4 text-base text-white/75">
          Every engagement pairs product strategists with engineers and social operators so you can ship digital experiences and
          own the conversation around them.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {SERVICE_CARDS.map((service) => {
          const Icon = service.icon;

          return (
            <article
              key={service.title}
              className={`group relative flex h-full flex-col overflow-hidden rounded-[32px] bg-gradient-to-br ${service.border} p-[1px] transition-transform duration-300 hover:-translate-y-1`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-10 -z-10 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-80 ${service.glow}`}
              />
              <div className="relative flex h-full flex-col rounded-[30px] border border-white/10 bg-black/70 p-8">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                    <p className="mt-2 text-sm text-white/70">{service.description}</p>
                  </div>
                </div>

                <ul className="mt-6 space-y-4 text-sm text-white/80">
                  {service.highlights.map((highlight) => (
                    <li
                      key={`${service.title}-${highlight.label}`}
                      className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-4 last:border-0 last:pb-0"
                    >
                      <span className="text-white/60">{highlight.label}</span>
                      <span className="font-medium text-white">{highlight.detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.badges.map((badge) => (
                    <span
                      key={`${service.title}-${badge}`}
                      className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/70"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section
        id="social-features"
        aria-labelledby="social-features-heading"
        className="rounded-[36px] border border-white/10 bg-black/60 p-6 md:p-10"
      >
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-200">
            Social Media Marketing Features
          </p>
          <h3 id="social-features-heading" className="mt-4 text-3xl font-semibold text-white">
            Dedicated operators for content, analytics, paid growth, and community
          </h3>
          <p className="mt-4 text-base text-white/75">
            We bring the tooling and playbooks so launches get full-funnel support—from calendar planning and reporting to paid
            amplification and community care.
          </p>
        </div>

        <div className="relative mt-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-teal-400/40 via-white/30 to-fuchsia-500/40 md:block"
          />
          <ol role="list" className="space-y-8">
            {SOCIAL_FEATURES.map((feature) => (
              <li key={feature.title} className="relative rounded-[28px] border border-white/10 bg-white/[0.03] p-6 md:pl-12">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-8 hidden h-3 w-3 rounded-full bg-white shadow-[0_0_16px_rgba(94,234,212,0.9)] md:block"
                />
                <article>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${feature.badgeTone}`}>
                      {feature.badge}
                    </span>
                    <h4 className="text-xl font-semibold text-white">{feature.title}</h4>
                  </div>
                  <p className="mt-3 text-base text-white/80">{feature.summary}</p>
                  <p className="mt-2 text-sm text-white/60">{feature.detail}</p>

                  <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                    {feature.pills.map((pill) => (
                      <li
                        key={`${feature.title}-${pill}`}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-white/70"
                      >
                        {pill}
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-5 flex items-center gap-3">
                    <dt className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
                      {feature.statLabel}
                    </dt>
                    <dd className="text-xl font-semibold text-white">{feature.statValue}</dd>
                  </dl>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </section>
  );
}

function GlobeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path
        d="M12 21c4.971 0 9-3.806 9-9s-4.029-9-9-9-9 3.806-9 9 4.029 9 9 9Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M3 12h18" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M12 3c2.5 3 3.75 6 3.75 9s-1.25 6-3.75 9c-2.5-3-3.75-6-3.75-9s1.25-6 3.75-9Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StackIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path
        d="m4 7 8-4 8 4-8 4-8-4Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m4 12 8 4 8-4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m4 17 8 4 8-4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PulseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path
        d="M3 13h3l2-4 4 8 3-6 1 2h5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 5V3M21 9v2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
