import { cv } from "@/data/cv";
import { Reveal } from "@/components/ui/Reveal";
import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  CheckIcon,
  GraduationCapIcon,
  SparklesIcon,
} from "@/components/ui/Icons";

export default function Experience() {
  const { professionalExperience, leadership } = cv;

  return (
    <section id="experience" className="section-padding">
      <div className="container-x">
        <div className="text-center">
          <p className="section-eyebrow">
            <SparklesIcon className="h-3.5 w-3.5" />
            <span>Proven Track Record</span>
          </p>
          <h2 className="section-title mt-2">Professional Experience &amp; Leadership</h2>
          <p className="section-subtitle">
            Hands-on engineering across scaled production systems, browser extensions, and
            university technical leadership.
          </p>
        </div>

        <div className="mt-14 max-w-4xl mx-auto space-y-8">
          {/* Work Experience Items */}
          <div className="relative space-y-6 sm:pl-8 sm:before:absolute sm:before:left-[11px] sm:before:top-6 sm:before:bottom-6 sm:before:w-px sm:before:bg-gradient-to-b sm:before:from-accent-primary/60 sm:before:via-border-strong sm:before:to-transparent">
            {professionalExperience.map((job, idx) => (
              <Reveal key={`${job.role}-${job.company}`} delay={idx * 90}>
                <article className="card-glass relative p-6 sm:p-7 hover:border-accent-primary/40 group">
                  <span
                    className="hidden sm:flex absolute -left-[27px] top-8 h-3 w-3 rounded-full border-2 border-accent-primary bg-bg-primary group-hover:bg-accent-primary transition-colors shadow-sm"
                    aria-hidden="true"
                  />
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 border-b border-border-subtle pb-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-primary/10 border border-accent-primary/20 text-accent-primary">
                          <BriefcaseIcon className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-ink-primary group-hover:text-accent-primary transition-colors">
                          {job.role}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-accent-secondary sm:pl-[42px]">
                        {job.company}
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0">
                      <span className="inline-block rounded-full border border-border-subtle bg-bg-tertiary px-3 py-1 text-xs font-mono font-medium text-ink-tertiary">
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
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
                          <span>{job.liveStatusNote}</span>
                        </span>
                      )}
                    </div>
                  )}

                  {/* Bullet Points */}
                  <ul className="mt-5 space-y-2.5">
                    {job.description.map((desc, idx) => (
                      <li
                        key={idx}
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
              </Reveal>
            ))}
          </div>

          {/* Leadership Section */}
          <div className="pt-6">
            <h3 className="font-display text-xl font-bold text-ink-primary mb-4 flex items-center gap-2">
              <GraduationCapIcon className="h-5 w-5 text-accent-primary" />
              <span>Community &amp; Club Leadership</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {leadership.map((lead, idx) => (
                <Reveal key={`${lead.role}-${lead.organization}`} delay={idx * 90}>
                  <div className="card-glass h-full p-6 flex flex-col justify-between hover:border-accent-tertiary/40 hover:-translate-y-0.5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 border border-violet-500/20 text-accent-tertiary mt-0.5">
                            <GraduationCapIcon className="h-4 w-4" />
                          </span>
                          <div>
                            <h4 className="font-display text-base font-bold text-ink-primary">
                              {lead.role}
                            </h4>
                            <p className="text-xs font-semibold text-accent-tertiary mt-0.5">
                              {lead.organization}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-border-subtle bg-bg-tertiary px-2.5 py-0.5 text-[11px] font-mono text-ink-tertiary">
                          {lead.period}
                        </span>
                      </div>
                      <p className="mt-3 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {lead.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
