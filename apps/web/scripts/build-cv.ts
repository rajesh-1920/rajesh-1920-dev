import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { generateCvPdf } from "../src/lib/cvPdf";

async function main() {
  const webRoot = path.resolve(import.meta.dirname, "..");
  const publicDir = path.join(webRoot, "public");
  await mkdir(publicDir, { recursive: true });

  const pdfBytes = await generateCvPdf();
  const pdfPath = path.join(publicDir, "rajesh-biswas-cv.pdf");
  await writeFile(pdfPath, pdfBytes);

  console.log(`Generated ${pdfPath} (${(pdfBytes.byteLength / 1024).toFixed(1)} KB)`);
}

main().catch((err) => {
  console.error("Failed to build CV:", err);
  process.exit(1);
});
