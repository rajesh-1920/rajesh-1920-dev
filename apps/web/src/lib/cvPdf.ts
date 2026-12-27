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

import { cv, getCompactCpLines } from "@/data/cv";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { skillCategories } from "@/data/skills";

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const MARGIN_X = 28;
const MARGIN_TOP = 20;
const MARGIN_BOTTOM = 16;
const CONTENT_WIDTH = A4_WIDTH - MARGIN_X * 2;

const COLOR_INK = rgb(0.067, 0.094, 0.153); // #111827
const COLOR_BODY = rgb(0.169, 0.188, 0.22); // #2b3038
const COLOR_MUTED = rgb(0.294, 0.333, 0.388); // #4b5563
const COLOR_ACCENT = rgb(0.059, 0.361, 0.431); // #0f5c6e
const COLOR_LINE = rgb(0.82, 0.835, 0.859); // #d1d5db

/**
 * Standard PDF Times Roman fonts use WinAnsi encoding.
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

  const fontRegular = await doc.embedFont(StandardFonts.TimesRoman);
  const fontBold = await doc.embedFont(StandardFonts.TimesRomanBold);
  const fontOblique = await doc.embedFont(StandardFonts.TimesRomanItalic);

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
    segments: Array<{ label: string; url?: string; accent?: boolean; bold?: boolean }>,
    size: number,
    lineHeight: number,
    startX = MARGIN_X,
  ) => {
    let x = startX;
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (i > 0) {
        const sep = "  |  ";
        drawTextLine(sep, x, y, fontRegular, size, COLOR_LINE);
        x += fontRegular.widthOfTextAtSize(sep, size);
      }
      const color = seg.accent ? COLOR_ACCENT : COLOR_MUTED;
      const font = seg.bold ? fontBold : fontRegular;
      drawTextLine(seg.label, x, y, font, size, color, seg.url);
      x += font.widthOfTextAtSize(pdfSafe(seg.label), size);
    }
    y -= lineHeight;
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(22);
    y -= 4.2;
    drawTextLine(title.toUpperCase(), MARGIN_X, y, fontBold, 9.8, COLOR_ACCENT);
    y -= 3.0;
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: A4_WIDTH - MARGIN_X, y },
      thickness: 0.75,
      color: COLOR_LINE,
    });
    y -= 10.4;
  };

  const drawParagraph = (
    text: string,
    size = 9.0,
    lineHeight = 11.4,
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
    size = 9.0,
    lineHeight = 11.3,
    indent = 10,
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
    y -= 1.2;
  };

  const drawPrefixedBullet = (
    prefix: string,
    body: string,
    marker = "-",
    size = 9.0,
    lineHeight = 11.3,
    indent = 10,
  ) => {
    const prefixText = `${pdfSafe(prefix)}: `;
    const prefixWidth = fontBold.widthOfTextAtSize(prefixText, size);
    const maxWidth = CONTENT_WIDTH - indent;
    const words = pdfSafe(body).split(/\s+/).filter(Boolean);
    const lines: string[] = [];
    let current = "";
    let firstLine = true;

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      const available = firstLine ? maxWidth - prefixWidth : maxWidth;
      if (fontRegular.widthOfTextAtSize(candidate, size) <= available) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          firstLine = false;
          current = word;
        } else {
          lines.push(word);
          firstLine = false;
        }
      }
    }
    if (current) lines.push(current);

    lines.forEach((line, idx) => {
      ensureSpace(lineHeight);
      if (idx === 0) {
        drawTextLine(marker, MARGIN_X + 1, y, fontBold, size, COLOR_ACCENT);
        drawTextLine(prefixText, MARGIN_X + indent, y, fontBold, size, COLOR_INK);
        drawTextLine(
          line,
          MARGIN_X + indent + prefixWidth,
          y,
          fontRegular,
          size,
          COLOR_BODY,
        );
      } else {
        drawTextLine(line, MARGIN_X + indent, y, fontRegular, size, COLOR_BODY);
      }
      y -= lineHeight;
    });
    y -= 1.2;
  };

  // ===================== HEADER =====================
  drawTextLine(cv.name.toUpperCase(), MARGIN_X, y - 14, fontBold, 19.5, COLOR_INK);
  y -= 23.5;
  drawTextLine(cv.tagline, MARGIN_X, y, fontBold, 9.6, COLOR_ACCENT);
  y -= 11.5;

  drawLinkRow(
    [
      { label: cv.location },
      { label: cv.phone, url: `tel:${cv.phone.replace(/\s/g, "")}` },
      { label: cv.email, url: `mailto:${cv.email}` },
      { label: cv.website, url: `https://${cv.website}` },
    ],
    8.6,
    10.8,
  );
  drawLinkRow(
    [
      { label: cv.github, url: `https://${cv.github}` },
      { label: cv.linkedin, url: `https://${cv.linkedin}` },
      { label: `Codeforces: rajesh_1920`, url: `https://${cv.codeforces}` },
      { label: "LeetCode", url: `https://${cv.leetcode}` },
      { label: "CodeChef", url: `https://${cv.codechef}` },
    ],
    8.6,
    10.0,
  );

  page.drawLine({
    start: { x: MARGIN_X, y },
    end: { x: A4_WIDTH - MARGIN_X, y },
    thickness: 1.5,
    color: COLOR_ACCENT,
  });
  y -= 5.5;

  // ===================== SUMMARY =====================
  drawSectionHeader("Summary");
  drawParagraph(cv.summary, 9.0, 11.4);
  y -= 1.5;

  // ===================== EDUCATION =====================
  drawSectionHeader("Education");
  const gradText = `Expected ${cv.education.expectedGraduation}`;
  const gradWidth = fontRegular.widthOfTextAtSize(pdfSafe(gradText), 8.6);
  drawTextLine(cv.education.degree, MARGIN_X, y, fontBold, 9.4, COLOR_INK);
  drawTextLine(
    gradText,
    A4_WIDTH - MARGIN_X - gradWidth,
    y,
    fontRegular,
    8.6,
    COLOR_MUTED,
  );
  y -= 11.2;
  const cgpaText = `CGPA: ${cv.education.cgpa}`;
  const cgpaWidth = fontRegular.widthOfTextAtSize(pdfSafe(cgpaText), 8.6);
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
    8.6,
    COLOR_MUTED,
  );
  y -= 10.2;

  // ===================== TECHNICAL SKILLS =====================
  drawSectionHeader("Technical Skills");
  const labelWidth = 110;
  for (const cat of skillCategories) {
    const skillText = cat.skills.join(", ");
    const lines = wrapText(skillText, fontRegular, 9.0, CONTENT_WIDTH - labelWidth);
    lines.forEach((line, idx) => {
      ensureSpace(11.6);
      if (idx === 0) {
        drawTextLine(cat.title, MARGIN_X, y, fontBold, 9.0, COLOR_INK);
      }
      drawTextLine(line, MARGIN_X + labelWidth, y, fontRegular, 9.0, COLOR_BODY);
      y -= 11.6;
    });
    y -= 1.8;
  }

  // ===================== PROFESSIONAL EXPERIENCE =====================
  drawSectionHeader("Professional Experience");
  for (const job of cv.professionalExperience) {
    ensureSpace(32);
    const periodWidth = fontOblique.widthOfTextAtSize(pdfSafe(job.period), 8.5);
    drawTextLine(job.role, MARGIN_X, y, fontBold, 9.5, COLOR_INK);
    drawTextLine(
      job.period,
      A4_WIDTH - MARGIN_X - periodWidth,
      y,
      fontOblique,
      8.5,
      COLOR_MUTED,
    );
    y -= 11.2;

    drawTextLine(
      `${job.company}  |  ${job.tech.join(", ")}`,
      MARGIN_X,
      y,
      fontOblique,
      8.3,
      COLOR_MUTED,
    );
    y -= 10.8;

    if (job.demoUrl || job.liveUrl) {
      const linkParts: Array<{
        label: string;
        url?: string;
        accent?: boolean;
        bold?: boolean;
      }> = [];
      if (job.demoUrl) {
        linkParts.push({
          label: `Live Demo: ${job.demoUrl}`,
          url: job.demoUrl,
          accent: true,
          bold: true,
        });
      }
      if (job.liveUrl) {
        linkParts.push({
          label: `Official Portal: ${job.liveUrl}`,
          url: job.liveUrl,
          accent: true,
        });
      }
      drawLinkRow(linkParts, 8.3, 10.8);
    }

    for (const point of job.description) {
      drawBullet(point, "-", 9.0, 11.4, 10);
    }
    y -= 3.2;
  }

  // ===================== COMPETITIVE PROGRAMMING =====================
  drawSectionHeader("Competitive Programming & Problem Solving");
  for (const row of getCompactCpLines()) {
    drawPrefixedBullet(row.label, row.text, "-", 9.0, 11.4, 10);
  }
  y -= 1.8;

  // ===================== SELECTED PROJECTS =====================
  drawSectionHeader("Selected Projects");
  for (const project of projects) {
    ensureSpace(30);
    const projectIndent = 10;
    const techText = project.tech.join(", ");
    const techWidth = fontOblique.widthOfTextAtSize(pdfSafe(techText), 8.3);
    page.drawCircle({
      x: MARGIN_X + 3.2,
      y: y + 2.9,
      size: 2.0,
      color: COLOR_ACCENT,
    });
    drawTextLine(
      project.title,
      MARGIN_X + projectIndent,
      y,
      fontBold,
      9.4,
      COLOR_ACCENT,
      project.github,
    );
    drawTextLine(
      techText,
      A4_WIDTH - MARGIN_X - techWidth,
      y,
      fontOblique,
      8.3,
      COLOR_MUTED,
    );
    y -= 11.2;

    const projectLinks: Array<{
      label: string;
      url?: string;
      accent?: boolean;
      bold?: boolean;
    }> = [];
    if (project.demo) {
      projectLinks.push({
        label: `Live Demo: ${project.demo}`,
        url: project.demo,
        accent: true,
        bold: true,
      });
    }
    projectLinks.push({
      label: `Source: ${project.github.replace(/^https?:\/\//, "")}`,
      url: project.github,
    });
    drawLinkRow(projectLinks, 8.3, 10.8, MARGIN_X + projectIndent);

    drawParagraph(project.cvSummary, 9.0, 11.4, COLOR_BODY, projectIndent);
    y -= 3.6;
  }

  // ===================== LEADERSHIP & COMMUNITY =====================
  drawSectionHeader("Leadership & Community");
  for (const lead of cv.leadership) {
    ensureSpace(20);
    const pWidth = fontOblique.widthOfTextAtSize(pdfSafe(lead.period), 8.5);
    drawTextLine(
      `${lead.role} - ${lead.organization}`,
      MARGIN_X,
      y,
      fontBold,
      9.2,
      COLOR_INK,
    );
    drawTextLine(
      lead.period,
      A4_WIDTH - MARGIN_X - pWidth,
      y,
      fontOblique,
      8.5,
      COLOR_MUTED,
    );
    y -= 11.0;
    drawParagraph(lead.description, 9.0, 11.4, COLOR_BODY);
    y -= 2.8;
  }

  // ===================== CERTIFICATIONS & TRAINING =====================
  drawSectionHeader("Certifications & Training");
  for (const cert of cv.certifications) {
    drawBullet(cert, "-", 9.0, 11.4, 10);
  }

  return doc.save();
}
