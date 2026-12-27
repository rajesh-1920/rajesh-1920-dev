import { cv } from "@/data/cv";
import { Reveal } from "@/components/ui/Reveal";
import {
  CodeIcon,
  CpuIcon,
  GraduationCapIcon,
  MapPinIcon,
  SparklesIcon,
  TerminalIcon,
  TrophyIcon,
  UsersIcon,
} from "@/components/ui/Icons";

interface PillarCard {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  tag: string;
  tagStyle: string;
  accent: string;
  iconBg: string;
  border: string;
  topLine: string;
  description: string;
}

const pillars: PillarCard[] = [
  {
    icon: CodeIcon,
    title: "Algorithmic Problem Solving",
    tag: "2,500+ Solved",
    tagStyle:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/25",
    accent: "text-accent-primary",
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    border: "hover:border-accent-primary/40",
    topLine: "from-emerald-500/70 via-emerald-400/30 to-transparent",
    description:
      "Sharpened across 100+ rated contests on Codeforces, LeetCode, and CodeChef. Fluent in dynamic programming, graphs, segment trees, and number theory under time constraints.",
  },
  {
    icon: CpuIcon,
    title: "Low-Level & Systems Engineering",
    tag: "x86-64 Kernel",
    tagStyle:
      "bg-sky-500/10 text-sky-700 dark:text-sky-400 ring-1 ring-inset ring-sky-500/25",
    accent: "text-accent-secondary",
    iconBg: "bg-sky-500/10 border-sky-500/20",
    border: "hover:border-accent-secondary/40",
    topLine: "from-sky-500/70 via-cyan-400/30 to-transparent",
    description:
      "Engineered NovaOS, a 64-bit operating system kernel in C and NASM booting via Limine. Hands-on with memory layout, framebuffers, PS/2 drivers, and assembly internals.",
  },
  {
    icon: TerminalIcon,
    title: "Full-Stack & Mobile Delivery",
    tag: "Top Contributor",
    tagStyle:
      "bg-teal-500/10 text-teal-700 dark:text-teal-300 ring-1 ring-inset ring-teal-500/25",
    accent: "text-teal-600 dark:text-emerald-400",
    iconBg: "bg-teal-500/10 border-teal-500/20",
    border: "hover:border-teal-500/40",
    topLine: "from-teal-500/70 via-teal-400/30 to-transparent",
    description:
      "Built production platforms with Next.js 16, React 19, Flutter, and Node.js. Delivered 24-module RBAC systems, SSLCommerz reconciliation, and Chrome MV3 extensions.",
  },
  {
    icon: UsersIcon,
    title: "Leadership & Community",
    tag: "CSE Club AGS",
    tagStyle:
      "bg-violet-500/10 text-violet-700 dark:text-violet-400 ring-1 ring-inset ring-violet-500/25",
    accent: "text-accent-tertiary",
    iconBg: "bg-violet-500/10 border-violet-500/20",
    border: "hover:border-accent-tertiary/40",
    topLine: "from-violet-500/70 via-purple-400/30 to-transparent",
    description:
      "Serving as Assistant General Secretary of CSE Club, PSTU. Organizing university programming contests, leading DSA bootcamps, and mentoring 100+ competitive programmers.",
  },
];

export default function About() {
  const { education, location } = cv;

  const quickFacts = [
    {
      icon: GraduationCapIcon,
      label: "Education",
      value: `PSTU · B.Sc. CSE (${education.semester}, CGPA ${education.cgpa})`,
      iconWrap: "bg-emerald-500/10 border-emerald-500/20 text-accent-primary",
    },
    {
      icon: MapPinIcon,
      label: "Location",
      value: `${location} (Remote / Relocation)`,
      iconWrap: "bg-sky-500/10 border-sky-500/20 text-accent-secondary",
    },
    {
      icon: TrophyIcon,
      label: "ICPC Record",
      value: "3× Asia Dhaka Regionalist (Best 114th)",
      iconWrap: "bg-violet-500/10 border-violet-500/20 text-accent-tertiary",
    },
  ];

  return (
    <section id="about" className="section-padding section-band">
      <div className="container-x">
        <div className="text-left">
          <p className="section-eyebrow">
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>Background &amp; Philosophy</span>
          </p>
          <h2 className="section-title mt-2">About Me</h2>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Narrative & Quick Facts */}
          <Reveal className="lg:col-span-5 h-full">
            <article className="card-glass relative overflow-hidden h-full p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent-primary/70 via-accent-secondary/40 to-transparent"
                aria-hidden="true"
              />

              <div className="space-y-3.5">
                <h3 className="font-display text-lg sm:text-xl font-bold text-ink-primary leading-snug">
                  Hard Problems. Clean Systems.
                </h3>
                <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                  Final-year Computer Science &amp; Engineering undergraduate at
                  Patuakhali Science and Technology University (PSTU). Competitive
                  programming shaped how I think about time complexity, edge cases, and
                  invariant-driven correctness.
                </p>
                <p className="text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                  I bring that same engineering discipline to production Next.js &amp;
                  Flutter products as well as bare-metal x86-64 systems programming.
                </p>
              </div>

              {/* Structured Quick Facts Panel */}
              <dl className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-bg-tertiary/40 overflow-hidden">
                {quickFacts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div key={fact.label} className="flex items-center gap-3 px-4 py-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${fact.iconWrap}`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[10px] font-bold uppercase tracking-wider text-ink-tertiary">
                          {fact.label}
                        </dt>
                        <dd className="text-xs sm:text-sm font-medium text-ink-primary leading-snug">
                          {fact.value}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </article>
          </Reveal>

          {/* Right Column: Core Engineering Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 h-full auto-rows-fr">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 70} className="h-full">
                  <article
                    className={`card-glass group relative overflow-hidden h-full p-5 sm:p-6 flex flex-col justify-between gap-4 hover:-translate-y-0.5 ${item.border}`}
                  >
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.topLine}`}
                      aria-hidden="true"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-transform group-hover:scale-105 ${item.iconBg}`}
                        >
                          <Icon className={`h-4 w-4 ${item.accent}`} />
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${item.tagStyle}`}
                        >
                          {item.tag}
                        </span>
                      </div>

                      <h4 className="font-display text-base font-bold text-ink-primary leading-snug">
                        {item.title}
                      </h4>

                      <p className="mt-2 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
