import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const UPLOADS_DIR = path.join(process.cwd(), "data", "uploads");
const TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif"
};

export async function GET(_request, { params }) {
  const name = path.basename(params.file || "");
  const ext = path.extname(name).toLowerCase();
  if (!TYPES[ext]) {
    return NextResponse.json({ error: "Не найдено" }, { status: 404 });
  }

  const file = path.join(UPLOADS_DIR, name);
  if (!file.startsWith(UPLOADS_DIR) || !fs.existsSync(file)) {
    return NextResponse.json({ error: "Не найдено" }, { status: 404 });
  }

  const buffer = fs.readFileSync(file);
  return new NextResponse(buffer, {
    headers: {
      "Content-Type": TYPES[ext],
      "Cache-Control": "public, max-age=31536000, immutable"
    }
  });
}
