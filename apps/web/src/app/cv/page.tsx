import type { Metadata } from "next";
import Link from "next/link";

import { cv, getCompactCpLines } from "@/data/cv";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { DownloadCvButton } from "@/components/ui/DownloadCvButton";
import { PrintButton } from "@/components/ui/PrintButton";

export const metadata: Metadata = {
  title: "CV",
  description: `Printable single-page ATS-friendly CV for ${cv.name}.`,
  alternates: { canonical: "/cv" },
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[12.5px] font-extrabold uppercase tracking-[0.5px] text-[#0f5c6e] border-b border-[#d1d5db] pb-1 mb-2">
      {children}
    </h2>
  );
}

export default function CvPage() {
  const cpLines = getCompactCpLines();

  return (
    <div className="min-h-screen bg-bg-tertiary/70 dark:bg-bg-primary text-slate-900 py-6 px-4 print:min-h-0 print:bg-white print:p-0">
      {/* Screen-only action bar */}
      <div className="mx-auto max-w-[210mm] mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0f5c6e] px-4 py-2.5 text-white shadow-md print:hidden">
        <div className="text-xs sm:text-sm font-medium">
          Times New Roman &middot; Single-page ATS-friendly A4 (12px / 9pt) &mdash;
          generated live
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

      {/* Single A4 Page Sheet */}
      <div className="mx-auto max-w-[210mm] print:max-w-none">
        <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-mono text-ink-tertiary print:hidden">
          <span>Page 1 of 1</span>
          <span>A4 Portrait &middot; 210 &times; 297 mm</span>
        </div>

        <article
          style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
          className="bg-white border border-slate-200 dark:border-transparent px-7 py-7 sm:px-10 sm:py-9 shadow-xl rounded-lg md:min-h-[297mm] print:min-h-0 print:border-0 print:shadow-none print:rounded-none print:p-0 text-[12px] leading-[1.46] text-[#111827] flex flex-col justify-between print:block"
        >
          <div>
            {/* Header */}
            <header className="border-b-[2px] border-[#0f5c6e] pb-3 mb-3.5">
              <h1 className="text-[24px] font-extrabold uppercase tracking-wide leading-tight">
                {cv.name}
              </h1>
              <p className="text-[#0f5c6e] font-bold text-[12.5px] mt-0.5">
                {cv.tagline}
              </p>
              <div className="mt-1.5 text-[11px] text-[#4b5563] leading-snug space-y-0.5">
                <div className="flex flex-wrap items-center gap-x-1.5">
                  <span>{cv.location}</span>
                  <span className="text-[#d1d5db]">|</span>
                  <a
                    href={`tel:${cv.phone.replace(/\s/g, "")}`}
                    className="hover:underline"
                  >
                    {cv.phone}
                  </a>
                  <span className="text-[#d1d5db]">|</span>
                  <a href={`mailto:${cv.email}`} className="hover:underline">
                    {cv.email}
                  </a>
                  <span className="text-[#d1d5db]">|</span>
                  <a href={`https://${cv.website}`} className="hover:underline">
                    {cv.website}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-1.5">
                  <a href={`https://${cv.github}`} className="hover:underline">
                    {cv.github}
                  </a>
                  <span className="text-[#d1d5db]">|</span>
                  <a href={`https://${cv.linkedin}`} className="hover:underline">
                    {cv.linkedin}
                  </a>
                  <span className="text-[#d1d5db]">|</span>
                  <a href={`https://${cv.codeforces}`} className="hover:underline">
                    Codeforces: rajesh_1920
                  </a>
                  <span className="text-[#d1d5db]">|</span>
                  <a href={`https://${cv.leetcode}`} className="hover:underline">
                    LeetCode
                  </a>
                  <span className="text-[#d1d5db]">|</span>
                  <a href={`https://${cv.codechef}`} className="hover:underline">
                    CodeChef
                  </a>
                </div>
              </div>
            </header>

            {/* Summary */}
            <section className="mt-3.5">
              <SectionHeading>Summary</SectionHeading>
              <p className="text-[12px] text-[#2b3038] text-left sm:text-justify">
                {cv.summary}
              </p>
            </section>

            {/* Education */}
            <section className="mt-4">
              <SectionHeading>Education</SectionHeading>
              <div className="flex flex-wrap justify-between items-baseline gap-x-3 gap-y-0.5">
                <span className="font-bold text-[12px]">
                  {cv.education.degree} &mdash; {cv.education.university}
                </span>
                <span className="text-[11px] text-[#4b5563] font-semibold whitespace-nowrap">
                  {cv.education.semester} &middot; Expected{" "}
                  {cv.education.expectedGraduation} &middot; CGPA: {cv.education.cgpa}
                </span>
              </div>
            </section>

            {/* Technical Skills */}
            <section className="mt-4">
              <SectionHeading>Technical Skills</SectionHeading>
              <dl className="space-y-2 text-[12px]">
                {skillCategories.map((cat) => (
                  <div
                    key={cat.title}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2"
                  >
                    <dt className="sm:w-[134px] shrink-0 font-bold text-[#111827]">
                      {cat.title}:
                    </dt>
                    <dd className="text-[#2b3038]">{cat.skills.join(", ")}</dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Professional Experience */}
            <section className="mt-4">
              <SectionHeading>Professional Experience</SectionHeading>
              <div className="space-y-3.5">
                {cv.professionalExperience.map((job) => (
                  <div key={`${job.role}-${job.company}`} className="break-inside-avoid">
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <span className="font-extrabold text-[12.5px] text-[#111827]">
                        {job.role}
                      </span>
                      <span className="text-[11px] text-[#4b5563] italic">
                        {job.period}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#4b5563] mt-0.5">
                      {job.company} &bull; <i>{job.tech.join(", ")}</i>
                    </p>
                    {(job.demoUrl || job.liveUrl) && (
                      <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-[#4b5563] mt-0.5">
                        {job.demoUrl && (
                          <a
                            href={job.demoUrl}
                            className="text-[#0f5c6e] font-bold hover:underline break-all sm:break-normal"
                          >
                            Live Demo: {job.demoUrl}
                          </a>
                        )}
                        {job.demoUrl && job.liveUrl && (
                          <span className="text-[#d1d5db]">|</span>
                        )}
                        {job.liveUrl && (
                          <a
                            href={job.liveUrl}
                            className="text-[#0f5c6e] font-semibold hover:underline break-all sm:break-normal"
                          >
                            Official Portal: {job.liveUrl}
                          </a>
                        )}
                      </div>
                    )}
                    <ul className="list-disc pl-4 mt-1.5 space-y-1 text-[12px] text-[#2b3038]">
                      {job.description.map((desc) => (
                        <li key={desc}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Competitive Programming & Problem Solving */}
            <section className="mt-4">
              <SectionHeading>
                Competitive Programming &amp; Problem Solving
              </SectionHeading>
              <ul className="list-disc pl-4 space-y-1.5 text-[12px] text-[#2b3038]">
                {cpLines.map((row) => (
                  <li key={row.label}>
                    <strong>{row.label}:</strong> {row.text}
                  </li>
                ))}
              </ul>
            </section>

            {/* Selected Projects */}
            <section className="mt-4">
              <SectionHeading>Selected Projects</SectionHeading>
              <div className="space-y-3">
                {projects.map((project) => (
                  <div key={project.id} className="relative pl-3.5 break-inside-avoid">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[6px] h-1.5 w-1.5 rounded-full bg-[#0f5c6e]"
                    />
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <a
                        href={project.github}
                        className="font-extrabold text-[12.5px] text-[#0f5c6e] hover:underline"
                      >
                        {project.title}
                      </a>
                      <span className="text-[11px] text-[#4b5563] italic">
                        {project.tech.join(", ")}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-[#4b5563] mt-0.5">
                      {project.demo && (
                        <>
                          <a
                            href={project.demo}
                            className="font-bold text-[#0f5c6e] hover:underline break-all sm:break-normal"
                          >
                            Live Demo: {project.demo}
                          </a>
                          <span className="text-[#d1d5db]">|</span>
                        </>
                      )}
                      <a
                        href={project.github}
                        className="hover:underline break-all sm:break-normal"
                      >
                        Source: {project.github.replace(/^https?:\/\//, "")}
                      </a>
                    </div>
                    <p className="text-[12px] text-[#2b3038] leading-snug mt-0.5">
                      {project.cvSummary}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Leadership & Community */}
            <section className="mt-4">
              <SectionHeading>Leadership &amp; Community</SectionHeading>
              <div className="space-y-2.5">
                {cv.leadership.map((lead) => (
                  <div
                    key={`${lead.role}-${lead.organization}-${lead.period}`}
                    className="break-inside-avoid"
                  >
                    <div className="flex flex-wrap justify-between items-baseline gap-2">
                      <span className="font-bold text-[12px]">
                        {lead.role} &mdash; {lead.organization}
                      </span>
                      <span className="text-[11px] text-[#4b5563] italic">
                        {lead.period}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#2b3038] mt-0.5">
                      {lead.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications & Training */}
            <section className="mt-4">
              <SectionHeading>Certifications &amp; Training</SectionHeading>
              <ul className="list-disc pl-4 space-y-1 text-[12px] text-[#2b3038]">
                {cv.certifications.map((cert) => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
