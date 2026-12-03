import { NextResponse } from "next/server";
import crypto from "crypto";
import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data", "uploads");
const TYPES = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif"
};
const MAX_SIZE = 5 * 1024 * 1024;

export async function POST(request) {
  const token = request.headers.get("authorization")?.replace("Bearer ", "");
  if (!token || token.length !== 64) {
    return NextResponse.json({ error: "Требуется авторизация" }, { status: 401 });
  }

  try {
    const { data } = await request.json();
    if (typeof data !== "string" || !data.startsWith("data:image/")) {
      return NextResponse.json({ error: "Ожидается изображение в формате data URL" }, { status: 400 });
    }

    const match = data.match(/^data:(image\/(png|jpeg|jpg|webp|gif));base64,(.+)$/s);
    if (!match) {
      return NextResponse.json({ error: "Поддерживаются PNG, JPEG, WebP и GIF" }, { status: 400 });
    }

    const ext = TYPES[match[1]] || ".jpg";
    const buffer = Buffer.from(match[3], "base64");
    if (buffer.length > MAX_SIZE) {
      return NextResponse.json({ error: "Файл больше 5 МБ" }, { status: 400 });
    }

    fs.mkdirSync(DATA_DIR, { recursive: true });
    const file = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
    fs.writeFileSync(path.join(DATA_DIR, file), buffer);

    return NextResponse.json({ url: `/api/uploads/${file}` });
  } catch {
    return NextResponse.json({ error: "Не удалось загрузить файл" }, { status: 500 });
  }
}
