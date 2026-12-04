import { NextResponse } from "next/server";
import crypto from "crypto";
import { saveUpload } from "@/lib/store"
import { checkAuth } from "@/lib/auth";

export const dynamic = "force-dynamic";

const TYPES = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif"
};
const MAX_SIZE = 5 * 1024 * 1024;

export async function POST(request) {
  if (!checkAuth(request)) {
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

    const buffer = Buffer.from(match[3], "base64");
    if (buffer.length > MAX_SIZE) {
      return NextResponse.json({ error: "Файл больше 5 МБ" }, { status: 400 });
    }

    const file = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${TYPES[match[1]] || ".jpg"}`;
    await saveUpload(file, data);

    return NextResponse.json({ url: `/api/uploads/${file}` });
  } catch {
    return NextResponse.json({ error: "Не удалось загрузить файл" }, { status: 500 });
  }
}
