import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request) {
  const { password } = await request.json();
  const expected = process.env.ADMIN_PASSWORD || "admin123";

  if (password !== expected) {
    return NextResponse.json({ error: "Неверный пароль" }, { status: 401 });
  }

  const token = crypto
    .createHash("sha256")
    .update(`${expected}:${Date.now()}`)
    .digest("hex");

  return NextResponse.json({ token });
}
