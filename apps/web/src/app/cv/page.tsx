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
};

export default function CvPage() {
  return (
    <div className="min-h-screen bg-bg-tertiary/70 dark:bg-bg-primary text-slate-900 py-8 px-4 print:bg-white print:p-0">
      {/* Screen-only action bar */}
      <div className="mx-auto max-w-[840px] mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#0f5c6e] px-4 py-2.5 text-white shadow print:hidden">
        <div className="text-xs sm:text-sm font-medium">
          Generated live from portfolio data &mdash; 2-page ATS-friendly A4 format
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

      {/* Printable A4 Sheet */}
      <article className="mx-auto max-w-[840px] bg-white px-8 py-7 sm:px-10 sm:py-8 shadow-xl rounded print:shadow-none print:rounded-none print:max-w-none print:p-0 text-[9.6pt] leading-[1.36] text-[#111827]">
        <header className="border-b-[2.5px] border-[#0f5c6e] pb-2.5 mb-3">
          <h1 className="text-[22pt] font-extrabold uppercase tracking-wide leading-tight">
            {cv.name}
          </h1>
          <p className="text-[#0f5c6e] font-bold text-[10.2pt] mt-0.5">{cv.tagline}</p>
          <div className="mt-1.5 text-[9pt] text-[#4b5563] leading-relaxed">
            <span>{cv.location}</span>
            <span className="mx-1.5 text-[#d1d5db]">|</span>
            <a href={`tel:${cv.phone.replace(/\s/g, "")}`} className="hover:underline">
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

        <section className="mt-3">
          <h2 className="text-[10pt] font-extrabold uppercase tracking-[0.6px] text-[#0f5c6e] border-b border-[#d1d5db] pb-0.5 mb-1.5">
            Summary
          </h2>
          <p className="text-[9.2pt] text-[#2b3038] text-left sm:text-justify">
            {cv.summary}
          </p>
        </section>

        <section className="mt-3">
          <h2 className="text-[10pt] font-extrabold uppercase tracking-[0.6px] text-[#0f5c6e] border-b border-[#d1d5db] pb-0.5 mb-1.5">
            Competitive Programming &amp; Problem Solving
          </h2>
          <ul className="list-disc pl-4 space-y-1 text-[9.1pt] text-[#2b3038]">
            {cv.competitiveProgramming.awards.map((award) => (
              <li key={award}>{award}</li>
            ))}
            {cpStats.map((stat) => (
              <li key={stat.platform}>
                <strong>{stat.platform}</strong> ({stat.badge}, Rating: {stat.rating}):{" "}
                {stat.problems} problems across {stat.contests} contests
                {stat.highlight ? ` — ${stat.highlight}` : ""}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-3">
          <h2 className="text-[10pt] font-extrabold uppercase tracking-[0.6px] text-[#0f5c6e] border-b border-[#d1d5db] pb-0.5 mb-1.5">
            Technical Skills
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-y-1 gap-x-3 text-[9.1pt]">
            {skillCategories.map((cat) => (
              <div key={cat.title} className="contents">
                <dt className="font-bold text-[#111827]">{cat.title}</dt>
                <dd className="text-[#333]">{cat.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-3">
          <h2 className="text-[10pt] font-extrabold uppercase tracking-[0.6px] text-[#0f5c6e] border-b border-[#d1d5db] pb-0.5 mb-1.5">
            Professional Experience
          </h2>
          {cv.professionalExperience.map((job, idx) => (
            <div
              key={`${job.role}-${job.company}`}
              className={`mb-2.5 break-inside-avoid ${idx === 1 ? "print:break-before-page" : ""}`}
            >
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <span className="font-extrabold text-[9.8pt]">{job.role}</span>
                <span className="text-[8.6pt] text-[#4b5563] italic">{job.period}</span>
              </div>
              <p className="text-[8.5pt] text-[#4b5563]">
                {job.company} &bull; <i>{job.tech.join(", ")}</i>
              </p>
              <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[9pt] text-[#2b3038]">
                {job.description.map((desc) => (
                  <li key={desc}>{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-3">
          <h2 className="text-[10pt] font-extrabold uppercase tracking-[0.6px] text-[#0f5c6e] border-b border-[#d1d5db] pb-0.5 mb-1.5">
            Selected Projects
          </h2>
          {projects.map((project) => (
            <div key={project.id} className="mb-2 break-inside-avoid">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <a
                  href={project.github}
                  className="font-extrabold text-[9.6pt] text-[#0f5c6e] hover:underline"
                >
                  {project.title}
                </a>
                <span className="text-[8.4pt] text-[#4b5563] italic">
                  {project.tech.join(", ")}
                </span>
              </div>
              <p className="text-[8.8pt] text-[#2b3038] mt-0.5">{project.description}</p>
            </div>
          ))}
        </section>

        <section className="mt-3">
          <h2 className="text-[10pt] font-extrabold uppercase tracking-[0.6px] text-[#0f5c6e] border-b border-[#d1d5db] pb-0.5 mb-1.5">
            Education
          </h2>
          <div className="flex justify-between items-baseline gap-2">
            <span className="font-bold text-[9.4pt]">{cv.education.degree}</span>
            <span className="text-[8.7pt] text-[#4b5563]">
              Expected {cv.education.expectedGraduation}
            </span>
          </div>
          <div className="flex justify-between items-baseline gap-2 text-[9pt] text-[#333]">
            <span>
              {cv.education.university} &mdash; {cv.education.semester}
            </span>
            <span className="text-[#4b5563]">CGPA: {cv.education.cgpa}</span>
          </div>
        </section>

        <section className="mt-3">
          <h2 className="text-[10pt] font-extrabold uppercase tracking-[0.6px] text-[#0f5c6e] border-b border-[#d1d5db] pb-0.5 mb-1.5">
            Leadership &amp; Community
          </h2>
          {cv.leadership.map((lead) => (
            <div key={lead.role} className="mb-1.5">
              <div className="flex justify-between items-baseline gap-2">
                <span className="font-bold text-[9.3pt]">
                  {lead.role} &mdash; {lead.organization}
                </span>
                <span className="text-[8.6pt] text-[#4b5563]">{lead.period}</span>
              </div>
              <p className="text-[8.9pt] text-[#2b3038]">{lead.description}</p>
            </div>
          ))}
        </section>

        <section className="mt-3">
          <h2 className="text-[10pt] font-extrabold uppercase tracking-[0.6px] text-[#0f5c6e] border-b border-[#d1d5db] pb-0.5 mb-1.5">
            Certifications &amp; Training
          </h2>
          <ul className="list-disc pl-4 space-y-0.5 text-[9pt] text-[#2b3038]">
            {cv.certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
