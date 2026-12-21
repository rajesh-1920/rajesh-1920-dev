import { NextResponse } from "next/server";

import { generateCvPdf } from "@/lib/cvPdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const pdfBytes = await generateCvPdf();

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="rajesh-biswas-cv.pdf"',
        "Cache-Control": "no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Failed to generate CV PDF:", error);
    return NextResponse.json(
      { error: "Failed to build the latest CV PDF." },
      { status: 500 },
    );
  }
}
