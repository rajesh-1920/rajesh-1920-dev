import { cv, type CvProfile } from "@/data/cv";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  CheckIcon,
  SparklesIcon,
  UsersIcon,
} from "@/components/ui/Icons";

type LeadershipRole = CvProfile["leadership"][number];

interface OrganizationLeadership {
  organization: string;
  roles: LeadershipRole[];
  isActive: boolean;
  startYear: number | null;
}

/** Group leadership roles by organization while preserving declared order. */
function groupLeadershipByOrg(
  entries: readonly LeadershipRole[],
): OrganizationLeadership[] {
  const groups = new Map<string, LeadershipRole[]>();
  for (const entry of entries) {
    const existing = groups.get(entry.organization);
    if (existing) {
      existing.push(entry);
    } else {
      groups.set(entry.organization, [entry]);
    }
  }
  return Array.from(groups.entries()).map(([organization, roles]) => {
    const years = roles
      .flatMap((r) => r.period.match(/\b(?:19|20)\d{2}\b/g) ?? [])
      .map(Number);
    return {
      organization,
      roles,
      isActive: roles.some((r) => /present/i.test(r.period)),
      startYear: years.length > 0 ? Math.min(...years) : null,
    };
  });
}

export default function Experience() {
  const { professionalExperience, leadership } = cv;
  const leadershipGroups = groupLeadershipByOrg(leadership);

  return (
    <section id="experience" className="section-padding">
      <div className="container-x">
        <div className="text-left">
          <p className="section-eyebrow">
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>Proven Track Record</span>
          </p>
          <h2 className="section-title mt-2">Professional Experience &amp; Leadership</h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Work Experience Column */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="font-display text-lg font-bold text-ink-primary flex items-center gap-2 px-1">
              <BriefcaseIcon className="h-5 w-5 text-accent-primary" />
              <span>Work Experience</span>
            </h3>

            <div className="relative space-y-6 sm:pl-8 sm:before:absolute sm:before:left-[10px] sm:before:top-7 sm:before:bottom-7 sm:before:w-0.5 sm:before:bg-gradient-to-b sm:before:from-accent-primary/60 sm:before:via-border-strong sm:before:to-transparent">
              {professionalExperience.map((job, idx) => (
                <Reveal key={`${job.role}-${job.company}`} delay={idx * 90}>
                  <div className="relative">
                    <span
                      className="hidden sm:flex absolute -left-[27px] top-8 h-3 w-3 rounded-full border-2 border-accent-primary bg-bg-primary transition-colors shadow-sm"
                      aria-hidden="true"
                    />
                    <article className="card-glass group p-6 sm:p-7 hover:border-accent-primary/40">
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 border-b border-border-subtle pb-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-primary/10 border border-accent-primary/20 text-accent-primary">
                              <BriefcaseIcon className="h-4 w-4" />
                            </span>
                            <h4 className="font-display text-lg sm:text-xl font-bold text-ink-primary group-hover:text-accent-primary transition-colors leading-snug">
                              {job.role}
                            </h4>
                          </div>
                          <p className="mt-1.5 text-sm font-semibold text-accent-secondary sm:pl-[42px]">
                            {job.company}
                          </p>
                        </div>
                        <div className="sm:text-right shrink-0">
                          <span className="inline-block whitespace-nowrap rounded-full border border-border-subtle bg-bg-tertiary px-3 py-1 text-xs font-mono font-medium text-ink-tertiary">
                            {job.period}
                          </span>
                        </div>
                      </div>

                      {/* Technologies */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {job.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-border-subtle bg-bg-tertiary px-2.5 py-1 text-xs font-mono text-ink-secondary"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Live & Demo Links */}
                      {(job.demoUrl || job.liveUrl) && (
                        <div className="mt-4 flex flex-wrap items-center gap-2.5">
                          {job.demoUrl && (
                            <a
                              href={job.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-primary !px-3.5 !py-1.5 text-xs"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRightIcon className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {job.liveUrl && (
                            <a
                              href={job.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-outline !px-3.5 !py-1.5 text-xs"
                              title={job.liveStatusNote}
                            >
                              <span>Official Portal</span>
                              <ArrowUpRightIcon className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {job.liveStatusNote && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-700 dark:text-amber-400">
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500 dark:bg-amber-400"
                                aria-hidden="true"
                              />
                              <span>{job.liveStatusNote}</span>
                            </span>
                          )}
                        </div>
                      )}

                      {/* Bullet Points */}
                      <ul className="mt-5 space-y-2.5">
                        {job.description.map((desc) => (
                          <li
                            key={desc}
                            className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed"
                          >
                            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-accent-primary/10 text-accent-primary">
                              <CheckIcon className="h-3 w-3" />
                            </span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Community & Leadership Column */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <h3 className="font-display text-lg font-bold text-ink-primary flex items-center gap-2 px-1">
              <UsersIcon className="h-5 w-5 text-accent-tertiary" />
              <span>Community &amp; Leadership</span>
            </h3>

            <div className="space-y-4">
              {leadershipGroups.map((group, groupIdx) => (
                <Reveal key={group.organization} delay={groupIdx * 90}>
                  <article className="card-glass relative overflow-hidden hover:border-accent-tertiary/40">
                    {/* Top Accent Bar */}
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-violet-500/70 via-emerald-400/50 to-transparent"
                      aria-hidden="true"
                    />

                    {/* Organization Header */}
                    <div className="flex items-center justify-between gap-3 px-5 py-4 sm:px-6 border-b border-border-subtle bg-bg-tertiary/30">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 border border-violet-500/20 text-accent-tertiary">
                          <UsersIcon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-display text-sm sm:text-base font-bold text-ink-primary truncate">
                            {group.organization}
                          </h4>
                          <p className="text-[11px] font-mono text-ink-tertiary">
                            {group.roles.length}{" "}
                            {group.roles.length === 1 ? "Role" : "Roles"}
                            {group.startYear ? ` \u00b7 Since ${group.startYear}` : ""}
                          </p>
                        </div>
                      </div>

                      {group.isActive && (
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/25">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"
                            aria-hidden="true"
                          />
                          <span>Active</span>
                        </span>
                      )}
                    </div>

                    {/* Connected Role Progression Timeline */}
                    <div className="p-5 sm:p-6">
                      <div className="relative pl-5 space-y-6 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-accent-primary/70 before:via-border-strong before:to-transparent">
                        {group.roles.map((lead) => {
                          const isCurrent = /present/i.test(lead.period);
                          return (
                            <div key={`${lead.role}-${lead.period}`} className="relative">
                              <span
                                className={`absolute -left-5 top-1.5 h-2.5 w-2.5 rounded-full border-2 ${
                                  isCurrent
                                    ? "border-accent-primary bg-accent-primary shadow-sm"
                                    : "border-ink-muted bg-bg-secondary"
                                }`}
                                aria-hidden="true"
                              />

                              <div className="space-y-1.5">
                                <span
                                  className={`inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-mono font-medium ${
                                    isCurrent
                                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                      : "border-border-subtle bg-bg-tertiary text-ink-tertiary"
                                  }`}
                                >
                                  {lead.period}
                                </span>

                                <h5 className="font-display text-sm sm:text-base font-bold text-ink-primary leading-snug">
                                  {lead.role}
                                </h5>

                                <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                                  {lead.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Impact Summary Footer */}
                    <dl className="grid grid-cols-2 divide-x divide-border-subtle border-t border-border-subtle bg-bg-tertiary/30">
                      <div className="px-4 py-3">
                        <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-tertiary">
                          Juniors Mentored
                        </dt>
                        <dd className="mt-0.5 font-display text-base font-extrabold text-accent-primary">
                          100+
                        </dd>
                      </div>
                      <div className="px-4 py-3">
                        <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-tertiary">
                          Core Focus
                        </dt>
                        <dd className="mt-0.5 font-display text-sm font-bold text-ink-primary">
                          DSA &amp; Contests
                        </dd>
                      </div>
                    </dl>
                  </article>
                </Reveal>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
