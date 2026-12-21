import {
  PDFArray,
  PDFDocument,
  PDFName,
  PDFNumber,
  PDFPage,
  PDFString,
  StandardFonts,
  rgb,
  type PDFFont,
} from "pdf-lib";

import { cpStats } from "@/data/cpStats";
import { cv } from "@/data/cv";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { skillCategories } from "@/data/skills";

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const MARGIN_X = 34;
const MARGIN_TOP = 30;
const MARGIN_BOTTOM = 28;
const CONTENT_WIDTH = A4_WIDTH - MARGIN_X * 2;

const COLOR_INK = rgb(0.067, 0.094, 0.153); // #111827
const COLOR_BODY = rgb(0.169, 0.188, 0.22); // #2b3038
const COLOR_MUTED = rgb(0.294, 0.333, 0.388); // #4b5563
const COLOR_ACCENT = rgb(0.059, 0.361, 0.431); // #0f5c6e
const COLOR_LINE = rgb(0.82, 0.835, 0.859); // #d1d5db

/**
 * Standard PDF Helvetica fonts use WinAnsi encoding.
 * Replace unsupported Unicode glyphs so PDF generation never throws.
 */
function pdfSafe(input: string): string {
  return input
    .replace(/\u2605\s*Star/gi, "-Star") // 3★ Star -> 3-Star
    .replace(/\u2605/g, "-Star") // ★
    .replace(/\u2014/g, " - ") // —
    .replace(/\u2013/g, "-") // –
    .replace(/\u00b7/g, " | ") // ·
    .replace(/\u2022/g, " | ") // •
    .replace(/\u00d7/g, "x") // ×
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\u2026/g, "...")
    .replace(/[^\x20-\x7e\xa0-\xff]/g, "");
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = pdfSafe(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function addLinkAnnotation(
  doc: PDFDocument,
  page: PDFPage,
  x: number,
  y: number,
  width: number,
  height: number,
  url: string,
) {
  const linkAnnot = doc.context.obj({
    Type: "Annot",
    Subtype: "Link",
    Rect: [
      PDFNumber.of(x),
      PDFNumber.of(y),
      PDFNumber.of(x + width),
      PDFNumber.of(y + height),
    ],
    Border: [PDFNumber.of(0), PDFNumber.of(0), PDFNumber.of(0)],
    A: {
      Type: "Action",
      S: "URI",
      URI: PDFString.of(url),
    },
  });
  const ref = doc.context.register(linkAnnot);
  const annotsKey = PDFName.of("Annots");
  const existing = page.node.get(annotsKey);
  if (existing instanceof PDFArray) {
    existing.push(ref);
  } else {
    page.node.set(annotsKey, doc.context.obj([ref]));
  }
}

export async function generateCvPdf(): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.setTitle(`${cv.name} - CV`);
  doc.setAuthor(cv.name);
  doc.setSubject(cv.tagline);
  doc.setKeywords(site.keywords);
  doc.setCreator("rajesh-1920-dev CV Generator");

  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await doc.embedFont(StandardFonts.HelveticaOblique);

  let page = doc.addPage([A4_WIDTH, A4_HEIGHT]);
  let y = A4_HEIGHT - MARGIN_TOP;

  const ensureSpace = (needed: number) => {
    if (y - needed < MARGIN_BOTTOM) {
      page = doc.addPage([A4_WIDTH, A4_HEIGHT]);
      y = A4_HEIGHT - MARGIN_TOP;
    }
  };

  const drawTextLine = (
    text: string,
    x: number,
    baselineY: number,
    font: PDFFont,
    size: number,
    color = COLOR_BODY,
    linkUrl?: string,
  ) => {
    const safe = pdfSafe(text);
    page.drawText(safe, { x, y: baselineY, font, size, color });
    if (linkUrl) {
      const w = font.widthOfTextAtSize(safe, size);
      addLinkAnnotation(doc, page, x, baselineY - 1.5, w, size + 2, linkUrl);
    }
  };

  const drawLinkRow = (
    segments: Array<{ label: string; url?: string }>,
    size: number,
    lineHeight: number,
  ) => {
    let x = MARGIN_X;
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (i > 0) {
        const sep = "  |  ";
        drawTextLine(sep, x, y, fontRegular, size, COLOR_LINE);
        x += fontRegular.widthOfTextAtSize(sep, size);
      }
      const color = seg.url ? COLOR_MUTED : COLOR_MUTED;
      drawTextLine(seg.label, x, y, fontRegular, size, color, seg.url);
      x += fontRegular.widthOfTextAtSize(pdfSafe(seg.label), size);
    }
    y -= lineHeight;
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(28);
    y -= 6;
    drawTextLine(title.toUpperCase(), MARGIN_X, y, fontBold, 10, COLOR_ACCENT);
    y -= 4;
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: A4_WIDTH - MARGIN_X, y },
      thickness: 0.75,
      color: COLOR_LINE,
    });
    y -= 11;
  };

  const drawParagraph = (
    text: string,
    size = 9.0,
    lineHeight = 12.2,
    color = COLOR_BODY,
    indent = 0,
  ) => {
    const lines = wrapText(text, fontRegular, size, CONTENT_WIDTH - indent);
    for (const line of lines) {
      ensureSpace(lineHeight);
      drawTextLine(line, MARGIN_X + indent, y, fontRegular, size, color);
      y -= lineHeight;
    }
  };

  const drawBullet = (
    text: string,
    marker = "-",
    size = 8.9,
    lineHeight = 11.9,
    indent = 11,
  ) => {
    const lines = wrapText(text, fontRegular, size, CONTENT_WIDTH - indent);
    lines.forEach((line, idx) => {
      ensureSpace(lineHeight);
      if (idx === 0) {
        drawTextLine(marker, MARGIN_X + 1, y, fontBold, size, COLOR_ACCENT);
      }
      drawTextLine(line, MARGIN_X + indent, y, fontRegular, size, COLOR_BODY);
      y -= lineHeight;
    });
    y -= 1.8;
  };

  // ===================== PAGE 1: HEADER =====================
  drawTextLine(cv.name.toUpperCase(), MARGIN_X, y - 16, fontBold, 22, COLOR_INK);
  y -= 30;
  drawTextLine(cv.tagline, MARGIN_X, y, fontBold, 9.8, COLOR_ACCENT);
  y -= 14;

  drawLinkRow(
    [
      { label: cv.location },
      { label: cv.phone, url: `tel:${cv.phone.replace(/\s/g, "")}` },
      { label: cv.email, url: `mailto:${cv.email}` },
    ],
    8.6,
    12.2,
  );
  drawLinkRow(
    [
      { label: cv.github, url: `https://${cv.github}` },
      { label: cv.website, url: `https://${cv.website}` },
      { label: cv.linkedin, url: `https://${cv.linkedin}` },
    ],
    8.6,
    12.2,
  );
  drawLinkRow(
    [
      { label: "Codeforces: rajesh_1920", url: `https://${cv.codeforces}` },
      { label: "LeetCode: rajesh_1920", url: `https://${cv.leetcode}` },
      { label: "CodeChef: rajesh_1920", url: `https://${cv.codechef}` },
    ],
    8.6,
    11.5,
  );

  page.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: A4_WIDTH - MARGIN_X, y },
    thickness: 2,
    color: COLOR_ACCENT,
  });
  y -= 10;

  // ===================== SUMMARY =====================
  drawSectionHeader("Summary");
  drawParagraph(cv.summary, 9.0, 12.4);

  // ===================== COMPETITIVE PROGRAMMING =====================
  drawSectionHeader("Competitive Programming & Problem Solving");
  for (const award of cv.competitiveProgramming.awards) {
    drawBullet(award, ">", 8.85, 11.8);
  }
  for (const stat of cpStats) {
    const detail = stat.highlight ?? `${stat.problems} problems across ${stat.contests}`;
    drawBullet(
      `${stat.platform} (${stat.badge}, Rating: ${stat.rating}): ${detail}`,
      ">",
      8.85,
      11.8,
    );
  }

  // ===================== TECHNICAL SKILLS =====================
  drawSectionHeader("Technical Skills");
  const labelWidth = 128;
  for (const cat of skillCategories) {
    const skillText = cat.skills.join(", ");
    const lines = wrapText(skillText, fontRegular, 8.9, CONTENT_WIDTH - labelWidth);
    lines.forEach((line, idx) => {
      ensureSpace(12);
      if (idx === 0) {
        drawTextLine(cat.title, MARGIN_X, y, fontBold, 8.9, COLOR_INK);
      }
      drawTextLine(line, MARGIN_X + labelWidth, y, fontRegular, 8.9, COLOR_BODY);
      y -= 12;
    });
    y -= 2;
  }

  // ===================== EXPERIENCE #1 (PAGE 1) =====================
  drawSectionHeader("Professional Experience");
  const drawExperienceItem = (job: (typeof cv.professionalExperience)[number]) => {
    ensureSpace(45);
    const periodWidth = fontOblique.widthOfTextAtSize(pdfSafe(job.period), 8.6);
    drawTextLine(job.role, MARGIN_X, y, fontBold, 9.8, COLOR_INK);
    drawTextLine(
      job.period,
      A4_WIDTH - MARGIN_X - periodWidth,
      y,
      fontOblique,
      8.6,
      COLOR_MUTED,
    );
    y -= 12;
    drawTextLine(
      `${job.company}  |  ${job.tech.join(", ")}`,
      MARGIN_X,
      y,
      fontOblique,
      8.4,
      COLOR_MUTED,
    );
    y -= 12.5;
    for (const point of job.description) {
      drawBullet(point, "-", 8.85, 11.9);
    }
    y -= 4;
  };

  if (cv.professionalExperience[0]) {
    drawExperienceItem(cv.professionalExperience[0]);
  }

  // ===================== PAGE 2 =====================
  page = doc.addPage([A4_WIDTH, A4_HEIGHT]);
  y = A4_HEIGHT - MARGIN_TOP;

  if (cv.professionalExperience.length > 1) {
    drawSectionHeader("Professional Experience (continued)");
    for (const job of cv.professionalExperience.slice(1)) {
      drawExperienceItem(job);
    }
  }

  // ===================== SELECTED PROJECTS =====================
  drawSectionHeader("Selected Projects");
  for (const project of projects) {
    ensureSpace(42);
    const techText = project.tech.join(", ");
    const techWidth = fontOblique.widthOfTextAtSize(pdfSafe(techText), 8.3);
    drawTextLine(project.title, MARGIN_X, y, fontBold, 9.6, COLOR_ACCENT, project.github);
    drawTextLine(
      techText,
      A4_WIDTH - MARGIN_X - techWidth,
      y,
      fontOblique,
      8.3,
      COLOR_MUTED,
    );
    y -= 11.5;
    drawTextLine(
      `${project.github.replace(/^https?:\/\//, "")}  |  MIT licensed`,
      MARGIN_X,
      y,
      fontRegular,
      8.1,
      COLOR_MUTED,
      project.github,
    );
    y -= 11.5;
    drawParagraph(project.description, 8.75, 11.7, COLOR_BODY, 0);
    y -= 5;
  }

  // ===================== EDUCATION =====================
  drawSectionHeader("Education");
  const gradText = `Expected ${cv.education.expectedGraduation}`;
  const gradWidth = fontRegular.widthOfTextAtSize(gradText, 8.8);
  drawTextLine(cv.education.degree, MARGIN_X, y, fontBold, 9.6, COLOR_INK);
  drawTextLine(
    gradText,
    A4_WIDTH - MARGIN_X - gradWidth,
    y,
    fontRegular,
    8.8,
    COLOR_MUTED,
  );
  y -= 12.5;
  const cgpaText = `CGPA: ${cv.education.cgpa}`;
  const cgpaWidth = fontRegular.widthOfTextAtSize(cgpaText, 8.8);
  drawTextLine(
    `${cv.education.university} - ${cv.education.semester}`,
    MARGIN_X,
    y,
    fontRegular,
    9.0,
    COLOR_BODY,
  );
  drawTextLine(
    cgpaText,
    A4_WIDTH - MARGIN_X - cgpaWidth,
    y,
    fontRegular,
    8.8,
    COLOR_MUTED,
  );
  y -= 14;

  // ===================== LEADERSHIP & COMMUNITY =====================
  drawSectionHeader("Leadership & Community");
  for (const lead of cv.leadership) {
    ensureSpace(34);
    const pWidth = fontRegular.widthOfTextAtSize(pdfSafe(lead.period), 8.6);
    drawTextLine(
      `${lead.role} - ${lead.organization}`,
      MARGIN_X,
      y,
      fontBold,
      9.4,
      COLOR_INK,
    );
    drawTextLine(
      lead.period,
      A4_WIDTH - MARGIN_X - pWidth,
      y,
      fontRegular,
      8.6,
      COLOR_MUTED,
    );
    y -= 12;
    drawParagraph(lead.description, 8.85, 11.8, COLOR_BODY);
    y -= 4;
  }

  // ===================== CERTIFICATIONS & TRAINING =====================
  drawSectionHeader("Certifications & Training");
  for (const cert of cv.certifications) {
    drawBullet(cert, ">", 8.9, 11.9);
  }

  return doc.save();
}

export function generateCvMarkdown(): string {
  const lines: string[] = [
    `# ${cv.name.toUpperCase()}`,
    `**${cv.tagline}**`,
    "",
    `${cv.location} | ${cv.phone} | ${cv.email}`,
    `${cv.github} | ${cv.website} | ${cv.linkedin} | ${cv.codeforces} | ${cv.leetcode} | ${cv.codechef}`,
    "",
    "---",
    "",
    "## Summary",
    cv.summary,
    "",
    "## Competitive Programming & Problem Solving",
    ...cv.competitiveProgramming.awards.map((a) => `- ${a}`),
    ...cpStats.map(
      (s) =>
        `- **${s.platform}** (${s.badge}, ${s.rating}): ${s.highlight ?? `${s.problems} problems across ${s.contests}`}`,
    ),
    "",
    "## Technical Skills",
    ...skillCategories.map((c) => `- **${c.title}** — ${c.skills.join(", ")}`),
    "",
    "## Professional Experience",
    ...cv.professionalExperience.flatMap((job) => [
      "",
      `**${job.role}** · *${job.company}* · *${job.period}*`,
      `*${job.tech.join(", ")}*`,
      ...job.description.map((d) => `- ${d}`),
    ]),
    "",
    "## Selected Projects",
    ...projects.flatMap((p) => [
      "",
      `**[${p.title}](${p.github})** · *${p.tech.join(", ")}*`,
      `- ${p.description}`,
    ]),
    "",
    "## Education",
    `**${cv.education.degree}** — ${cv.education.university} — ${cv.education.semester} · CGPA: ${cv.education.cgpa} · Expected ${cv.education.expectedGraduation}`,
    "",
    "## Leadership & Community",
    ...cv.leadership.flatMap((l) => [
      `**${l.role}** — ${l.organization} · ${l.period}`,
      `- ${l.description}`,
      "",
    ]),
    "## Certifications & Training",
    ...cv.certifications.map((c) => `- ${c}`),
    "",
  ];

  return lines.join("\n");
}
