import { NextResponse } from "next/server";
import { getUpload } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(_request, { params }) {
  const dataUrl = await getUpload(params.file);
  if (!dataUrl) {
    return NextResponse.json({ error: "Не найдено" }, { status: 404 });
  }

  const [meta, base64] = dataUrl.split(",");
  const buffer = Buffer.from(base64, "base64");
  return new NextResponse(buffer, {
    headers: {
      "Content-Type": meta.replace("data:", "").replace(/;base64$/, ""),
      "Cache-Control": "public, max-age=31536000, immutable"
    }
  });
}
