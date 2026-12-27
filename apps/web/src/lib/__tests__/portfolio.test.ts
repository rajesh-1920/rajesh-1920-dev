import assert from "node:assert/strict";
import test from "node:test";
import { PDFDocument } from "pdf-lib";

import { activityRecords, filterAndSortActivities } from "@/data/activities";
import {
  contestRecords,
  filterAndSortContests,
  groupContestsByCategory,
  MAX_PREVIEW_PER_CATEGORY,
} from "@/data/contests";
import { cpStats } from "@/data/cpStats";
import { cv, getCompactCpLines } from "@/data/cv";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { skillCategories } from "@/data/skills";
import { buildMailtoHref, escapeHtml, validateContactForm } from "@/lib/contact";
import { generateCvPdf } from "@/lib/cvPdf";

test("escapeHtml neutralizes HTML injection characters", () => {
  assert.equal(
    escapeHtml(`<script>alert("xss" & 'test')</script>`),
    "&lt;script&gt;alert(&quot;xss&quot; &amp; &#39;test&#39;)&lt;/script&gt;",
  );
});

test("validateContactForm enforces bounds and trims valid input", () => {
  const empty = validateContactForm({ name: "   ", email: "", subject: "", message: "" });
  assert.equal(empty.ok, false);

  const badEmail = validateContactForm({
    name: "Jane",
    email: "not-an-email",
    subject: "Hello",
    message: "This is a valid message.",
  });
  assert.equal(badEmail.ok, false);

  const tooShort = validateContactForm({
    name: "Jane",
    email: "jane@example.com",
    subject: "Hello",
    message: "Short",
  });
  assert.equal(tooShort.ok, false);

  const valid = validateContactForm({
    name: "  Jane Doe ",
    email: " jane@example.com ",
    subject: " Opportunity ",
    message: "  Hello Rajesh, let us collaborate!  ",
  });
  assert.deepEqual(valid, {
    ok: true,
    data: {
      name: "Jane Doe",
      email: "jane@example.com",
      subject: "Opportunity",
      message: "Hello Rajesh, let us collaborate!",
    },
  });
});

test("buildMailtoHref encodes recipient, subject, and body", () => {
  const href = buildMailtoHref("rajesh18@cse.pstu.ac.bd", {
    name: "Jane",
    email: "jane@example.com",
    subject: "Role Inquiry",
    message: "Hello there!",
  });
  assert.ok(href.startsWith("mailto:rajesh18@cse.pstu.ac.bd?subject="));
  assert.ok(href.includes(encodeURIComponent("[Portfolio] Role Inquiry")));
  assert.ok(href.includes(encodeURIComponent("Hello there!")));
});

test("contestRecords maintains unique IDs and requested Solo order", () => {
  const ids = new Set(contestRecords.map((c) => c.id));
  assert.equal(ids.size, contestRecords.length);

  const solo = filterAndSortContests(contestRecords, {
    category: "Solo",
    sortBy: "best-rank",
  });
  assert.deepEqual(
    solo.map((c) => c.rankLabel),
    ["1st Runner-up", "Rising Junior Award", "7th Place", "18th Place"],
  );

  const icpcNewest = filterAndSortContests(contestRecords, {
    category: "ICPC",
    sortBy: "newest",
  });
  assert.deepEqual(
    icpcNewest.map((c) => c.year),
    [2026, 2025, 2024],
  );

  const teamFiltered = filterAndSortContests(contestRecords, {
    team: "PSTU_Teammate_Pai_Na",
  });
  assert.equal(teamFiltered.length, 1);
  assert.equal(teamFiltered[0]?.rankNumber, 114);

  const previewGroups = groupContestsByCategory(
    contestRecords,
    ["ICPC", "IUPC", "Solo"],
    MAX_PREVIEW_PER_CATEGORY,
  );
  assert.equal(MAX_PREVIEW_PER_CATEGORY, 3);
  for (const group of previewGroups) {
    assert.ok(group.items.length <= 3);
  }
  const iupcPreview = previewGroups.find((g) => g.key === "IUPC");
  assert.equal(iupcPreview?.items.length, 3);
  assert.equal(iupcPreview?.hasMore, true);

  const fullGroups = groupContestsByCategory(contestRecords);
  assert.equal(
    fullGroups.reduce((sum, g) => sum + g.items.length, 0),
    contestRecords.length,
  );
});

test("activityRecords includes Cython course and filters accurately", () => {
  const ids = new Set(activityRecords.map((a) => a.id));
  assert.equal(ids.size, activityRecords.length);

  const cython = filterAndSortActivities(activityRecords, {
    category: "Training",
    query: "bongoDev",
  });
  assert.equal(cython.length, 1);
  assert.equal(cython[0]?.title, "Cython – Programming, DSA with C++ and Python");

  const summit = filterAndSortActivities(activityRecords, {
    category: "Workshops",
    query: "Dubotech",
  });
  assert.equal(summit.length, 1);
  assert.equal(summit[0]?.presentedBy, "ACI Fertilizer");
});

test("site, cv, skills, and projects stay synchronized", () => {
  assert.match(site.description, /three-time ICPC Regionalist/i);
  assert.ok(
    site.social.some(
      (s) =>
        s.label === "Facebook" &&
        s.href === "https://www.facebook.com/rajesh.biswas.152420",
    ),
  );
  assert.match(cv.summary, /Three-time ICPC Asia Dhaka Regionalist/i);
  assert.match(cv.summary, /Next\.js/i);
  assert.match(cv.summary, /Flutter/i);
  assert.match(cv.summary, /PostgreSQL/i);
  assert.match(cv.summary, /Codeforces Specialist/i);
  assert.match(cv.summary, /2,500\+/i);
  assert.doesNotMatch(cv.summary, /\bOS\b|kernel|\d+\+\s*commits/i);
  assert.ok(cv.summary.length <= 520);
  assert.equal(cv.competitiveProgramming.totalProblems, 2500);
  const leetcodeStat = cpStats.find((s) => s.platform === "LeetCode");
  assert.equal(leetcodeStat?.problems, "500+");
  const compactCpText = getCompactCpLines()
    .map((l) => l.text)
    .join(" ");
  assert.doesNotMatch(compactCpText, /1,?500\+|56 Hard|280\+|418\+/i);
  assert.ok(cv.professionalExperience[0]?.demoUrl?.includes("vercel.app"));
  assert.ok(cv.professionalExperience[0]?.liveUrl?.includes("pstu.ac.bd"));
  assert.ok(cv.certifications.some((c) => c.includes("bongoDev")));
  assert.ok(cv.certifications.some((c) => c.includes("BAPS")));
  assert.ok(skillCategories.length >= 5);
  assert.ok(skillCategories.some((c) => c.skills.includes("Tailwind CSS")));
  assert.deepEqual(
    projects.map((p) => p.id),
    ["paperhub", "contestmate", "maze-run", "novaos"],
  );
  assert.equal(projects[0]?.demo, "https://paperhub-teal.vercel.app");
});

test("generateCvPdf produces a valid single-page A4 PDF", async () => {
  const bytes = await generateCvPdf();
  const header = new TextDecoder().decode(bytes.slice(0, 7));
  assert.equal(header, "%PDF-1.");

  const doc = await PDFDocument.load(bytes);
  assert.equal(doc.getPageCount(), 1);
  const annots = doc.getPage(0).node.Annots();
  assert.ok(annots && annots.size() >= 12);
});
