import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { generateCvMarkdown, generateCvPdf } from "../src/lib/cvPdf";

async function main() {
  const webRoot = path.resolve(import.meta.dirname, "..");
  const publicDir = path.join(webRoot, "public");
  await mkdir(publicDir, { recursive: true });

  const pdfBytes = await generateCvPdf();
  const pdfPath = path.join(publicDir, "rajesh-biswas-cv.pdf");
  await writeFile(pdfPath, pdfBytes);

  const mdContent = generateCvMarkdown();
  const mdPath = path.join(publicDir, "rajesh-biswas-cv.md");
  await writeFile(mdPath, mdContent, "utf8");

  console.log(`Generated ${pdfPath} (${(pdfBytes.byteLength / 1024).toFixed(1)} KB)`);
  console.log(`Generated ${mdPath} (${mdContent.length} chars)`);
}

main().catch((err) => {
  console.error("Failed to build CV:", err);
  process.exit(1);
});
