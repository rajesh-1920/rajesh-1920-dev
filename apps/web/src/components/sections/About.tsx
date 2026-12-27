import { cv } from "@/data/cv";
import { Reveal } from "@/components/ui/Reveal";
import {
  CodeIcon,
  CodeforcesIcon,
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
  topics: string[];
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
      "Sharpened across 100+ rated rounds on Codeforces, LeetCode, and CodeChef. Trained to reason rigorously about complexity, edge cases, and optimality under contest time limits.",
    topics: ["Dynamic Programming", "Graphs", "Segment Trees"],
  },
  {
    icon: CpuIcon,
    title: "Systems & Kernel Engineering",
    tag: "x86-64 Kernel",
    tagStyle:
      "bg-sky-500/10 text-sky-700 dark:text-sky-400 ring-1 ring-inset ring-sky-500/25",
    accent: "text-accent-secondary",
    iconBg: "bg-sky-500/10 border-sky-500/20",
    border: "hover:border-accent-secondary/40",
    topLine: "from-sky-500/70 via-cyan-400/30 to-transparent",
    description:
      "Engineered NovaOS, a 64-bit operating system kernel in C and NASM booting via Limine. Hands-on with memory layout, framebuffers, PS/2 drivers, and bare-metal OS internals.",
    topics: ["C / NASM", "Limine", "QEMU"],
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
      "Delivered production web and mobile systems with Next.js 16, React 19, Flutter, and Node.js. Built 24-module RBAC workflows, SSLCommerz payments, and Chrome MV3 extensions.",
    topics: ["Next.js 16", "Flutter", "RBAC"],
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
      "Serving as Assistant General Secretary of CSE Club, PSTU. Organizing inter- and intra-university programming contests, DSA bootcamps, and mentoring 100+ junior peers.",
    topics: ["Contest Setting", "Bootcamps", "100+ Mentored"],
  },
];

export default function About() {
  const { competitiveProgramming, education, location } = cv;
  const totalSolved = `${competitiveProgramming.totalProblems.toLocaleString("en-US")}+`;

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
    {
      icon: CodeforcesIcon,
      label: "Online Judges",
      value: `${totalSolved} Solved · Codeforces Specialist (1416)`,
      iconWrap: "bg-amber-500/10 border-amber-500/20 text-accent-amber",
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

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* Left Column: Narrative & Quick Facts */}
          <Reveal className="lg:col-span-5 h-full">
            <article className="card-glass relative overflow-hidden h-full p-7 sm:p-8 flex flex-col justify-between gap-7">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent-primary/70 via-accent-secondary/40 to-transparent"
                aria-hidden="true"
              />

              <div className="space-y-4">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink-primary leading-snug">
                  Hard Problems. Clean Systems.
                </h3>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Final-year Computer Science &amp; Engineering undergraduate at
                  Patuakhali Science and Technology University (PSTU). Competitive
                  programming shaped how I reason about time complexity, edge cases, and
                  invariant-driven correctness under pressure.
                </p>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  I channel that same algorithmic precision into full-stack Next.js &amp;
                  Flutter products as well as bare-metal x86-64 operating system
                  development.
                </p>
              </div>

              {/* Structured Quick Facts Panel */}
              <dl className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-bg-tertiary/40 overflow-hidden">
                {quickFacts.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div
                      key={fact.label}
                      className="flex items-center gap-3.5 px-4 py-3.5"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${fact.iconWrap}`}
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
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 h-full auto-rows-fr">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 70} className="h-full">
                  <article
                    className={`card-glass group relative overflow-hidden h-full p-6 sm:p-7 flex flex-col justify-between gap-5 hover:-translate-y-0.5 ${item.border}`}
                  >
                    <div
                      className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.topLine}`}
                      aria-hidden="true"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform group-hover:scale-105 ${item.iconBg}`}
                        >
                          <Icon className={`h-5 w-5 ${item.accent}`} />
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold whitespace-nowrap ${item.tagStyle}`}
                        >
                          {item.tag}
                        </span>
                      </div>

                      <h4 className="font-display text-base sm:text-lg font-bold text-ink-primary leading-snug">
                        {item.title}
                      </h4>

                      <p className="mt-2.5 text-sm text-ink-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border-subtle flex flex-wrap gap-1.5">
                      {item.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md border border-border-subtle bg-bg-tertiary/70 px-2.5 py-0.5 text-[11px] font-mono text-ink-tertiary"
                        >
                          {topic}
                        </span>
                      ))}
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
