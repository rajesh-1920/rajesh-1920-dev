import type { Metadata } from "next";
import Link from "next/link";

import { cpStats } from "@/data/cpStats";
import { cv } from "@/data/cv";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import { PrintButton } from "@/components/ui/PrintButton";

export const metadata: Metadata = {
  title: "CV",
  description: `Printable 2-page ATS-friendly CV for ${cv.name}.`,
  alternates: { canonical: "/cv" },
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[10pt] font-extrabold uppercase tracking-[0.6px] text-[#0f5c6e] border-b border-[#d1d5db] pb-0.5 mb-2">
      {children}
    </h2>
  );
}

export default function CvPage() {
  const firstJob = cv.professionalExperience[0];
  const remainingJobs = cv.professionalExperience.slice(1);

  return (
    <div className="min-h-screen bg-bg-tertiary/70 dark:bg-bg-primary text-slate-900 py-8 px-4 print:min-h-0 print:bg-white print:p-0">
      {/* Screen-only action bar */}
      <div className="mx-auto max-w-[210mm] mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0f5c6e] px-4 py-2.5 text-white shadow-md print:hidden">
        <div className="text-xs sm:text-sm font-medium">
          2-page ATS-friendly A4 format &mdash; generated live from portfolio data
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-white/25 transition-colors"
          >
            &larr; Portfolio
          </Link>
          <PrintButton />
          <DownloadCvButton
            label="Download Latest PDF"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#0f5c6e] hover:bg-slate-100 transition-colors"
            iconClassName="h-3.5 w-3.5 text-[#0f5c6e]"
          />
        </div>
      </div>

      {/* Multi-page A4 Sheets */}
      <div className="mx-auto max-w-[210mm] space-y-8 print:max-w-none print:space-y-0">
        {/* ==================== PAGE 1 ==================== */}
        <div>
          <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-mono text-ink-tertiary print:hidden">
            <span>Page 1 of 2</span>
            <span>A4 Portrait &middot; 210 &times; 297 mm</span>
          </div>

          <article className="cv-page-break flex flex-col justify-between print:block bg-white border border-slate-200 dark:border-transparent px-7 py-7 sm:px-11 sm:py-9 shadow-xl rounded-lg md:min-h-[297mm] print:min-h-0 print:border-0 print:shadow-none print:rounded-none print:p-0 text-[9.5pt] leading-[1.38] text-[#111827]">
            <div>
              {/* Header */}
              <header className="border-b-[2.5px] border-[#0f5c6e] pb-3 mb-4">
                <h1 className="text-[22pt] font-extrabold uppercase tracking-wide leading-tight">
                  {cv.name}
                </h1>
                <p className="text-[#0f5c6e] font-bold text-[10pt] mt-0.5">
                  {cv.tagline}
                </p>
                <div className="mt-1.5 text-[8.8pt] text-[#4b5563] leading-relaxed">
                  <span>{cv.location}</span>
                  <span className="mx-1.5 text-[#d1d5db]">|</span>
                  <a
                    href={`tel:${cv.phone.replace(/\s/g, "")}`}
                    className="hover:underline"
                  >
                    {cv.phone}
                  </a>
                  <span className="mx-1.5 text-[#d1d5db]">|</span>
                  <a href={`mailto:${cv.email}`} className="hover:underline">
                    {cv.email}
                  </a>
                  <br />
                  <a href={`https://${cv.github}`} className="hover:underline">
                    {cv.github}
                  </a>
                  <span className="mx-1.5 text-[#d1d5db]">|</span>
                  <a href={`https://${cv.website}`} className="hover:underline">
                    {cv.website}
                  </a>
                  <span className="mx-1.5 text-[#d1d5db]">|</span>
                  <a href={`https://${cv.linkedin}`} className="hover:underline">
                    {cv.linkedin}
                  </a>
                  <br />
                  <a href={`https://${cv.codeforces}`} className="hover:underline">
                    Codeforces: rajesh_1920
                  </a>
                  <span className="mx-1.5 text-[#d1d5db]">|</span>
                  <a href={`https://${cv.leetcode}`} className="hover:underline">
                    LeetCode: rajesh_1920
                  </a>
                  <span className="mx-1.5 text-[#d1d5db]">|</span>
                  <a href={`https://${cv.codechef}`} className="hover:underline">
                    CodeChef: rajesh_1920
                  </a>
                </div>
              </header>

              {/* Summary */}
              <section className="mt-4">
                <SectionHeading>Summary</SectionHeading>
                <p className="text-[9.1pt] text-[#2b3038] text-left sm:text-justify">
                  {cv.summary}
                </p>
              </section>

              {/* Competitive Programming */}
              <section className="mt-4">
                <SectionHeading>
                  Competitive Programming &amp; Problem Solving
                </SectionHeading>
                <ul className="list-disc pl-4 space-y-1 text-[9pt] text-[#2b3038]">
                  {cv.competitiveProgramming.awards.map((award) => (
                    <li key={award}>{award}</li>
                  ))}
                  {cpStats.map((stat) => (
                    <li key={stat.platform}>
                      <strong>{stat.platform}</strong> ({stat.badge}, Rating:{" "}
                      {stat.rating}): {stat.problems} problems across {stat.contests}{" "}
                      contests
                      {stat.highlight ? ` — ${stat.highlight}` : ""}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Technical Skills */}
              <section className="mt-4">
                <SectionHeading>Technical Skills</SectionHeading>
                <dl className="grid grid-cols-1 sm:grid-cols-[145px_1fr] gap-y-1.5 gap-x-3 text-[9pt]">
                  {skillCategories.map((cat) => (
                    <div key={cat.title} className="contents">
                      <dt className="font-bold text-[#111827]">{cat.title}</dt>
                      <dd className="text-[#333]">{cat.skills.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* Professional Experience — Primary Role */}
              {firstJob && (
                <section className="mt-4">
                  <SectionHeading>Professional Experience</SectionHeading>
                  <div className="break-inside-avoid">
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <span className="font-extrabold text-[9.7pt]">{firstJob.role}</span>
                      <span className="text-[8.6pt] text-[#4b5563] italic">
                        {firstJob.period}
                      </span>
                    </div>
                    <p className="text-[8.6pt] text-[#4b5563]">
                      {firstJob.company} &bull; <i>{firstJob.tech.join(", ")}</i>
                      {firstJob.demoUrl && (
                        <>
                          {" "}
                          &bull;{" "}
                          <a
                            href={firstJob.demoUrl}
                            className="text-[#0f5c6e] font-semibold hover:underline"
                          >
                            Live Demo
                          </a>
                        </>
                      )}
                      {firstJob.liveUrl && (
                        <>
                          {" "}
                          &bull;{" "}
                          <a
                            href={firstJob.liveUrl}
                            className="text-[#0f5c6e] font-semibold hover:underline"
                          >
                            Official Portal
                          </a>
                        </>
                      )}
                    </p>
                    <ul className="list-disc pl-4 mt-1.5 space-y-0.5 text-[8.9pt] text-[#2b3038]">
                      {firstJob.description.map((desc) => (
                        <li key={desc}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}
            </div>

            {/* Subtle Page 1 Footer */}
            <footer className="mt-6 pt-2 border-t border-[#e5e7eb] flex items-center justify-between text-[8pt] text-[#6b7280]">
              <span>{cv.name} &mdash; Curriculum Vitae</span>
              <span>Page 1 of 2</span>
            </footer>
          </article>
        </div>

        {/* ==================== PAGE 2 ==================== */}
        <div>
          <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-mono text-ink-tertiary print:hidden">
            <span>Page 2 of 2</span>
            <span>A4 Portrait &middot; 210 &times; 297 mm</span>
          </div>

          <article className="flex flex-col justify-between print:block bg-white border border-slate-200 dark:border-transparent px-7 py-7 sm:px-11 sm:py-9 shadow-xl rounded-lg md:min-h-[297mm] print:min-h-0 print:border-0 print:shadow-none print:rounded-none print:p-0 text-[9.5pt] leading-[1.38] text-[#111827]">
            <div>
              {/* Continuation Header */}
              <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#0f5c6e]/50 pb-2 mb-4 text-[8.5pt] text-[#4b5563]">
                <span className="font-bold text-[#0f5c6e] uppercase tracking-wider">
                  {cv.name}
                </span>
                <span>
                  {cv.email} &middot; {cv.website}
                </span>
              </header>

              {/* Professional Experience — Continued */}
              {remainingJobs.length > 0 && (
                <section>
                  <SectionHeading>Professional Experience (Continued)</SectionHeading>
                  <div className="space-y-3">
                    {remainingJobs.map((job) => (
                      <div
                        key={`${job.role}-${job.company}`}
                        className="break-inside-avoid"
                      >
                        <div className="flex flex-wrap justify-between items-baseline gap-2">
                          <span className="font-extrabold text-[9.7pt]">{job.role}</span>
                          <span className="text-[8.6pt] text-[#4b5563] italic">
                            {job.period}
                          </span>
                        </div>
                        <p className="text-[8.6pt] text-[#4b5563]">
                          {job.company} &bull; <i>{job.tech.join(", ")}</i>
                        </p>
                        <ul className="list-disc pl-4 mt-1.5 space-y-0.5 text-[8.9pt] text-[#2b3038]">
                          {job.description.map((desc) => (
                            <li key={desc}>{desc}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Selected Projects */}
              <section className="mt-5">
                <SectionHeading>Selected Projects</SectionHeading>
                <div className="space-y-3">
                  {projects.map((project) => (
                    <div key={project.id} className="break-inside-avoid">
                      <div className="flex flex-wrap justify-between items-baseline gap-2">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <a
                            href={project.github}
                            className="font-extrabold text-[9.5pt] text-[#0f5c6e] hover:underline"
                          >
                            {project.title}
                          </a>
                          {project.demo && (
                            <a
                              href={project.demo}
                              className="text-[8.3pt] font-semibold text-[#059669] hover:underline"
                            >
                              &bull; Live Demo
                            </a>
                          )}
                        </div>
                        <span className="text-[8.3pt] text-[#4b5563] italic">
                          {project.tech.join(", ")}
                        </span>
                      </div>
                      <p className="text-[8.9pt] text-[#2b3038] mt-0.5">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section className="mt-5">
                <SectionHeading>Education</SectionHeading>
                <div className="flex flex-wrap justify-between items-baseline gap-2">
                  <span className="font-bold text-[9.5pt]">{cv.education.degree}</span>
                  <span className="text-[8.7pt] text-[#4b5563]">
                    Expected {cv.education.expectedGraduation}
                  </span>
                </div>
                <div className="flex flex-wrap justify-between items-baseline gap-2 text-[9pt] text-[#333] mt-0.5">
                  <span>
                    {cv.education.university} &mdash; {cv.education.semester}
                  </span>
                  <span className="text-[#4b5563] font-semibold">
                    CGPA: {cv.education.cgpa}
                  </span>
                </div>
              </section>

              {/* Leadership & Community */}
              <section className="mt-5">
                <SectionHeading>Leadership &amp; Community</SectionHeading>
                <div className="space-y-2.5">
                  {cv.leadership.map((lead) => (
                    <div
                      key={`${lead.role}-${lead.organization}-${lead.period}`}
                      className="break-inside-avoid"
                    >
                      <div className="flex flex-wrap justify-between items-baseline gap-2">
                        <span className="font-bold text-[9.3pt]">
                          {lead.role} &mdash; {lead.organization}
                        </span>
                        <span className="text-[8.6pt] text-[#4b5563]">{lead.period}</span>
                      </div>
                      <p className="text-[8.9pt] text-[#2b3038] mt-0.5">
                        {lead.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Certifications & Training */}
              <section className="mt-5">
                <SectionHeading>Certifications &amp; Training</SectionHeading>
                <ul className="list-disc pl-4 space-y-1 text-[9pt] text-[#2b3038]">
                  {cv.certifications.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Subtle Page 2 Footer */}
            <footer className="mt-6 pt-2 border-t border-[#e5e7eb] flex items-center justify-between text-[8pt] text-[#6b7280]">
              <span>{cv.name} &mdash; Curriculum Vitae</span>
              <span>Page 2 of 2</span>
            </footer>
          </article>
        </div>
      </div>
    </div>
  );
}
